import { readFile } from 'node:fs/promises';
import path from 'node:path';
import {
  ChannelPlatform,
  SOCIAL_PLATFORMS,
  enrichDomainEntry,
  resolveChannelPlatform,
} from '@/lib/channel-platforms';
import {
  ChannelLinkItem,
  DEFAULT_AVATAR_URL,
  DEFAULT_WALLPAPER_URL,
  PROFILE,
  ShopData,
  ShopProfile,
  SocialLinkItem,
  getDefaultShopData,
} from '@/lib/mintify-data';

const SHEET_ID_REGEX = /^[a-zA-Z0-9_-]{10,120}$/;
const TAB_NAME_REGEX = /^[a-zA-Z0-9._\-\s]{1,80}$/;
const HEX_COLOR_REGEX = /^#[0-9a-fA-F]{6}$/;
const DOMAIN_CELL_REGEX = /^(?:https?:\/\/)?(?:www\.)?[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+(?:\/[^\s]*)?$/;

const ATTACHED_SHEET_DIR = path.resolve(process.cwd(), 'public', 'assets', 'aistudio');
const ATTACHED_SHEET_FILENAME = 'Facebook_account_test_7093ebe1';

const PLATFORM_HOSTS = [
  'localhost',
  '127.0.0.1',
  '0.0.0.0',
  '.run.app',
  '.vercel.app',
  '.netlify.app',
];

const KNOWN_HEADER_KEYS = new Set([
  'type',
  'row_type',
  'kind',
  'section',
  'title',
  'name',
  'label',
  'channel',
  'subtitle',
  'description',
  'desc',
  'url',
  'href',
  'link',
  'domain',
  'icon',
  'platform',
]);

export function sanitizeTabName(raw: string | null | undefined): string {
  const fallback = (process.env.DEFAULT_SHOP_TAB || PROFILE.tabName).trim();
  if (!raw) return fallback;
  const trimmed = raw.trim().replace(/^https?:\/\//i, '').replace(/\/.*$/, '').replace(/^www\./i, '');
  if (!trimmed || !TAB_NAME_REGEX.test(trimmed)) {
    return fallback;
  }
  return trimmed;
}

export function resolveShopTab({
  paramShop,
  queryShop,
  hostHeader,
}: {
  paramShop?: string | null;
  queryShop?: string | null;
  hostHeader?: string | null;
}): string {
  if (paramShop && paramShop.trim()) {
    return sanitizeTabName(paramShop);
  }
  if (queryShop && queryShop.trim()) {
    return sanitizeTabName(queryShop);
  }
  if (hostHeader) {
    const cleanHost = hostHeader.split(':')[0].trim().toLowerCase().replace(/^www\./, '');
    const isPlatformHost =
      !cleanHost ||
      PLATFORM_HOSTS.some((suffix) =>
        suffix.startsWith('.') ? cleanHost.endsWith(suffix) : cleanHost === suffix
      );
    if (!isPlatformHost && TAB_NAME_REGEX.test(cleanHost)) {
      return cleanHost;
    }
  }
  return sanitizeTabName(process.env.DEFAULT_SHOP_TAB || PROFILE.tabName);
}

function sanitizeHref(raw: string | undefined): string | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;

  if (trimmed.toLowerCase().startsWith('mailto:')) {
    const emailPart = trimmed.slice(7).trim();
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailPart)) {
      return `mailto:${emailPart}`;
    }
    return null;
  }

  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
    return `mailto:${trimmed}`;
  }

  const withProtocol = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const parsed = new URL(withProtocol);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
  } catch {
    return null;
  }
  return null;
}

function sanitizeImageUrl(raw: string | undefined, fallback: string): string {
  if (!raw) return fallback;
  const trimmed = raw.trim();
  if (!trimmed) return fallback;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:') {
      return parsed.toString();
    }
  } catch {
    return fallback;
  }
  return fallback;
}

function sanitizeHexColor(raw: string | undefined): string | undefined {
  if (!raw) return undefined;
  const trimmed = raw.trim();
  return HEX_COLOR_REGEX.test(trimmed) ? trimmed : undefined;
}

/**
 * RFC-4180 compliant CSV parser supporting quoted fields, commas, and newlines.
 */
export function parseCsvRows(csvText: string): string[][] {
  const rows: string[][] = [];
  let currentRow: string[] = [];
  let currentField = '';
  let inQuotes = false;

  for (let i = 0; i < csvText.length; i++) {
    const ch = csvText[i];
    const next = csvText[i + 1];

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        currentField += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        currentField += ch;
      }
    } else {
      if (ch === '"') {
        inQuotes = true;
      } else if (ch === ',') {
        currentRow.push(currentField);
        currentField = '';
      } else if (ch === '\r' && next === '\n') {
        currentRow.push(currentField);
        rows.push(currentRow);
        currentRow = [];
        currentField = '';
        i++;
      } else if (ch === '\n' || ch === '\r') {
        currentRow.push(currentField);
        rows.push(currentRow);
        currentRow = [];
        currentField = '';
      } else {
        currentField += ch;
      }
    }
  }

  if (currentField.length > 0 || currentRow.length > 0) {
    currentRow.push(currentField);
    rows.push(currentRow);
  }

  return rows;
}

function normalizeHeader(header: string): string {
  return header
    .trim()
    .toLowerCase()
    .replace(/^\ufeff/, '')
    .replace(/[^a-z0-9]+/g, '_');
}

function getField(record: Record<string, string>, keys: string[]): string {
  for (const key of keys) {
    const val = record[key];
    if (val !== undefined && val.trim() !== '') {
      return val.trim();
    }
  }
  return '';
}

function isRowEnabled(record: Record<string, string>): boolean {
  const val = getField(record, ['active', 'enabled', 'show', 'status']).toLowerCase();
  if (!val) return true;
  return !['false', '0', 'no', 'off', 'hidden', 'inactive', 'disabled'].includes(val);
}

function buildDefaultProfileForTab(tabName: string): ShopProfile {
  const isDefaultTab = tabName.toLowerCase() === PROFILE.tabName.toLowerCase();
  if (isDefaultTab) {
    return { ...PROFILE, tabName };
  }

  const inferredDomain = tabName.includes('.') ? tabName : `${tabName}.mintifystore.com`;
  const inferredName = tabName.includes('.')
    ? tabName
        .split('.')[0]
        .replace(/[-_]+/g, ' ')
        .replace(/\b\w/g, (c) => c.toUpperCase())
    : tabName.replace(/[-_]+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());

  return {
    tabName,
    name: inferredName || PROFILE.name,
    domain: inferredDomain,
    fullUrl: `https://${inferredDomain}`,
    email: PROFILE.email,
    tagline: PROFILE.tagline,
    bio: PROFILE.bio,
    wallpaperUrl: DEFAULT_WALLPAPER_URL,
    avatarUrl: DEFAULT_AVATAR_URL,
  };
}

/**
 * Parses either a structured headered sheet OR a simple headerless domain/URL list sheet
 * (like the attached Facebook_account_test_7093ebe1 export).
 */
function parseSheetMatrix(
  matrix: string[][],
  tabName: string,
  source: 'google-sheet' | 'attached-sheet'
): ShopData | null {
  const nonEmptyRows = matrix.filter((row) => row.some((cell) => cell && cell.trim() !== ''));
  if (nonEmptyRows.length === 0) return null;

  const firstRowHeaders = nonEmptyRows[0].map(normalizeHeader);
  const hasKnownHeaders = firstRowHeaders.some((h) => KNOWN_HEADER_KEYS.has(h));
  const profile = buildDefaultProfileForTab(tabName);

  // Mode 1: Headerless domain/URL list (e.g., 1 column of store domains)
  if (!hasKnownHeaders) {
    const channels: ChannelLinkItem[] = [];
    nonEmptyRows.forEach((row, idx) => {
      const cells = row.map((c) => c.trim()).filter(Boolean);
      const urlCell = cells.find((c) => DOMAIN_CELL_REGEX.test(c) || c.includes('@'));
      if (!urlCell) return;

      const safeUrl = sanitizeHref(urlCell);
      if (!safeUrl) return;

      if (safeUrl.startsWith('mailto:')) {
        const emailAddr = safeUrl.slice(7);
        profile.email = emailAddr;
        channels.push({
          id: `${source}-ch-${idx}`,
          icon: resolveChannelPlatform(undefined, safeUrl, 'Contact'),
          title: cells.find((c) => c !== urlCell) || 'Contact Us',
          subtitle: emailAddr,
          displayDomain: emailAddr,
          href: safeUrl,
          actionType: 'contact',
        });
        return;
      }

      const enriched = enrichDomainEntry(urlCell);
      const customTitle = cells.length >= 2 && cells[0] !== urlCell ? cells[0] : enriched.title;
      const customSubtitle =
        cells.length >= 3 && cells[1] !== urlCell ? cells[1] : enriched.subtitle;

      channels.push({
        id: `${source}-ch-${idx}`,
        icon: enriched.platform,
        title: customTitle,
        subtitle: customSubtitle,
        displayDomain: enriched.displayDomain,
        href: enriched.href,
        actionType: 'link',
      });
    });

    if (channels.length === 0) return null;

    return {
      profile,
      socials: [],
      channels,
      source,
    };
  }

  // Mode 2: Structured headered sheet
  const headers = firstRowHeaders;
  const records = nonEmptyRows
    .slice(1)
    .map((row, idx) => {
      const obj: Record<string, string> = {};
      headers.forEach((h, i) => {
        if (h) obj[h] = (row[i] ?? '').trim();
      });
      return { obj, idx };
    })
    .filter(({ obj }) => isRowEnabled(obj));

  if (records.length === 0) return null;

  records.sort((a, b) => {
    const orderA = Number(getField(a.obj, ['order', 'sort', 'priority']));
    const orderB = Number(getField(b.obj, ['order', 'sort', 'priority']));
    const validA = !Number.isNaN(orderA) && getField(a.obj, ['order', 'sort', 'priority']) !== '';
    const validB = !Number.isNaN(orderB) && getField(b.obj, ['order', 'sort', 'priority']) !== '';
    if (validA && validB) return orderA - orderB;
    if (validA) return -1;
    if (validB) return 1;
    return a.idx - b.idx;
  });

  const socials: SocialLinkItem[] = [];
  const channels: ChannelLinkItem[] = [];

  for (const { obj, idx } of records) {
    const rowType = getField(obj, ['type', 'row_type', 'kind', 'section']).toLowerCase();

    if (rowType === 'profile' || rowType === 'shop' || rowType === 'meta' || rowType === 'header') {
      const name = getField(obj, ['title', 'name', 'shop_name']);
      const tagline = getField(obj, ['subtitle', 'tagline', 'description', 'bio']);
      const bio = getField(obj, ['bio', 'description', 'subtitle']);
      const domain = getField(obj, ['domain', 'handle']);
      const url = sanitizeHref(getField(obj, ['url', 'href', 'link', 'website']));
      const email = getField(obj, ['email', 'contact_email']);
      const avatar = getField(obj, ['avatar', 'avatar_url', 'logo', 'image']);
      const wallpaper = getField(obj, ['wallpaper', 'wallpaper_url', 'background', 'bg']);

      if (name) profile.name = name;
      if (tagline) profile.tagline = tagline;
      if (bio) profile.bio = bio;
      if (domain) {
        profile.domain = domain.replace(/^https?:\/\//i, '').replace(/\/.*$/, '');
      } else if (url && url.startsWith('http')) {
        try {
          profile.domain = new URL(url).hostname.replace(/^www\./, '');
        } catch {
          // keep existing domain
        }
      }
      if (url && url.startsWith('http')) {
        profile.fullUrl = url;
      } else {
        profile.fullUrl = `https://${profile.domain}`;
      }
      if (email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        profile.email = email;
      }
      profile.avatarUrl = sanitizeImageUrl(avatar, profile.avatarUrl);
      profile.wallpaperUrl = sanitizeImageUrl(wallpaper, profile.wallpaperUrl);
      continue;
    }

    const rawUrl = getField(obj, ['url', 'href', 'link', 'target', 'domain']);
    const safeUrl = sanitizeHref(rawUrl);
    if (!safeUrl) continue;

    const enriched = safeUrl.startsWith('http') ? enrichDomainEntry(rawUrl) : null;
    const title = getField(obj, ['title', 'name', 'label', 'channel']) || enriched?.title || rawUrl;
    const subtitle =
      getField(obj, ['subtitle', 'description', 'desc', 'handle']) ||
      enriched?.subtitle ||
      (safeUrl.startsWith('mailto:') ? 'Partnerships & inquiries' : 'Open channel');

    const icon = resolveChannelPlatform(
      getField(obj, ['icon', 'platform', 'channel_type']),
      safeUrl,
      title
    );
    const accentColor = sanitizeHexColor(getField(obj, ['color', 'accent', 'border_color']));

    if (rowType === 'social' || rowType === 'icon') {
      socials.push({
        id: `sheet-social-${idx}`,
        icon,
        label: title,
        handle: subtitle || title,
        href: safeUrl,
        accentColor,
      });
      continue;
    }

    const isContact =
      safeUrl.startsWith('mailto:') ||
      icon === ChannelPlatform.Email ||
      (icon === ChannelPlatform.Gmail && safeUrl.startsWith('mailto:'));
    if (safeUrl.startsWith('mailto:')) {
      profile.email = safeUrl.slice(7);
    }

    channels.push({
      id: `sheet-channel-${idx}`,
      icon,
      title,
      subtitle,
      displayDomain: enriched?.displayDomain,
      href: safeUrl,
      actionType: isContact ? 'contact' : 'link',
      accentColor,
    });
  }

  const resolvedSocials: SocialLinkItem[] =
    socials.length > 0
      ? socials
      : channels
          .filter((ch) => SOCIAL_PLATFORMS.has(ch.icon))
          .slice(0, 6)
          .map((ch) => ({
            id: `derived-${ch.id}`,
            icon: ch.icon,
            label: ch.title,
            handle: ch.subtitle,
            href: ch.href,
            accentColor: ch.accentColor,
          }));

  if (channels.length === 0 && resolvedSocials.length === 0) {
    return null;
  }

  return {
    profile,
    socials: resolvedSocials,
    channels,
    source,
  };
}

async function readAttachedSheetData(tabName: string): Promise<ShopData | null> {
  try {
    const resolvedFile = path.resolve(ATTACHED_SHEET_DIR, ATTACHED_SHEET_FILENAME);
    if (!resolvedFile.startsWith(ATTACHED_SHEET_DIR + path.sep)) {
      return null;
    }
    const rawContent = await readFile(resolvedFile, 'utf8');
    const matrix = parseCsvRows(rawContent);
    return parseSheetMatrix(matrix, tabName, 'attached-sheet');
  } catch {
    return null;
  }
}

export async function fetchShopDataFromSheet(rawTabName?: string | null): Promise<ShopData> {
  const tabName = sanitizeTabName(rawTabName);
  const sheetId = (process.env.GOOGLE_SHEET_ID || '').trim();
  const apiKey = (process.env.GOOGLE_SHEETS_API_KEY || '').trim();
  const cacheSecondsRaw = Number(process.env.SHEET_CACHE_SECONDS || '60');
  const revalidate =
    Number.isFinite(cacheSecondsRaw) && cacheSecondsRaw >= 0 && cacheSecondsRaw <= 86400
      ? Math.floor(cacheSecondsRaw)
      : 60;

  // 1. Live Google Sheet via .env when GOOGLE_SHEET_ID is configured
  if (sheetId && SHEET_ID_REGEX.test(sheetId)) {
    try {
      if (apiKey) {
        const range = encodeURIComponent(`'${tabName.replace(/'/g, "''")}'!A1:Z200`);
        const apiUrl = `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(sheetId)}/values/${range}?key=${encodeURIComponent(apiKey)}`;
        const res = await fetch(apiUrl, { next: { revalidate } });

        if (res.ok) {
          const json = (await res.json()) as { values?: string[][] };
          if (Array.isArray(json.values) && json.values.length > 0) {
            const parsed = parseSheetMatrix(json.values, tabName, 'google-sheet');
            if (parsed) return parsed;
          }
        }
      }

      const csvUrl = `https://docs.google.com/spreadsheets/d/${encodeURIComponent(sheetId)}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent(tabName)}`;
      const csvRes = await fetch(csvUrl, { next: { revalidate } });

      if (csvRes.ok) {
        const contentType = csvRes.headers.get('content-type') || '';
        const text = await csvRes.text();
        if (!contentType.includes('text/html') && !text.trimStart().startsWith('<!DOCTYPE')) {
          const matrix = parseCsvRows(text);
          const parsed = parseSheetMatrix(matrix, tabName, 'google-sheet');
          if (parsed) return parsed;
        }
      }
    } catch {
      // Fall through cleanly to attached sheet / defaults
    }
  }

  // 2. Attached workspace sheet export (Facebook_account_test_7093ebe1)
  const attachedData = await readAttachedSheetData(tabName);
  if (attachedData) {
    return attachedData;
  }

  return getDefaultShopData(tabName);
}
