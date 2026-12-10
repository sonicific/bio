import {
  ChannelPlatform,
  enrichDomainEntry,
  resolveChannelPlatform,
} from "@/lib/channel-platforms";
import {
  ChannelLinkItem,
  DEFAULT_AVATAR_URL,
  DEFAULT_WALLPAPER_URL,
  PROFILE,
  ShopData,
  ShopProfile,
  getDefaultShopData,
} from "@/lib/mintify-data";
import { readFile } from "node:fs/promises";
import path from "node:path";

const SHEET_ID_REGEX = /^[a-zA-Z0-9_-]{10,120}$/;
const TAB_NAME_REGEX = /^[a-zA-Z0-9._\-\s]{1,80}$/;
const NUMERIC_GID_REGEX = /^[0-9]{1,20}$/;
const URL_OR_DOMAIN_REGEX =
  /^(?:https?:\/\/)?(?:www\.)?[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+(?:\/[^\s]*)?$/i;
const EMAIL_REGEX = /^(?:mailto:)?[^\s@]+@[^\s@]+\.[^\s@]+$/i;

const ATTACHED_SHEET_DIR = path.resolve(
  process.cwd(),
  "public",
  "assets",
  "aistudio",
);
const ATTACHED_SHEET_FILENAME = "Facebook_account_test_7093ebe1";

const PLATFORM_HOSTS = [
  "localhost",
  "127.0.0.1",
  "0.0.0.0",
  ".run.app",
  ".vercel.app",
  ".netlify.app",
];

export interface ShopIdentifier {
  /** Tab name (e.g. "mintifystore.com") when provided by name or custom domain */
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
      .replace(/^https?:\/\//i, "")
      .replace(/\/.*$/, "")
      .replace(/^www\./i, "")
      .trim();
    if (cleanTab && TAB_NAME_REGEX.test(cleanTab)) {
      return { tabName: cleanTab, gid: null };
    }
  }

  if (hostHeader) {
    const cleanHost = hostHeader
      .split(":")[0]
      .trim()
      .toLowerCase()
      .replace(/^www\./, "");
    const isPlatformHost =
      !cleanHost ||
      PLATFORM_HOSTS.some((suffix) =>
        suffix.startsWith(".")
          ? cleanHost.endsWith(suffix)
          : cleanHost === suffix,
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

  if (trimmed.toLowerCase().startsWith("mailto:")) {
    const emailPart = trimmed.slice(7).trim();
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailPart)) {
      return `mailto:${emailPart}`;
    }
    return null;
  }

  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
    return `mailto:${trimmed}`;
  }

  const withProtocol = /^https?:\/\//i.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;
  try {
    const parsed = new URL(withProtocol);
    if (parsed.protocol === "https:" || parsed.protocol === "http:") {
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
  let currentField = "";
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
      } else if (ch === ",") {
        currentRow.push(currentField);
        currentField = "";
      } else if (ch === "\r" && next === "\n") {
        currentRow.push(currentField);
        rows.push(currentRow);
        currentRow = [];
        currentField = "";
        i++;
      } else if (ch === "\n" || ch === "\r") {
        currentRow.push(currentField);
        rows.push(currentRow);
        currentRow = [];
        currentField = "";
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
  const base = clean.includes(".") ? clean.split(".")[0] : clean;
  const spaced = base
    .replace(/[-_]+/g, " ")
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .trim();

  if (!spaced) return clean;
  return spaced.replace(/\b\w/g, (c) => c.toUpperCase());
}

function buildProfileFromTab(
  tabName: string | null,
  shopDesc?: string,
): ShopProfile {
  const cleanTab = tabName?.trim();
  if (!cleanTab) {
    return {
      ...PROFILE,
      tagline: shopDesc || PROFILE.tagline,
      bio: shopDesc || PROFILE.bio,
    };
  }

  const displayDomain = cleanTab
    .replace(/^https?:\/\//i, "")
    .replace(/\/.*$/, "");
  const fullUrl = displayDomain.includes(".")
    ? `https://${displayDomain}`
    : PROFILE.fullUrl;

  return {
    tabName: displayDomain,
    name: formatShopNameFromTab(displayDomain),
    domain: displayDomain,
    fullUrl,
    email: PROFILE.email,
    tagline: shopDesc || PROFILE.tagline,
    bio: shopDesc || PROFILE.bio,
    wallpaperUrl: DEFAULT_WALLPAPER_URL,
    avatarUrl: DEFAULT_AVATAR_URL,
  };
}

const URL_HEADER_KEYS = ["url", "link", "domain", "website", "href"];
const DESC_HEADER_KEYS = ["desc", "description", "subtitle", "mo ta", "mô tả"];
const CATEGORY_HEADER_KEYS = [
  "categories",
  "category",
  "niche",
  "icon",
  "type",
  "linh vuc",
  "lĩnh vực",
  "nganh",
  "ngành",
];
const TITLE_HEADER_KEYS = ["title", "name", "ten", "tên"];

function isSimpleHeaderRow(row: string[]): boolean {
  const firstCell = (row[0] || "")
    .replace(/^\ufeff/, "")
    .trim()
    .toLowerCase();
  if (!URL_HEADER_KEYS.includes(firstCell)) return false;

  const otherCells = row
    .slice(1)
    .map((c) => (c || "").trim().toLowerCase())
    .filter(Boolean);
  if (otherCells.length === 0) return true;

  return otherCells.every(
    (cell) =>
      DESC_HEADER_KEYS.includes(cell) ||
      CATEGORY_HEADER_KEYS.includes(cell) ||
      TITLE_HEADER_KEYS.includes(cell),
  );
}

interface DetectedColumns {
  descIndex: number;
  categoryIndex: number;
  titleIndex: number;
  hasExplicitCategoriesColumn: boolean;
}

function detectColumnsFromHeader(headerRow: string[]): DetectedColumns {
  const normalized = headerRow.map((cell) =>
    (cell || "")
      .replace(/^\ufeff/, "")
      .trim()
      .toLowerCase(),
  );

  const categoryIndex = normalized.findIndex((cell) =>
    CATEGORY_HEADER_KEYS.includes(cell),
  );
  const titleIndex = normalized.findIndex((cell) =>
    TITLE_HEADER_KEYS.includes(cell),
  );
  let descIndex = normalized.findIndex((cell) =>
    DESC_HEADER_KEYS.includes(cell),
  );

  if (descIndex === -1 && categoryIndex !== 1 && titleIndex !== 1) {
    descIndex = 1;
  }

  return {
    descIndex,
    categoryIndex,
    titleIndex,
    hasExplicitCategoriesColumn: categoryIndex >= 0,
  };
}

/**
 * Parses a shop tab using the user format:
 * - Tab name = shop displayed domain (and derived shop display name)
 * - Line 1 (Row 1) = Shop description (unless Row 1 is blank, a header row, or already a link URL)
 * - Subsequent rows:
 *     Col 1 = URL
 *     Col 2 = Link description
 *     Col 3 (or header-detected `categories` column) = Category / Niche / Icon enum
 *   If the `categories` column does not exist or a link has no category value,
 *   a non-repeating random niche category icon is assigned automatically.
 */
function parseShopTabMatrix(
  matrix: string[][],
  resolvedTabName: string | null,
  source: "google-sheet" | "attached-sheet",
): ShopData | null {
  if (!matrix || matrix.length === 0) return null;

  let shopDescription: string | undefined;
  let linkStartIndex = 0;

  // Default column positions when no header row is provided
  let columns: DetectedColumns = {
    descIndex: 1,
    categoryIndex: 2,
    titleIndex: 3,
    hasExplicitCategoriesColumn: false,
  };

  // Check Line 1 (index 0) for Shop Description or Header Row
  const line1 = matrix[0] || [];
  const line1Col0 = (line1[0] || "").replace(/^\ufeff/, "").trim();

  if (isSimpleHeaderRow(line1)) {
    columns = detectColumnsFromHeader(line1);
    linkStartIndex = 1;
  } else if (line1Col0 && !isUrlOrEmailCell(line1Col0)) {
    shopDescription = line1Col0;
    linkStartIndex = 1;
    // Check if Line 2 (index 1) is a header row right below the shop description
    const line2 = matrix[1];
    if (line2 && isSimpleHeaderRow(line2)) {
      columns = detectColumnsFromHeader(line2);
      linkStartIndex = 2;
    }
  }

  // Verify if the sheet actually has a `categories` column (either declared in header or populated in Col 3)
  const hasCategoriesFieldInSheet =
    columns.hasExplicitCategoriesColumn ||
    (columns.categoryIndex >= 0 &&
      matrix
        .slice(linkStartIndex)
        .some((row) =>
          Boolean(row && (row[columns.categoryIndex] || "").trim()),
        ));

  const profile = buildProfileFromTab(resolvedTabName, shopDescription);
  const channels: ChannelLinkItem[] = [];
  const usedRandomIcons = new Set<ChannelPlatform>();

  for (let i = linkStartIndex; i < matrix.length; i++) {
    const row = matrix[i];
    if (!row) continue;

    if (isSimpleHeaderRow(row)) {
      columns = detectColumnsFromHeader(row);
      continue;
    }

    const col0 = (row[0] || "").replace(/^\ufeff/, "").trim();
    const descVal =
      columns.descIndex >= 0 ? (row[columns.descIndex] || "").trim() : "";
    const categoryVal =
      hasCategoriesFieldInSheet && columns.categoryIndex >= 0
        ? (row[columns.categoryIndex] || "").trim()
        : "";
    const titleVal =
      columns.titleIndex >= 0 ? (row[columns.titleIndex] || "").trim() : "";

    if (!col0) continue;

    const safeUrl = sanitizeHref(col0);
    if (!safeUrl) continue;

    if (safeUrl.startsWith("mailto:")) {
      const emailAddr = safeUrl.slice(7);
      profile.email = emailAddr;
      const platform = resolveChannelPlatform(
        categoryVal || undefined,
        safeUrl,
        descVal || "Email",
      );
      channels.push({
        id: `${source}-link-${i}`,
        icon: platform,
        title:
          titleVal ||
          (platform === ChannelPlatform.Gmail ? "Gmail" : "Contact Me"),
        displayDomain: emailAddr,
        subtitle: descVal || "Partnerships & inquiries",
        href: safeUrl,
        actionType: "contact",
      });
      continue;
    }

    const enriched = enrichDomainEntry(col0);
    const title = titleVal || enriched.title;
    const desc = descVal || enriched.subtitle;

    // Check categories column/field: if missing or empty on this link, allow random niche fallback
    const resolvedIcon = resolveChannelPlatform(
      categoryVal || undefined,
      enriched.href,
      `${title} ${desc}`,
      {
        randomFallback: true,
        usedIcons: usedRandomIcons,
      },
    );

    channels.push({
      id: `${source}-link-${i}`,
      icon: resolvedIcon,
      title,
      displayDomain: enriched.displayDomain,
      subtitle: desc,
      href: enriched.href,
      actionType: "link",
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
  const rawId = (process.env.GOOGLE_SHEET_ID || "").trim();
  if (rawId && SHEET_ID_REGEX.test(rawId)) {
    return rawId;
  }

  const rawUrl = (process.env.GOOGLE_SHEET_URL || "").trim();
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
function extractTabNameFromContentDisposition(
  headerValue: string | null,
): string | null {
  if (!headerValue) return null;

  let filename = "";
  const utf8Match = headerValue.match(/filename\*\s*=\s*UTF-8''([^;\r\n]+)/i);
  if (utf8Match && utf8Match[1]) {
    try {
      filename = decodeURIComponent(utf8Match[1].trim().replace(/^"|"$/g, ""));
    } catch {
      filename = utf8Match[1].trim().replace(/^"|"$/g, "");
    }
  } else {
    const asciiMatch = headerValue.match(/filename\s*=\s*"?([^";\r\n]+)"?/i);
    if (asciiMatch && asciiMatch[1]) {
      filename = asciiMatch[1].trim();
    }
  }

  if (!filename) return null;
  const withoutExt = filename.replace(/\.csv$/i, "").trim();
  const dashIndex = withoutExt.lastIndexOf(" - ");
  const candidate = (
    dashIndex >= 0 ? withoutExt.slice(dashIndex + 3) : withoutExt
  ).trim();

  if (candidate && TAB_NAME_REGEX.test(candidate)) {
    return candidate;
  }
  return null;
}

async function readAttachedSheetData(
  resolvedTabName: string | null,
): Promise<ShopData | null> {
  try {
    const resolvedFile = path.resolve(
      ATTACHED_SHEET_DIR,
      ATTACHED_SHEET_FILENAME,
    );
    if (!resolvedFile.startsWith(ATTACHED_SHEET_DIR + path.sep)) {
      return null;
    }
    const rawContent = await readFile(resolvedFile, "utf8");
    const matrix = parseCsvRows(rawContent);
    return parseShopTabMatrix(matrix, resolvedTabName, "attached-sheet");
  } catch {
    return null;
  }
}

export async function fetchShopDataFromSheet(
  identifier: ShopIdentifier,
): Promise<ShopData> {
  const { tabName, gid } = identifier;
  const sheetId = extractSheetIdFromEnv();
  const cacheSecondsRaw = Number(process.env.SHEET_CACHE_SECONDS || "60");
  const revalidate =
    Number.isFinite(cacheSecondsRaw) &&
    cacheSecondsRaw >= 0 &&
    cacheSecondsRaw <= 86400
      ? Math.floor(cacheSecondsRaw)
      : 60;

  // 1. Fetch directly from Shared Google Sheet ("Anyone with the link can view")
  if (sheetId) {
    try {
      const targetGid = gid ?? (!tabName ? "0" : null);
      const csvUrl = targetGid
        ? `https://docs.google.com/spreadsheets/d/${encodeURIComponent(sheetId)}/export?format=csv&gid=${encodeURIComponent(targetGid)}`
        : `https://docs.google.com/spreadsheets/d/${encodeURIComponent(sheetId)}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent(tabName!)}`;

      const csvRes = await fetch(csvUrl, {
        next: { revalidate },
        redirect: "follow",
      });

      if (csvRes.ok) {
        const contentType = csvRes.headers.get("content-type") || "";
        const text = await csvRes.text();
        if (
          !contentType.includes("text/html") &&
          !text.trimStart().startsWith("<!DOCTYPE")
        ) {
          const detectedTabName =
            tabName ||
            extractTabNameFromContentDisposition(
              csvRes.headers.get("content-disposition"),
            );
          const matrix = parseCsvRows(text);
          const parsed = parseShopTabMatrix(
            matrix,
            detectedTabName,
            "google-sheet",
          );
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

  return getDefaultShopData(tabName || undefined);
}
