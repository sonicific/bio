import {
  ChannelIconType,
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

const VALID_ICONS = new Set<ChannelIconType>([
  'website',
  'tiktok',
  'youtube',
  'facebook',
  'instagram',
  'contact',
  'shopee',
  'telegram',
  'zalo',
  'x',
  'threads',
  'store',
]);

const SOCIAL_ICON_SET = new Set<ChannelIconType>([
  'youtube',
  'facebook',
  'tiktok',
  'instagram',
  'x',
  'threads',
  'telegram',
  'zalo',
]);

const PLATFORM_HOSTS = [
  'localhost',
  '127.0.0.1',
  '0.0.0.0',
  '.run.app',
  '.vercel.app',
  '.netlify.app',
];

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

  // Allow plain email addresses in contact rows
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

function inferIconType(iconRaw: string | undefined, url: string, title: string): ChannelIconType {
  const normalized = (iconRaw || '').trim().toLowerCase();
  if (normalized === 'mail' || normalized === 'email') return 'contact';
  if (normalized === 'web' || normalized === 'globe' || normalized === 'site') return 'website';
  if (normalized === 'twitter') return 'x';
  if (normalized === 'fb') return 'facebook';
  if (normalized === 'yt') return 'youtube';
  if (normalized === 'ig') return 'instagram';
  if (normalized === 'tt') return 'tiktok';
  if (normalized === 'shop' || normalized === 'cart') return 'store';

  if (VALID_ICONS.has(normalized as ChannelIconType)) {
    return normalized as ChannelIconType;
  }

  const hay = `${url} ${title}`.toLowerCase();
  if (hay.startsWith('mailto:') || hay.includes('contact') || hay.includes('liên hệ')) return 'contact';
  if (hay.includes('tiktok.com') || hay.includes('tiktok')) return 'tiktok';
  if (hay.includes('youtube.com') || hay.includes('youtu.be') || hay.includes('youtube')) return 'youtube';
  if (hay.includes('facebook.com') || hay.includes('fb.com') || hay.includes('facebook')) return 'facebook';
  if (hay.includes('instagram.com') || hay.includes('instagram')) return 'instagram';
  if (hay.includes('shopee.')) return 'shopee';
  if (hay.includes('t.me/') || hay.includes('telegram')) return 'telegram';
  if (hay.includes('zalo.me') || hay.includes('zalo')) return 'zalo';
  if (hay.includes('x.com/') || hay.includes('twitter.com')) return 'x';
  if (hay.includes('threads.net')) return 'threads';
  return 'website';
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

function parseSheetMatrix(matrix: string[][], tabName: string): ShopData | null {
  if (!matrix || matrix.length < 2) return null;

  const headers = matrix[0].map(normalizeHeader);
  if (headers.length === 0 || headers.every((h) => !h)) return null;

  const records = matrix
    .slice(1)
    .filter((row) => row.some((cell) => cell && cell.trim() !== ''))
    .map((row, idx) => {
      const obj: Record<string, string> = {};
      headers.forEach((h, i) => {
        if (h) obj[h] = (row[i] ?? '').trim();
      });
      return { obj, idx };
    })
    .filter(({ obj }) => isRowEnabled(obj));

  if (records.length === 0) return null;

  // Sort by optional numeric `order` / `sort` column while preserving row order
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

  const inferredDomain = tabName.includes('.') ? tabName : `${tabName}.mintifystore.com`;
  const inferredName = tabName.includes('.')
    ? tabName
        .split('.')[0]
        .replace(/[-_]+/g, ' ')
        .replace(/\b\w/g, (c) => c.toUpperCase())
    : tabName.replace(/[-_]+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());

  const profile: ShopProfile = {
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

    const title = getField(obj, ['title', 'name', 'label', 'channel']);
    const subtitle = getField(obj, ['subtitle', 'description', 'desc', 'handle']);
    const rawUrl = getField(obj, ['url', 'href', 'link', 'target']);
    const safeUrl = sanitizeHref(rawUrl);

    if (!title || !safeUrl) continue;

    const icon = inferIconType(getField(obj, ['icon', 'platform', 'channel_type']), safeUrl, title);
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

    const isContact = icon === 'contact' || safeUrl.startsWith('mailto:');
    if (isContact && safeUrl.startsWith('mailto:')) {
      profile.email = safeUrl.slice(7);
    }

    channels.push({
      id: `sheet-channel-${idx}`,
      icon,
      title,
      subtitle: subtitle || (isContact ? 'Partnerships & inquiries' : 'Open channel'),
      href: safeUrl,
      actionType: isContact ? 'contact' : 'link',
      accentColor,
    });
  }

  // If the tab only listed channel rows without separate `social` rows, derive the top social icon bar automatically
  const resolvedSocials: SocialLinkItem[] =
    socials.length > 0
      ? socials
      : channels
          .filter((ch) => SOCIAL_ICON_SET.has(ch.icon))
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
    source: 'google-sheet',
  };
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

  if (!sheetId || !SHEET_ID_REGEX.test(sheetId)) {
    return getDefaultShopData(tabName);
  }

  try {
    // Path A: Google Sheets API v4 when GOOGLE_SHEETS_API_KEY is configured
    if (apiKey) {
      const range = encodeURIComponent(`'${tabName.replace(/'/g, "''")}'!A1:Z200`);
      const apiUrl = `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(sheetId)}/values/${range}?key=${encodeURIComponent(apiKey)}`;
      const res = await fetch(apiUrl, {
        next: { revalidate },
      });

      if (res.ok) {
        const json = (await res.json()) as { values?: string[][] };
        if (Array.isArray(json.values) && json.values.length > 0) {
          const parsed = parseSheetMatrix(json.values, tabName);
          if (parsed) return parsed;
        }
      }
    }

    // Path B: Public / Link-shared Google Sheets CSV export (no API key needed)
    const csvUrl = `https://docs.google.com/spreadsheets/d/${encodeURIComponent(sheetId)}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent(tabName)}`;
    const csvRes = await fetch(csvUrl, {
      next: { revalidate },
    });

    if (csvRes.ok) {
      const contentType = csvRes.headers.get('content-type') || '';
      const text = await csvRes.text();
      // Guard against Google returning an HTML sign-in page if the sheet is private
      if (!contentType.includes('text/html') && !text.trimStart().startsWith('<!DOCTYPE')) {
        const matrix = parseCsvRows(text);
        const parsed = parseSheetMatrix(matrix, tabName);
        if (parsed) return parsed;
      }
    }
  } catch {
    // Fall through cleanly to default shop data on network or timeout issues
  }

  return getDefaultShopData(tabName);
}
