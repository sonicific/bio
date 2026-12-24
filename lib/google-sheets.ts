import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { cache } from 'react';
import { resolveCategoryIconType } from '@/lib/category-icons';
import {
  ChannelPlatform,
  enrichDomainEntry,
  resolveChannelPlatform,
} from '@/lib/channel-platforms';
import {
  CONTACT_EMAIL,
  ChannelLinkItem,
  DEFAULT_AVATAR_URL,
  DEFAULT_WALLPAPER_URL,
  PROFILE,
  RichTextSegment,
  ShopData,
  ShopProfile,
  getAppBaseUrl,
  getDefaultShopData,
} from '@/lib/mintify-data';
import {
  type ParsedSheetRichColumns,
  normalizePlainTextForMatch,
  parseSheetCol2RichTextFromHtml,
} from '@/lib/sheet-rich-text';
import {
  type ThemeTemplateId,
  parseThemeTemplateKey,
} from '@/lib/theme-templates';

const SHEET_ID_REGEX = /^[a-zA-Z0-9_-]{10,120}$/;
const TAB_NAME_REGEX = /^[a-zA-Z0-9._\-\s]{1,80}$/;
const NUMERIC_GID_REGEX = /^[0-9]{1,20}$/;
const URL_OR_DOMAIN_REGEX = /^(?:https?:\/\/)?(?:www\.)?[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+(?:\/[^\s]*)?$/i;
const EMAIL_REGEX = /^(?:mailto:)?[^\s@]+@[^\s@]+\.[^\s@]+$/i;

// Store any local fallback sheet export outside `public/` so it is never exposed over HTTP
const ATTACHED_SHEET_DIR = path.resolve(process.cwd(), 'data');
const ATTACHED_SHEET_FILENAME = 'Facebook_account_test_7093ebe1';
const SHEET_FETCH_TIMEOUT_MS = 4500;

const PRIVATE_OR_LOCAL_HOST_REGEX =
  /^(?:localhost|127\.|10\.|192\.168\.|169\.254\.|0\.0\.0\.0|\[::1\]|::1|172\.(?:1[6-9]|2\d|3[0-1])\.)/i;

const PLATFORM_HOSTS = [
  'localhost',
  '127.0.0.1',
  '0.0.0.0',
  '.run.app',
  '.vercel.app',
  '.netlify.app',
];

export interface ShopIdentifier {
  /** Tab name (e.g. "yourstore.com") when provided by name or custom domain */
  tabName: string | null;
  /** Numeric Google Sheet tab gid (e.g. "0", "1847291042") when provided as numeric ID */
  gid: string | null;
}

export function resolveShopIdentifier({
  idParam,
  hostHeader,
}: {
  idParam?: string | null;
  hostHeader?: string | null;
}): ShopIdentifier {
  if (idParam && idParam.trim()) {
    const raw = idParam.trim();
    if (NUMERIC_GID_REGEX.test(raw)) {
      return { tabName: null, gid: raw };
    }
    const cleanTab = raw
      .replace(/^https?:\/\//i, '')
      .replace(/\/.*$/, '')
      .replace(/^www\./i, '')
      .trim();
    if (cleanTab && TAB_NAME_REGEX.test(cleanTab)) {
      return { tabName: cleanTab, gid: null };
    }
  }

  if (hostHeader) {
    const cleanHost = hostHeader.split(':')[0].trim().toLowerCase().replace(/^www\./, '');
    const isPlatformHost =
      !cleanHost ||
      PLATFORM_HOSTS.some((suffix) =>
        suffix.startsWith('.') ? cleanHost.endsWith(suffix) : cleanHost === suffix
      );
    if (!isPlatformHost && TAB_NAME_REGEX.test(cleanHost)) {
      return { tabName: cleanHost, gid: null };
    }
  }

  // No explicit ID in URL -> use first tab (gid=0) when shared sheet is configured
  return { tabName: null, gid: null };
}

function isUrlOrEmailCell(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed || /\s/.test(trimmed)) return false;
  return URL_OR_DOMAIN_REGEX.test(trimmed) || EMAIL_REGEX.test(trimmed);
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

/**
 * RFC-4180 compliant CSV parser supporting quoted fields, commas, and UTF-8 text.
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

function formatShopNameFromTab(tabName: string): string {
  const clean = tabName.trim();
  if (!clean) return PROFILE.name;
  if (clean.toLowerCase() === PROFILE.domain.toLowerCase()) {
    return PROFILE.name;
  }

  // Strip TLD if tabName is a domain (e.g., "EspressoCraft.site" -> "EspressoCraft")
  const base = clean.includes('.') ? clean.split('.')[0] : clean;
  const spaced = base
    .replace(/[-_]+/g, ' ')
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .trim();

  if (!spaced) return clean;
  return spaced.replace(/\b\w/g, (c) => c.toUpperCase());
}

function sanitizeAvatarUrl(
  raw: string | undefined,
  driveWidth = 160
): string | undefined {
  if (!raw) return undefined;
  const trimmed = raw.trim();
  if (!trimmed || /\s/.test(trimmed)) return undefined;

  const withProtocol = /^https?:\/\//i.test(trimmed)
    ? trimmed
    : URL_OR_DOMAIN_REGEX.test(trimmed)
      ? `https://${trimmed}`
      : '';
  if (!withProtocol) return undefined;

  try {
    const parsed = new URL(withProtocol);
    // Require HTTPS to prevent mixed-content warnings and insecure loads
    if (parsed.protocol !== 'https:') {
      return undefined;
    }

    const host = parsed.hostname.toLowerCase();
    if (!host || PRIVATE_OR_LOCAL_HOST_REGEX.test(host) || host.endsWith('.local')) {
      return undefined;
    }

    // Convenience: convert Google Drive share links into direct resized image URLs
    if (host === 'drive.google.com') {
      const fileMatch = parsed.pathname.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
      const idParam = parsed.searchParams.get('id');
      const fileId = fileMatch?.[1] || (idParam && /^[a-zA-Z0-9_-]+$/.test(idParam) ? idParam : null);
      if (fileId) {
        return `https://lh3.googleusercontent.com/d/${encodeURIComponent(fileId)}=w${driveWidth}`;
      }
    }

    return parsed.toString();
  } catch {
    return undefined;
  }
}

function buildProfileFromTab(
  tabName: string | null,
  shopDesc?: string,
  shopGuideTitle?: string,
  shopAvatarUrl?: string,
  shopTheme?: ThemeTemplateId
): ShopProfile {
  const cleanTab = tabName?.trim();
  const avatarUrl = shopAvatarUrl || DEFAULT_AVATAR_URL;
  const theme: ThemeTemplateId = shopTheme || 'default';
  const guideTitle = shopGuideTitle?.trim() || undefined;

  if (!cleanTab) {
    return {
      ...PROFILE,
      tagline: shopDesc || PROFILE.tagline,
      bio: shopDesc || PROFILE.bio,
      ...(guideTitle ? { guideTitle } : {}),
      avatarUrl,
      theme,
    };
  }

  const displayDomain = cleanTab.replace(/^https?:\/\//i, '').replace(/\/.*$/, '');
  const fullUrl = displayDomain.includes('.')
    ? `https://${displayDomain}`
    : `${getAppBaseUrl()}/${encodeURIComponent(displayDomain)}`;

  return {
    tabName: displayDomain,
    name: formatShopNameFromTab(displayDomain),
    domain: displayDomain,
    fullUrl,
    email: CONTACT_EMAIL,
    tagline: shopDesc || PROFILE.tagline,
    bio: shopDesc || PROFILE.bio,
    ...(guideTitle ? { guideTitle } : {}),
    wallpaperUrl: DEFAULT_WALLPAPER_URL,
    avatarUrl,
    theme,
  };
}

const URL_HEADER_KEYS = ['url', 'link', 'domain', 'website', 'href'];
const DESC_HEADER_KEYS = ['desc', 'description', 'subtitle', 'mo ta', 'mô tả'];
const TITLE_HEADER_KEYS = ['title', 'name', 'ten', 'tên'];
const IMAGE_HEADER_KEYS = [
  'image',
  'img',
  'avatar',
  'photo',
  'thumbnail',
  'thumb',
  'anh',
  'ảnh',
  'hinh',
  'hình',
];
const CATEGORY_HEADER_KEYS = [
  'category',
  'categories',
  'cat',
  'icon',
  'type',
  'niche',
  'tag',
  'danh muc',
  'danh mục',
  'linh vuc',
  'lĩnh vực',
];

function isSimpleHeaderRow(row: string[]): boolean {
  const firstCell = (row[0] || '').replace(/^\ufeff/, '').trim().toLowerCase();
  if (!URL_HEADER_KEYS.includes(firstCell)) return false;

  const otherCells = row.slice(1).map((c) => (c || '').trim().toLowerCase()).filter(Boolean);
  if (otherCells.length === 0) return true;

  return otherCells.every(
    (cell) =>
      DESC_HEADER_KEYS.includes(cell) ||
      TITLE_HEADER_KEYS.includes(cell) ||
      IMAGE_HEADER_KEYS.includes(cell) ||
      CATEGORY_HEADER_KEYS.includes(cell)
  );
}

function resolveRowRichSubtitle(
  rowIndex: number,
  descVal: string,
  richCol2?: ParsedSheetRichColumns | null
): RichTextSegment[] | undefined {
  // Apply rich-text styling only to Column 2 from Row 2 onwards (0-based rowIndex >= 1)
  if (rowIndex < 1 || !descVal || !richCol2) return undefined;
  const targetNorm = normalizePlainTextForMatch(descVal);
  if (!targetNorm) return undefined;

  const byRow = richCol2.byRowIndex.get(rowIndex);
  if (byRow && normalizePlainTextForMatch(byRow.plainText) === targetNorm) {
    return byRow.segments;
  }

  return richCol2.byNormalizedText.get(targetNorm);
}

/**
 * Parses a shop tab supporting both Google Sheet formats seamlessly:
 * - Tab name = shop displayed domain (and derived shop display name)
 * - Legacy 3-column format (TikTok tabs):
 *     Row 1  = Col 1: Shop description | Col 2: Shop avatar URL (optional) | Col 3: Theme key (optional)
 *     Row 2+ = Col 1: URL | Col 2: Description (optionally rich-formatted)
 * - New 4-column format (Facebook & other apps/browsers):
 *     Row 1  = Col 1: Shop description | Col 2: Guide title (optional) | Col 3: Shop avatar URL (optional) | Col 4: Theme key (optional)
 *     Row 2+ = Col 1: URL | Col 2: Description (optionally rich-formatted) | Col 3: Item image URL (optional) | Col 4: Category icon type (optional)
 */
export function parseShopTabMatrix(
  matrix: string[][],
  resolvedTabName: string | null,
  source: 'google-sheet' | 'attached-sheet',
  richCol2?: ParsedSheetRichColumns | null
): ShopData | null {
  if (!matrix || matrix.length === 0) return null;

  let shopDescription: string | undefined;
  let shopGuideTitle: string | undefined;
  let shopAvatarUrl: string | undefined;
  let shopTheme: ThemeTemplateId | undefined;
  let linkStartIndex = 0;

  // Auto-detect Row 1 format (legacy 3-col vs new 4-col):
  const line1 = matrix[0] || [];
  const line1Col0 = (line1[0] || '').replace(/^\ufeff/, '').trim();
  const line1Col1 = (line1[1] || '').trim();
  const line1Col2 = (line1[2] || '').trim();
  const line1Col3 = (line1[3] || '').trim();

  const col1Avatar = sanitizeAvatarUrl(line1Col1, 160);
  const col2Avatar = sanitizeAvatarUrl(line1Col2, 160);
  const col2Theme = parseThemeTemplateKey(line1Col2);
  const col3Theme = parseThemeTemplateKey(line1Col3);

  // Legacy 3-col format (Ảnh 1): Col B is an avatar URL (and Col C is not),
  // OR Col B is blank & Col C is a theme key (and Col D is not a theme key).
  // Any arbitrary note/data in Col D will not hijack a Legacy 3-col tab.
  const isLegacy3ColRow1 =
    (Boolean(col1Avatar) && !col2Avatar) ||
    (!line1Col1 && Boolean(col2Theme) && !col3Theme);

  const hasRow1Metadata =
    (line1Col0 && !isUrlOrEmailCell(line1Col0)) ||
    (!line1Col0 &&
      (Boolean(line1Col1) ||
        Boolean(col1Avatar) ||
        Boolean(col2Avatar) ||
        Boolean(col2Theme) ||
        Boolean(col3Theme)));

  if (isSimpleHeaderRow(line1)) {
    linkStartIndex = 1;
  } else if (hasRow1Metadata) {
    shopDescription = line1Col0 || undefined;
    if (isLegacy3ColRow1) {
      // Legacy 3-col format: Col 2 = Shop avatar URL, Col 3 = Theme key (ignore Col 4)
      shopGuideTitle = undefined;
      shopAvatarUrl = col1Avatar;
      shopTheme = col2Theme ?? 'default';
    } else {
      // New 4-col format: Col 2 = Guide title, Col 3 = Shop avatar URL, Col 4 = Theme key
      shopGuideTitle = line1Col1 || undefined;
      shopAvatarUrl = col2Avatar;
      shopTheme = col3Theme ?? (!col2Avatar ? col2Theme : null) ?? 'default';
    }
    linkStartIndex = 1;
    // Skip optional header row on Line 2 right below the shop info row
    const line2 = matrix[1];
    if (line2 && isSimpleHeaderRow(line2)) {
      linkStartIndex = 2;
    }
  }

  const profile = buildProfileFromTab(
    resolvedTabName,
    shopDescription,
    shopGuideTitle,
    shopAvatarUrl,
    shopTheme
  );
  const channels: ChannelLinkItem[] = [];

  for (let i = linkStartIndex; i < matrix.length; i++) {
    const row = matrix[i];
    if (!row) continue;

    if (isSimpleHeaderRow(row)) {
      continue;
    }

    const col0 = (row[0] || '').replace(/^\ufeff/, '').trim();
    const descVal = (row[1] || '').trim();
    const rawCol2 = (row[2] || '').trim();
    const rawCol3 = (row[3] || '').trim();

    // Legacy 3-col tabs only use Col A (URL) & Col B (Desc); ignore any extra notes in Col C/D.
    // New 4-col tabs read Col C strictly as HTTPS image URL and Col D strictly as a known category key.
    const itemImageUrl = isLegacy3ColRow1
      ? undefined
      : sanitizeAvatarUrl(rawCol2, 480);
    const categoryRaw = isLegacy3ColRow1 ? '' : rawCol3;

    if (!col0) continue;

    const safeUrl = sanitizeHref(col0);
    if (!safeUrl) continue;

    const subtitleRich = resolveRowRichSubtitle(i, descVal, richCol2);

    if (safeUrl.startsWith('mailto:')) {
      const emailAddr = safeUrl.slice(7);
      profile.email = emailAddr;
      const category = resolveCategoryIconType(
        categoryRaw,
        ChannelPlatform.Email,
        descVal || 'Contact Me',
        safeUrl
      );
      channels.push({
        id: `${source}-link-${i}`,
        icon: ChannelPlatform.Email,
        title: 'Contact Me',
        displayDomain: emailAddr,
        subtitle: descVal || 'Partnerships & inquiries',
        ...(subtitleRich ? { subtitleRich } : {}),
        ...(itemImageUrl ? { imageUrl: itemImageUrl } : {}),
        category,
        href: safeUrl,
        actionType: 'contact',
      });
      continue;
    }

    const enriched = enrichDomainEntry(col0);
    const title = enriched.title;
    const desc = descVal || enriched.subtitle;
    const resolvedIcon = resolveChannelPlatform(
      categoryRaw || undefined,
      enriched.href,
      `${title} ${desc}`
    );
    const category = resolveCategoryIconType(
      categoryRaw,
      resolvedIcon !== ChannelPlatform.Website ? resolvedIcon : enriched.platform,
      `${title} ${desc}`,
      enriched.href
    );

    channels.push({
      id: `${source}-link-${i}`,
      icon: resolvedIcon,
      title,
      displayDomain: enriched.displayDomain,
      subtitle: desc,
      ...(subtitleRich ? { subtitleRich } : {}),
      ...(itemImageUrl ? { imageUrl: itemImageUrl } : {}),
      category,
      href: enriched.href,
      actionType: 'link',
    });
  }

  if (channels.length === 0) {
    return null;
  }

  return {
    profile,
    socials: [],
    channels,
    source,
  };
}

function extractSheetIdFromEnv(): string | null {
  const rawId = (process.env.GOOGLE_SHEET_ID || '').trim();
  if (rawId && SHEET_ID_REGEX.test(rawId)) {
    return rawId;
  }

  const rawUrl = (process.env.GOOGLE_SHEET_URL || '').trim();
  if (rawUrl) {
    const match = rawUrl.match(/\/spreadsheets\/d\/([a-zA-Z0-9_-]{10,120})/);
    if (match && match[1] && SHEET_ID_REGEX.test(match[1])) {
      return match[1];
    }
    if (SHEET_ID_REGEX.test(rawUrl)) {
      return rawUrl;
    }
  }

  return null;
}

/**
 * Extracts the real tab name from Google Sheets' Content-Disposition header
 * (e.g. `attachment; filename="My Sheet - EspressoCraft.site.csv"` -> `EspressoCraft.site`).
 */
function extractTabNameFromContentDisposition(headerValue: string | null): string | null {
  if (!headerValue) return null;

  let filename = '';
  const utf8Match = headerValue.match(/filename\*\s*=\s*UTF-8''([^;\r\n]+)/i);
  if (utf8Match && utf8Match[1]) {
    try {
      filename = decodeURIComponent(utf8Match[1].trim().replace(/^"|"$/g, ''));
    } catch {
      filename = utf8Match[1].trim().replace(/^"|"$/g, '');
    }
  } else {
    const asciiMatch = headerValue.match(/filename\s*=\s*"?([^";\r\n]+)"?/i);
    if (asciiMatch && asciiMatch[1]) {
      filename = asciiMatch[1].trim();
    }
  }

  if (!filename) return null;
  const withoutExt = filename.replace(/\.csv$/i, '').trim();
  const dashIndex = withoutExt.lastIndexOf(' - ');
  const candidate = (dashIndex >= 0 ? withoutExt.slice(dashIndex + 3) : withoutExt).trim();

  if (candidate && TAB_NAME_REGEX.test(candidate)) {
    return candidate;
  }
  return null;
}

async function readAttachedSheetData(resolvedTabName: string | null): Promise<ShopData | null> {
  try {
    const resolvedFile = path.resolve(ATTACHED_SHEET_DIR, ATTACHED_SHEET_FILENAME);
    if (!resolvedFile.startsWith(ATTACHED_SHEET_DIR + path.sep)) {
      return null;
    }
    const rawContent = await readFile(resolvedFile, 'utf8');
    const matrix = parseCsvRows(rawContent);
    return parseShopTabMatrix(matrix, resolvedTabName, 'attached-sheet');
  } catch {
    return null;
  }
}

function getSheetRevalidateSeconds(): number {
  const cacheSecondsRaw = Number(process.env.SHEET_CACHE_SECONDS || '60');
  return Number.isFinite(cacheSecondsRaw) && cacheSecondsRaw >= 0 && cacheSecondsRaw <= 86400
    ? Math.floor(cacheSecondsRaw)
    : 60;
}

function normalizeMatrixForComparison(matrix: string[][]): string {
  return JSON.stringify(
    matrix
      .map((row) => row.map((cell) => (cell || '').replace(/^\ufeff/, '').trim()))
      .filter((row) => row.some((cell) => cell.length > 0))
  );
}

async function fetchSheetCsv(
  url: string,
  revalidate: number
): Promise<{ text: string; contentDisposition: string | null } | null> {
  try {
    const csvRes = await fetch(url, {
      next: { revalidate },
      redirect: 'follow',
      signal: AbortSignal.timeout(SHEET_FETCH_TIMEOUT_MS),
    });

    if (!csvRes.ok) return null;
    const contentType = csvRes.headers.get('content-type') || '';
    const text = await csvRes.text();
    if (contentType.includes('text/html') || text.trimStart().startsWith('<!DOCTYPE')) {
      return null;
    }

    return {
      text,
      contentDisposition: csvRes.headers.get('content-disposition'),
    };
  } catch {
    return null;
  }
}

async function fetchSheetRichTextCol2(
  sheetId: string,
  gid: string,
  revalidate: number
): Promise<ParsedSheetRichColumns | null> {
  try {
    const htmlSheetUrl = `https://docs.google.com/spreadsheets/d/${encodeURIComponent(sheetId)}/htmlview/sheet?headers=false&gid=${encodeURIComponent(gid)}`;
    const res = await fetch(htmlSheetUrl, {
      next: { revalidate },
      redirect: 'follow',
      signal: AbortSignal.timeout(SHEET_FETCH_TIMEOUT_MS),
    });
    if (!res.ok) return null;
    const html = await res.text();
    if (!html || !html.includes('<tbody')) return null;
    return parseSheetCol2RichTextFromHtml(html);
  } catch {
    return null;
  }
}

export function isGoogleSheetConfigured(): boolean {
  return Boolean(extractSheetIdFromEnv());
}

export interface SheetTabMeta {
  name: string;
  gid: string;
}

function decodeJsStringLiteral(raw: string): string {
  try {
    return JSON.parse(`"${raw}"`) as string;
  } catch {
    return raw;
  }
}

function parseSheetTabsFromHtmlView(html: string): SheetTabMeta[] {
  const tabs: SheetTabMeta[] = [];
  const seenGids = new Set<string>();
  const regex =
    /items\.push\(\{name:\s*"((?:\\.|[^"\\])*)",\s*pageUrl:\s*"[^"]*",\s*gid:\s*"([0-9]+)"/g;

  for (const match of html.matchAll(regex)) {
    const rawName = match[1];
    const gid = match[2];
    if (!rawName || !gid || seenGids.has(gid)) continue;
    const name = decodeJsStringLiteral(rawName).trim();
    if (!name) continue;
    seenGids.add(gid);
    tabs.push({ name, gid });
  }

  return tabs;
}

const fetchGoogleSheetTabsCached = cache(
  async (): Promise<SheetTabMeta[] | null> => {
    const sheetId = extractSheetIdFromEnv();
    if (!sheetId) return null;

    const revalidate = getSheetRevalidateSeconds();
    const htmlUrl = `https://docs.google.com/spreadsheets/d/${encodeURIComponent(sheetId)}/htmlview`;

    try {
      const res = await fetch(htmlUrl, {
        next: { revalidate },
        redirect: 'follow',
        signal: AbortSignal.timeout(SHEET_FETCH_TIMEOUT_MS),
      });
      if (!res.ok) return null;
      const html = await res.text();
      const tabs = parseSheetTabsFromHtmlView(html);
      return tabs.length > 0 ? tabs : null;
    } catch {
      return null;
    }
  }
);

/**
 * Returns the authoritative list of real tabs currently present in the configured Google Sheet,
 * or `null` if no sheet is configured or metadata could not be retrieved.
 */
export async function fetchGoogleSheetTabs(): Promise<SheetTabMeta[] | null> {
  return fetchGoogleSheetTabsCached();
}

const fetchShopFromSheetOnlyCached = cache(
  async (tabName: string | null, gid: string | null): Promise<ShopData | null> => {
    const sheetId = extractSheetIdFromEnv();
    if (!sheetId) return null;

    const revalidate = getSheetRevalidateSeconds();
    const sheetTabs = await fetchGoogleSheetTabsCached();

    // 1. Authoritative lookup against the real Google Sheet tab list (prevents gviz fallback & bot phantom shops)
    if (sheetTabs && sheetTabs.length > 0) {
      let matchedTab: SheetTabMeta | undefined;

      if (gid) {
        matchedTab = sheetTabs.find((t) => t.gid === gid);
      } else if (tabName) {
        const targetLower = tabName.trim().toLowerCase();
        matchedTab = sheetTabs.find(
          (t) => t.name.trim().toLowerCase() === targetLower
        );
      } else {
        matchedTab = sheetTabs[0];
      }

      if (!matchedTab) {
        return null;
      }

      const csvUrl = `https://docs.google.com/spreadsheets/d/${encodeURIComponent(sheetId)}/export?format=csv&gid=${encodeURIComponent(matchedTab.gid)}`;
      const [res, richCol2] = await Promise.all([
        fetchSheetCsv(csvUrl, revalidate),
        fetchSheetRichTextCol2(sheetId, matchedTab.gid, revalidate),
      ]);
      if (!res) return null;

      const matrix = parseCsvRows(res.text);
      return parseShopTabMatrix(matrix, matchedTab.name, 'google-sheet', richCol2);
    }

    // 2. Fail-closed fallback when htmlview tab metadata is temporarily unavailable
    const targetGid = gid ?? (!tabName ? '0' : null);

    if (targetGid) {
      const csvUrl = `https://docs.google.com/spreadsheets/d/${encodeURIComponent(sheetId)}/export?format=csv&gid=${encodeURIComponent(targetGid)}`;
      const [res, richCol2] = await Promise.all([
        fetchSheetCsv(csvUrl, revalidate),
        fetchSheetRichTextCol2(sheetId, targetGid, revalidate),
      ]);
      if (!res) return null;

      const detectedTabName =
        tabName || extractTabNameFromContentDisposition(res.contentDisposition);
      if (!detectedTabName) return null;

      const matrix = parseCsvRows(res.text);
      return parseShopTabMatrix(matrix, detectedTabName, 'google-sheet', richCol2);
    }

    if (!tabName) return null;

    // Compare requested gviz tab against the default (first) tab; fail closed if verification fails
    const gvizUrl = `https://docs.google.com/spreadsheets/d/${encodeURIComponent(sheetId)}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent(tabName)}`;
    const defaultTabUrl = `https://docs.google.com/spreadsheets/d/${encodeURIComponent(sheetId)}/gviz/tq?tqx=out:csv`;

    const [tabRes, firstTabRes] = await Promise.all([
      fetchSheetCsv(gvizUrl, revalidate),
      fetchSheetCsv(defaultTabUrl, revalidate),
    ]);

    if (!tabRes || !firstTabRes) {
      // Cannot verify whether gviz fell back to the first tab -> reject (fail closed)
      return null;
    }

    const matrix = parseCsvRows(tabRes.text);
    const firstTabName = extractTabNameFromContentDisposition(
      firstTabRes.contentDisposition
    );
    const matchesFirstTabName =
      Boolean(firstTabName) &&
      firstTabName!.toLowerCase() === tabName.toLowerCase();

    if (!matchesFirstTabName) {
      const firstTabMatrix = parseCsvRows(firstTabRes.text);
      if (
        normalizeMatrixForComparison(matrix) ===
        normalizeMatrixForComparison(firstTabMatrix)
      ) {
        // Google Sheets gviz/tq silently returned the first tab because `tabName` does not exist
        return null;
      }
    }

    return parseShopTabMatrix(matrix, tabName, 'google-sheet');
  }
);

/**
 * Strict lookup: returns the matched Google Sheet shop, or `null` when the requested
 * Sheet Tab ID / tab name does not exist. Falls back to local defaults only when no
 * Google Sheet is configured at all.
 */
export async function fetchShopDataStrict(
  identifier: ShopIdentifier
): Promise<ShopData | null> {
  const { tabName, gid } = identifier;
  if (!tabName && !gid) {
    return null;
  }

  if (isGoogleSheetConfigured()) {
    return fetchShopFromSheetOnlyCached(tabName, gid);
  }

  const attachedData = await readAttachedSheetData(tabName);
  if (attachedData) {
    return attachedData;
  }

  return getDefaultShopData(tabName || undefined);
}

export async function fetchShopDataFromSheet(identifier: ShopIdentifier): Promise<ShopData> {
  const { tabName, gid } = identifier;
  const fromSheet = await fetchShopFromSheetOnlyCached(tabName, gid);
  if (fromSheet) {
    return fromSheet;
  }

  // Local workspace sheet export fallback (stored outside public/)
  const attachedData = await readAttachedSheetData(tabName);
  if (attachedData) {
    return attachedData;
  }

  return getDefaultShopData(tabName || undefined);
}
