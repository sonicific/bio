export type AnalyticsGranularity = "day" | "week" | "month";

export type AnalyticsDatePreset =
  | "today"
  | "yesterday"
  | "7d"
  | "30d"
  | "90d"
  | "12m"
  | "this_week"
  | "this_month"
  | "custom";

export interface AnalyticsOverview {
  totalWebPageviews: number;
  uniqueWebVisitors: number;
  totalShopViews: number;
  uniqueShopVisitors: number;
  effectiveVisits: number;
  effectiveUniqueVisitors: number;
  totalSessions: number;
  totalLinkCopies: number;
  uniqueLinkCopiers: number;
  totalLinkClicks: number;
  uniqueLinkClickers: number;
  uniqueAnyLinkActors: number;
  copyLinkVisitorRate: number;
  clickLinkVisitorRate: number;
  anyLinkActionRate: number;
  copiesPerVisitRate: number;
  totalShares: number;
  totalQrOpens: number;
  totalQrDownloads: number;
  totalDomainCopies: number;
  totalContactSubmits: number;
  totalCopyFailures: number;
  avgTimeSpentSec: number;
  avgScrollDepthPct: number;
}

export interface AnalyticsGrowthDeltas {
  uniqueVisitorsPct: number | null;
  pageviewsPct: number | null;
  sessionsPct: number | null;
  linkCopiesPct: number | null;
  uniqueCopiersPct: number | null;
  conversionRateDiffPts: number | null;
  linkClicksPct: number | null;
}

export interface TimeSeriesPoint {
  bucket: string;
  webViews: number;
  shopViews: number;
  visits: number;
  uniqueVisitors: number;
  sessions: number;
  linkCopies: number;
  uniqueCopiers: number;
  linkClicks: number;
  copyRatePct: number;
}

export interface ShopStatRow {
  shopDomain: string;
  shopName: string;
  shopTab: string;
  visits: number;
  uniqueVisitors: number;
  sessions: number;
  linkCopies: number;
  uniqueCopiers: number;
  linkClicks: number;
  uniqueClickers: number;
  copyRatePct: number;
  shares: number;
  qrOpens: number;
}

export interface LinkStatRow {
  shopDomain: string;
  linkTitle: string;
  linkDomain: string;
  linkUrl: string;
  category: string;
  position: number;
  copyCount: number;
  uniqueCopiers: number;
  clickCount: number;
  uniqueClickers: number;
  totalActions: number;
  copyRateOfShopVisitorsPct: number;
}

export interface BrowserStatRow {
  inAppBrowser: string;
  visits: number;
  uniqueVisitors: number;
  linkCopies: number;
  uniqueCopiers: number;
  linkClicks: number;
  copyRatePct: number;
}

export interface ReferrerStatRow {
  source: string;
  visits: number;
  uniqueVisitors: number;
  linkCopies: number;
  copyRatePct: number;
}

export interface DeviceStatRow {
  deviceType: string;
  visits: number;
  uniqueVisitors: number;
  linkCopies: number;
  copyRatePct: number;
}

export interface CountryStatRow {
  countryName: string;
  countryCode: string;
  visits: number;
  uniqueVisitors: number;
  linkCopies: number;
  copyRatePct: number;
}

export interface AnalyticsDashboardResponse {
  configured: boolean;
  missingEnvVars?: string[];
  posthogAppUrl: string;
  timezone: "Asia/Ho_Chi_Minh";
  preset: AnalyticsDatePreset;
  granularity: AnalyticsGranularity;
  bucketUnit: "hour" | "day" | "week" | "month";
  dateRange: {
    startDate: string;
    endDate: string;
    prevStartDate: string;
    prevEndDate: string;
  };
  excludeDev: boolean;
  selectedShop: string | null;
  availableShops: Array<{ shopDomain: string; shopName: string }>;
  generatedAt: string;
  cached?: boolean;
  overview: AnalyticsOverview;
  previousOverview: AnalyticsOverview;
  deltas: AnalyticsGrowthDeltas;
  timeseries: TimeSeriesPoint[];
  shops: ShopStatRow[];
  links: LinkStatRow[];
  browsers: BrowserStatRow[];
  referrers: ReferrerStatRow[];
  devices: DeviceStatRow[];
  countries: CountryStatRow[];
}

const VN_OFFSET_MS = 7 * 60 * 60 * 1000;
const DAY_MS = 24 * 60 * 60 * 1000;
const DATE_YMD_REGEX = /^\d{4}-\d{2}-\d{2}$/;

function formatVnYmd(utcMs: number): string {
  const vn = new Date(utcMs + VN_OFFSET_MS);
  const y = vn.getUTCFullYear();
  const m = String(vn.getUTCMonth() + 1).padStart(2, "0");
  const d = String(vn.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function vnMidnightUtcMs(year: number, monthIndex: number, day: number): number {
  return Date.UTC(year, monthIndex, day, 0, 0, 0, 0) - VN_OFFSET_MS;
}

function parseVnYmdToStartUtcMs(ymd: string): number | null {
  if (!DATE_YMD_REGEX.test(ymd)) return null;
  const [y, m, d] = ymd.split("-").map(Number);
  if (!y || !m || !d || m < 1 || m > 12 || d < 1 || d > 31) return null;
  return vnMidnightUtcMs(y, m - 1, d);
}

export interface ResolvedDateWindow {
  startMs: number;
  endMs: number;
  prevStartMs: number;
  prevEndMs: number;
  startDate: string;
  endDate: string;
  prevStartDate: string;
  prevEndDate: string;
  isSingleDay: boolean;
}

/**
 * Resolves the requested preset or custom range strictly in Asia/Ho_Chi_Minh (GMT+7).
 */
export function resolveVnDateWindow({
  preset,
  from,
  to,
}: {
  preset: AnalyticsDatePreset;
  from?: string | null;
  to?: string | null;
}): ResolvedDateWindow {
  const nowMs = Date.now();
  const vnNow = new Date(nowMs + VN_OFFSET_MS);
  const y = vnNow.getUTCFullYear();
  const m = vnNow.getUTCMonth();
  const d = vnNow.getUTCDate();
  const todayStartMs = vnMidnightUtcMs(y, m, d);
  const tomorrowStartMs = todayStartMs + DAY_MS;

  let startMs = todayStartMs - 29 * DAY_MS;
  let endMs = tomorrowStartMs;

  if (preset === "today") {
    startMs = todayStartMs;
    endMs = tomorrowStartMs;
  } else if (preset === "yesterday") {
    startMs = todayStartMs - DAY_MS;
    endMs = todayStartMs;
  } else if (preset === "7d") {
    startMs = todayStartMs - 6 * DAY_MS;
    endMs = tomorrowStartMs;
  } else if (preset === "30d") {
    startMs = todayStartMs - 29 * DAY_MS;
    endMs = tomorrowStartMs;
  } else if (preset === "90d") {
    startMs = todayStartMs - 89 * DAY_MS;
    endMs = tomorrowStartMs;
  } else if (preset === "12m") {
    startMs = vnMidnightUtcMs(y - 1, m, d);
    endMs = tomorrowStartMs;
  } else if (preset === "this_week") {
    // ISO week starts Monday (getUTCDay: 0=Sun, 1=Mon, ..., 6=Sat)
    const dow = vnNow.getUTCDay();
    const diffFromMonday = dow === 0 ? 6 : dow - 1;
    startMs = todayStartMs - diffFromMonday * DAY_MS;
    endMs = tomorrowStartMs;
  } else if (preset === "this_month") {
    startMs = vnMidnightUtcMs(y, m, 1);
    endMs = tomorrowStartMs;
  } else if (preset === "custom") {
    const parsedFrom = from ? parseVnYmdToStartUtcMs(from) : null;
    const parsedTo = to ? parseVnYmdToStartUtcMs(to) : null;
    if (parsedFrom !== null && parsedTo !== null) {
      const minStart = Math.min(parsedFrom, parsedTo);
      const maxStart = Math.max(parsedFrom, parsedTo);
      // Clamp custom window to max 366 days to protect PostHog query budgets
      const clampedStart = Math.max(minStart, maxStart - 365 * DAY_MS);
      startMs = clampedStart;
      endMs = maxStart + DAY_MS;
    }
  }

  const durationMs = Math.max(DAY_MS, endMs - startMs);
  const prevEndMs = startMs;
  const prevStartMs = startMs - durationMs;

  return {
    startMs,
    endMs,
    prevStartMs,
    prevEndMs,
    startDate: formatVnYmd(startMs),
    endDate: formatVnYmd(endMs - 1),
    prevStartDate: formatVnYmd(prevStartMs),
    prevEndDate: formatVnYmd(prevEndMs - 1),
    isSingleDay: durationMs <= DAY_MS,
  };
}

export function resolvePostHogAppHost(): string {
  const explicit = process.env.POSTHOG_APP_HOST?.trim();
  if (explicit) return explicit.replace(/\/+$/, "");

  const ingestHost =
    process.env.NEXT_PUBLIC_POSTHOG_HOST?.trim() || "https://us.i.posthog.com";
  return ingestHost
    .replace(/\/+$/, "")
    .replace(".i.posthog.com", ".posthog.com");
}

export function getPostHogQueryConfig() {
  const personalApiKey = process.env.POSTHOG_PERSONAL_API_KEY?.trim() || "";
  const projectId = process.env.POSTHOG_PROJECT_ID?.trim() || "";
  const appHost = resolvePostHogAppHost();

  const missingEnvVars: string[] = [];
  if (!personalApiKey) missingEnvVars.push("POSTHOG_PERSONAL_API_KEY");
  if (!projectId) missingEnvVars.push("POSTHOG_PROJECT_ID");

  return {
    configured: missingEnvVars.length === 0,
    missingEnvVars,
    personalApiKey,
    projectId,
    appHost,
  };
}

interface HogQLResponse {
  results?: unknown[][];
  columns?: string[];
  error?: string;
  detail?: string;
}

async function runHogQL(
  query: string,
  values?: Record<string, unknown>,
): Promise<unknown[][]> {
  const cfg = getPostHogQueryConfig();
  if (!cfg.configured) {
    throw new Error(
      `Missing PostHog Query API configuration: ${cfg.missingEnvVars.join(", ")}`,
    );
  }

  const endpoint = `${cfg.appHost}/api/projects/${encodeURIComponent(cfg.projectId)}/query/`;
  const res = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${cfg.personalApiKey}`,
    },
    body: JSON.stringify({
      query: {
        kind: "HogQLQuery",
        query,
        ...(values && Object.keys(values).length > 0 ? { values } : {}),
      },
      refresh: "force_blocking",
    }),
    cache: "no-store",
  });

  const payload = (await res.json().catch(() => ({}))) as HogQLResponse;
  if (!res.ok) {
    const reason =
      payload.detail ||
      payload.error ||
      `PostHog API returned HTTP ${res.status}`;
    throw new Error(reason);
  }

  return Array.isArray(payload.results) ? payload.results : [];
}

function toNum(v: unknown): number {
  const n = Number(v ?? 0);
  return Number.isFinite(n) ? n : 0;
}

function toStr(v: unknown, fallback = ""): string {
  if (v === null || v === undefined) return fallback;
  return String(v);
}

function calcRate(numerator: number, denominator: number): number {
  if (denominator <= 0 || numerator <= 0) return 0;
  return Math.round((numerator / denominator) * 1000) / 10;
}

function calcGrowthPct(current: number, previous: number): number | null {
  if (previous <= 0) {
    return current > 0 ? 100 : null;
  }
  return Math.round(((current - previous) / previous) * 1000) / 10;
}

function emptyOverview(): AnalyticsOverview {
  return {
    totalWebPageviews: 0,
    uniqueWebVisitors: 0,
    totalShopViews: 0,
    uniqueShopVisitors: 0,
    effectiveVisits: 0,
    effectiveUniqueVisitors: 0,
    totalSessions: 0,
    totalLinkCopies: 0,
    uniqueLinkCopiers: 0,
    totalLinkClicks: 0,
    uniqueLinkClickers: 0,
    uniqueAnyLinkActors: 0,
    copyLinkVisitorRate: 0,
    clickLinkVisitorRate: 0,
    anyLinkActionRate: 0,
    copiesPerVisitRate: 0,
    totalShares: 0,
    totalQrOpens: 0,
    totalQrDownloads: 0,
    totalDomainCopies: 0,
    totalContactSubmits: 0,
    totalCopyFailures: 0,
    avgTimeSpentSec: 0,
    avgScrollDepthPct: 0,
  };
}

function parseOverviewRow(row: unknown[]): AnalyticsOverview {
  const totalWebPageviews = toNum(row[0]);
  const uniqueWebVisitors = toNum(row[1]);
  const totalShopViews = toNum(row[2]);
  const uniqueShopVisitors = toNum(row[3]);
  const rawSessions = toNum(row[4]);
  const totalLinkCopies = toNum(row[5]);
  const uniqueLinkCopiers = toNum(row[6]);
  const totalLinkClicks = toNum(row[7]);
  const uniqueLinkClickers = toNum(row[8]);
  const uniqueAnyLinkActors = toNum(row[9]);

  const effectiveVisits =
    totalShopViews > 0 ? totalShopViews : totalWebPageviews;
  const effectiveUniqueVisitors =
    uniqueShopVisitors > 0 ? uniqueShopVisitors : uniqueWebVisitors;
  const totalSessions =
    rawSessions > 0 ? rawSessions : effectiveUniqueVisitors;

  return {
    totalWebPageviews,
    uniqueWebVisitors,
    totalShopViews,
    uniqueShopVisitors,
    effectiveVisits,
    effectiveUniqueVisitors,
    totalSessions,
    totalLinkCopies,
    uniqueLinkCopiers,
    totalLinkClicks,
    uniqueLinkClickers,
    uniqueAnyLinkActors,
    copyLinkVisitorRate: calcRate(uniqueLinkCopiers, effectiveUniqueVisitors),
    clickLinkVisitorRate: calcRate(uniqueLinkClickers, effectiveUniqueVisitors),
    anyLinkActionRate: calcRate(uniqueAnyLinkActors, effectiveUniqueVisitors),
    copiesPerVisitRate: calcRate(totalLinkCopies, effectiveVisits),
    totalShares: toNum(row[10]),
    totalQrOpens: toNum(row[11]),
    totalQrDownloads: toNum(row[12]),
    totalDomainCopies: toNum(row[13]),
    totalContactSubmits: toNum(row[14]),
    totalCopyFailures: toNum(row[15]),
    avgTimeSpentSec: toNum(row[16]),
    avgScrollDepthPct: toNum(row[17]),
  };
}

const SHOP_DOMAIN_EXPR = `lower(coalesce(nullIf(toString(properties.shop_domain), ''), nullIf(toString(properties.shop_tab), ''), nullIf(toString(properties.shop_id), ''), ''))`;
const SHOP_NAME_EXPR = `coalesce(nullIf(toString(properties.shop_name), ''), nullIf(toString(properties.shop_domain), ''), nullIf(toString(properties.shop_tab), ''), 'Unknown Shop')`;
const SHOP_TAB_EXPR = `coalesce(nullIf(toString(properties.shop_tab), ''), nullIf(toString(properties.shop_domain), ''), '')`;

const LINK_TITLE_EXPR = `coalesce(nullIf(toString(properties.link_title), ''), nullIf(toString(properties.channel_title), ''), 'Untitled Link')`;
const LINK_DOMAIN_EXPR = `coalesce(nullIf(toString(properties.link_domain), ''), nullIf(toString(properties.channel_domain), ''), '')`;
const LINK_URL_EXPR = `coalesce(nullIf(toString(properties.link_url), ''), nullIf(toString(properties.destination_url), ''), '')`;
const LINK_CATEGORY_EXPR = `coalesce(nullIf(toString(properties.category), ''), 'website')`;
const LINK_POS_EXPR = `coalesce(toInt64OrNull(toString(properties.link_position)), toInt64OrNull(toString(properties.position)), 0)`;

const ADMIN_EXCLUDE_CLAUSE = `NOT startsWith(coalesce(toString(properties.$pathname), ''), '/analytics')`;
const DEV_EXCLUDE_CLAUSE = `lower(coalesce(toString(properties.$host), '')) NOT LIKE 'localhost%' AND lower(coalesce(toString(properties.$host), '')) NOT LIKE '127.0.0.1%' AND coalesce(toString(properties.app_environment), 'production') != 'development'`;

export async function fetchAnalyticsDashboard({
  preset,
  granularity,
  from,
  to,
  selectedShop,
  excludeDev,
}: {
  preset: AnalyticsDatePreset;
  granularity: AnalyticsGranularity;
  from?: string | null;
  to?: string | null;
  selectedShop: string | null;
  excludeDev: boolean;
}): Promise<AnalyticsDashboardResponse> {
  const cfg = getPostHogQueryConfig();
  const posthogAppUrl = cfg.projectId
    ? `${cfg.appHost}/project/${cfg.projectId}`
    : cfg.appHost;

  const win = resolveVnDateWindow({ preset, from, to });
  const rangeDaysCount = Math.max(
    1,
    Math.round((win.endMs - win.startMs) / DAY_MS),
  );
  // Clamp granularity so a 1-day range always renders hourly, and short ranges never collapse into 1 point
  const bucketUnit: "hour" | "day" | "week" | "month" = win.isSingleDay
    ? "hour"
    : granularity === "month" && rangeDaysCount < 32
      ? "day"
      : granularity === "week" && rangeDaysCount < 8
        ? "day"
        : granularity;

  if (!cfg.configured) {
    return {
      configured: false,
      missingEnvVars: cfg.missingEnvVars,
      posthogAppUrl,
      timezone: "Asia/Ho_Chi_Minh",
      preset,
      granularity,
      bucketUnit,
      dateRange: {
        startDate: win.startDate,
        endDate: win.endDate,
        prevStartDate: win.prevStartDate,
        prevEndDate: win.prevEndDate,
      },
      excludeDev,
      selectedShop,
      availableShops: [],
      generatedAt: new Date().toISOString(),
      overview: emptyOverview(),
      previousOverview: emptyOverview(),
      deltas: {
        uniqueVisitorsPct: null,
        pageviewsPct: null,
        sessionsPct: null,
        linkCopiesPct: null,
        uniqueCopiersPct: null,
        conversionRateDiffPts: null,
        linkClicksPct: null,
      },
      timeseries: [],
      shops: [],
      links: [],
      browsers: [],
      referrers: [],
      devices: [],
      countries: [],
    };
  }

  const normalizedShop = selectedShop?.trim().toLowerCase() || null;
  const shopWhere = normalizedShop ? `AND ${SHOP_DOMAIN_EXPR} = {shop}` : "";
  const envWhere = excludeDev ? `AND ${DEV_EXCLUDE_CLAUSE}` : "";

  const startIso = new Date(win.startMs).toISOString();
  const endIso = new Date(win.endMs).toISOString();
  const prevStartIso = new Date(win.prevStartMs).toISOString();
  const prevEndIso = new Date(win.prevEndMs).toISOString();

  const currentValues: Record<string, unknown> = {
    start: startIso,
    end: endIso,
    ...(normalizedShop ? { shop: normalizedShop } : {}),
  };

  const prevValues: Record<string, unknown> = {
    start: prevStartIso,
    end: prevEndIso,
    ...(normalizedShop ? { shop: normalizedShop } : {}),
  };

  const allShopsValues: Record<string, unknown> = {
    start: startIso,
    end: endIso,
  };

  const localTs = `toTimeZone(timestamp, 'Asia/Ho_Chi_Minh')`;
  const bucketExpr =
    bucketUnit === "hour"
      ? `formatDateTime(toStartOfHour(${localTs}), '%H:00')`
      : bucketUnit === "month"
        ? `formatDateTime(toStartOfMonth(${localTs}), '%Y-%m')`
        : bucketUnit === "week"
          ? `formatDateTime(toStartOfWeek(${localTs}, 1), '%Y-%m-%d')`
          : `formatDateTime(toDate(${localTs}), '%Y-%m-%d')`;

  const buildOverviewSql = () => `
    SELECT
      countIf(event = '$pageview') AS total_web_pageviews,
      uniqExactIf(distinct_id, event = '$pageview') AS unique_web_visitors,
      countIf(event = 'shop_viewed') AS total_shop_views,
      uniqExactIf(distinct_id, event = 'shop_viewed') AS unique_shop_visitors,
      uniqExactIf(nullIf(toString(properties.$session_id), ''), event IN ('shop_viewed', '$pageview')) AS total_sessions,
      countIf(event = 'store_channel_link_copied') AS total_link_copies,
      uniqExactIf(distinct_id, event = 'store_channel_link_copied') AS unique_link_copiers,
      countIf(event = 'store_channel_clicked') AS total_link_clicks,
      uniqExactIf(distinct_id, event = 'store_channel_clicked') AS unique_link_clickers,
      uniqExactIf(distinct_id, event IN ('store_channel_link_copied', 'store_channel_clicked')) AS unique_any_link_actors,
      countIf(event = 'profile_shared') AS total_shares,
      countIf(event = 'qr_code_opened') AS total_qr_opens,
      countIf(event = 'qr_code_downloaded') AS total_qr_downloads,
      countIf(event = 'profile_domain_copied') AS total_domain_copies,
      countIf(event = 'contact_inquiry_submitted') AS total_contact_submits,
      countIf(event = 'store_channel_link_copy_failed') AS total_copy_failures,
      round(avgIf(toFloat64OrNull(toString(properties.time_spent_seconds)), event = 'shop_session_summary'), 1) AS avg_time_spent_sec,
      round(avgIf(toFloat64OrNull(toString(properties.max_scroll_depth_pct)), event = 'shop_session_summary'), 1) AS avg_scroll_depth_pct
    FROM events
    WHERE timestamp >= parseDateTimeBestEffort({start})
      AND timestamp < parseDateTimeBestEffort({end})
      AND ${ADMIN_EXCLUDE_CLAUSE}
      ${envWhere}
      ${shopWhere}
      AND event IN (
        '$pageview',
        'shop_viewed',
        'store_channel_link_copied',
        'store_channel_link_copy_failed',
        'store_channel_clicked',
        'profile_shared',
        'qr_code_opened',
        'qr_code_downloaded',
        'profile_domain_copied',
        'contact_inquiry_submitted',
        'shop_session_summary'
      )
  `;

  const timeseriesSql = `
    SELECT
      ${bucketExpr} AS bucket,
      countIf(event = '$pageview') AS web_views,
      countIf(event = 'shop_viewed') AS shop_views,
      uniqExactIf(distinct_id, event = 'shop_viewed') AS unique_shop_visitors,
      uniqExactIf(distinct_id, event = '$pageview') AS unique_web_visitors,
      uniqExactIf(nullIf(toString(properties.$session_id), ''), event IN ('shop_viewed', '$pageview')) AS sessions,
      countIf(event = 'store_channel_link_copied') AS link_copies,
      uniqExactIf(distinct_id, event = 'store_channel_link_copied') AS unique_copiers,
      countIf(event = 'store_channel_clicked') AS link_clicks
    FROM events
    WHERE timestamp >= parseDateTimeBestEffort({start})
      AND timestamp < parseDateTimeBestEffort({end})
      AND ${ADMIN_EXCLUDE_CLAUSE}
      ${envWhere}
      ${shopWhere}
      AND event IN ('$pageview', 'shop_viewed', 'store_channel_link_copied', 'store_channel_clicked')
    GROUP BY bucket
    ORDER BY bucket ASC
  `;

  const shopsSql = `
    SELECT
      ${SHOP_DOMAIN_EXPR} AS shop_domain,
      any(${SHOP_NAME_EXPR}) AS shop_name,
      any(${SHOP_TAB_EXPR}) AS shop_tab,
      countIf(event = 'shop_viewed') AS shop_views,
      countIf(event = '$pageview') AS web_views,
      uniqExactIf(distinct_id, event = 'shop_viewed') AS unique_shop_visitors,
      uniqExactIf(distinct_id, event = '$pageview') AS unique_web_visitors,
      uniqExactIf(nullIf(toString(properties.$session_id), ''), event IN ('shop_viewed', '$pageview')) AS sessions,
      countIf(event = 'store_channel_link_copied') AS link_copies,
      uniqExactIf(distinct_id, event = 'store_channel_link_copied') AS unique_copiers,
      countIf(event = 'store_channel_clicked') AS link_clicks,
      uniqExactIf(distinct_id, event = 'store_channel_clicked') AS unique_clickers,
      countIf(event = 'profile_shared') AS shares,
      countIf(event = 'qr_code_opened') AS qr_opens
    FROM events
    WHERE timestamp >= parseDateTimeBestEffort({start})
      AND timestamp < parseDateTimeBestEffort({end})
      AND ${ADMIN_EXCLUDE_CLAUSE}
      ${envWhere}
      AND event IN ('shop_viewed', '$pageview', 'store_channel_link_copied', 'store_channel_clicked', 'profile_shared', 'qr_code_opened')
      AND ${SHOP_DOMAIN_EXPR} != ''
    GROUP BY shop_domain
    ORDER BY link_copies DESC, greatest(shop_views, web_views) DESC
    LIMIT 150
  `;

  const linksSql = `
    SELECT
      ${SHOP_DOMAIN_EXPR} AS shop_domain,
      ${LINK_TITLE_EXPR} AS link_title,
      ${LINK_DOMAIN_EXPR} AS link_domain,
      ${LINK_URL_EXPR} AS link_url,
      any(${LINK_CATEGORY_EXPR}) AS category,
      minIf(${LINK_POS_EXPR}, ${LINK_POS_EXPR} > 0) AS position,
      countIf(event = 'store_channel_link_copied') AS copy_count,
      uniqExactIf(distinct_id, event = 'store_channel_link_copied') AS unique_copiers,
      countIf(event = 'store_channel_clicked') AS click_count,
      uniqExactIf(distinct_id, event = 'store_channel_clicked') AS unique_clickers
    FROM events
    WHERE timestamp >= parseDateTimeBestEffort({start})
      AND timestamp < parseDateTimeBestEffort({end})
      AND ${ADMIN_EXCLUDE_CLAUSE}
      ${envWhere}
      ${shopWhere}
      AND event IN ('store_channel_link_copied', 'store_channel_clicked')
    GROUP BY shop_domain, link_title, link_domain, link_url
    ORDER BY copy_count DESC, click_count DESC
    LIMIT 200
  `;

  const browsersSql = `
    SELECT
      coalesce(nullIf(toString(properties.in_app_browser), ''), 'none') AS in_app_browser,
      countIf(event = 'shop_viewed') AS visits,
      uniqExactIf(distinct_id, event = 'shop_viewed') AS unique_visitors,
      countIf(event = 'store_channel_link_copied') AS link_copies,
      uniqExactIf(distinct_id, event = 'store_channel_link_copied') AS unique_copiers,
      countIf(event = 'store_channel_clicked') AS link_clicks
    FROM events
    WHERE timestamp >= parseDateTimeBestEffort({start})
      AND timestamp < parseDateTimeBestEffort({end})
      AND ${ADMIN_EXCLUDE_CLAUSE}
      ${envWhere}
      ${shopWhere}
      AND event IN ('shop_viewed', 'store_channel_link_copied', 'store_channel_clicked')
    GROUP BY in_app_browser
    ORDER BY visits DESC, link_copies DESC
    LIMIT 20
  `;

  const referrersSql = `
    SELECT
      if(
        lower(
          coalesce(
            nullIf(toString(properties.utm_source), ''),
            nullIf(toString(properties.referrer_domain), ''),
            nullIf(toString(properties.$referring_domain), ''),
            'direct'
          )
        ) IN ('$direct', 'direct', ''),
        'direct',
        coalesce(
          nullIf(toString(properties.utm_source), ''),
          nullIf(toString(properties.referrer_domain), ''),
          nullIf(toString(properties.$referring_domain), ''),
          'direct'
        )
      ) AS source,
      countIf(event = 'shop_viewed') AS shop_views,
      countIf(event = '$pageview') AS web_views,
      uniqExactIf(distinct_id, event = 'shop_viewed') AS unique_shop_visitors,
      uniqExactIf(distinct_id, event = '$pageview') AS unique_web_visitors,
      countIf(event = 'store_channel_link_copied') AS link_copies,
      uniqExactIf(distinct_id, event = 'store_channel_link_copied') AS unique_copiers
    FROM events
    WHERE timestamp >= parseDateTimeBestEffort({start})
      AND timestamp < parseDateTimeBestEffort({end})
      AND ${ADMIN_EXCLUDE_CLAUSE}
      ${envWhere}
      ${shopWhere}
      AND event IN ('shop_viewed', '$pageview', 'store_channel_link_copied')
    GROUP BY source
    ORDER BY greatest(shop_views, web_views) DESC
    LIMIT 15
  `;

  const devicesSql = `
    SELECT
      coalesce(
        nullIf(toString(properties.$device_type), ''),
        nullIf(toString(properties.device_category), ''),
        'Unknown'
      ) AS device_type,
      countIf(event = 'shop_viewed') AS shop_views,
      countIf(event = '$pageview') AS web_views,
      uniqExactIf(distinct_id, event = 'shop_viewed') AS unique_shop_visitors,
      uniqExactIf(distinct_id, event = '$pageview') AS unique_web_visitors,
      countIf(event = 'store_channel_link_copied') AS link_copies,
      uniqExactIf(distinct_id, event = 'store_channel_link_copied') AS unique_copiers
    FROM events
    WHERE timestamp >= parseDateTimeBestEffort({start})
      AND timestamp < parseDateTimeBestEffort({end})
      AND ${ADMIN_EXCLUDE_CLAUSE}
      ${envWhere}
      ${shopWhere}
      AND event IN ('shop_viewed', '$pageview', 'store_channel_link_copied')
    GROUP BY device_type
    ORDER BY greatest(shop_views, web_views) DESC
    LIMIT 10
  `;

  const countriesSql = `
    SELECT
      coalesce(nullIf(toString(properties.$geoip_country_name), ''), 'Unknown') AS country_name,
      coalesce(nullIf(toString(properties.$geoip_country_code), ''), '--') AS country_code,
      countIf(event = 'shop_viewed') AS shop_views,
      countIf(event = '$pageview') AS web_views,
      uniqExactIf(distinct_id, event = 'shop_viewed') AS unique_shop_visitors,
      uniqExactIf(distinct_id, event = '$pageview') AS unique_web_visitors,
      countIf(event = 'store_channel_link_copied') AS link_copies,
      uniqExactIf(distinct_id, event = 'store_channel_link_copied') AS unique_copiers
    FROM events
    WHERE timestamp >= parseDateTimeBestEffort({start})
      AND timestamp < parseDateTimeBestEffort({end})
      AND ${ADMIN_EXCLUDE_CLAUSE}
      ${envWhere}
      ${shopWhere}
      AND event IN ('shop_viewed', '$pageview', 'store_channel_link_copied')
    GROUP BY country_name, country_code
    ORDER BY greatest(shop_views, web_views) DESC
    LIMIT 12
  `;

  const [
    overviewRows,
    prevOverviewRows,
    timeseriesRows,
    shopRows,
    linkRows,
    browserRows,
    referrerRows,
    deviceRows,
    countryRows,
  ] = await Promise.all([
    runHogQL(buildOverviewSql(), currentValues),
    runHogQL(buildOverviewSql(), prevValues),
    runHogQL(timeseriesSql, currentValues),
    runHogQL(shopsSql, allShopsValues),
    runHogQL(linksSql, currentValues),
    runHogQL(browsersSql, currentValues),
    runHogQL(referrersSql, currentValues),
    runHogQL(devicesSql, currentValues),
    runHogQL(countriesSql, currentValues),
  ]);

  const overview = parseOverviewRow(overviewRows[0] || []);
  const previousOverview = parseOverviewRow(prevOverviewRows[0] || []);

  const deltas: AnalyticsGrowthDeltas = {
    uniqueVisitorsPct: calcGrowthPct(
      overview.effectiveUniqueVisitors,
      previousOverview.effectiveUniqueVisitors,
    ),
    pageviewsPct: calcGrowthPct(
      overview.effectiveVisits,
      previousOverview.effectiveVisits,
    ),
    sessionsPct: calcGrowthPct(
      overview.totalSessions,
      previousOverview.totalSessions,
    ),
    linkCopiesPct: calcGrowthPct(
      overview.totalLinkCopies,
      previousOverview.totalLinkCopies,
    ),
    uniqueCopiersPct: calcGrowthPct(
      overview.uniqueLinkCopiers,
      previousOverview.uniqueLinkCopiers,
    ),
    conversionRateDiffPts:
      previousOverview.effectiveUniqueVisitors > 0 ||
      overview.effectiveUniqueVisitors > 0
        ? Math.round(
            (overview.copyLinkVisitorRate -
              previousOverview.copyLinkVisitorRate) *
              10,
          ) / 10
        : null,
    linkClicksPct: calcGrowthPct(
      overview.totalLinkClicks,
      previousOverview.totalLinkClicks,
    ),
  };

  const timeseries: TimeSeriesPoint[] = timeseriesRows.map((row) => {
    const webViews = toNum(row[1]);
    const shopViews = toNum(row[2]);
    const uniqueShop = toNum(row[3]);
    const uniqueWeb = toNum(row[4]);
    const sessions = toNum(row[5]);
    const linkCopies = toNum(row[6]);
    const uniqueCopiers = toNum(row[7]);
    const linkClicks = toNum(row[8]);
    const visits = shopViews > 0 ? shopViews : webViews;
    const uniqueVisitors = uniqueShop > 0 ? uniqueShop : uniqueWeb;

    return {
      bucket: toStr(row[0]),
      webViews,
      shopViews,
      visits,
      uniqueVisitors,
      sessions: sessions > 0 ? sessions : uniqueVisitors,
      linkCopies,
      uniqueCopiers,
      linkClicks,
      copyRatePct: calcRate(uniqueCopiers, uniqueVisitors),
    };
  });

  const shops: ShopStatRow[] = shopRows.map((row) => {
    const shopViews = toNum(row[3]);
    const webViews = toNum(row[4]);
    const uniqueShop = toNum(row[5]);
    const uniqueWeb = toNum(row[6]);
    const sessions = toNum(row[7]);
    const visits = shopViews > 0 ? shopViews : webViews;
    const uniqueVisitors = uniqueShop > 0 ? uniqueShop : uniqueWeb;
    const linkCopies = toNum(row[8]);
    const uniqueCopiers = toNum(row[9]);
    const linkClicks = toNum(row[10]);
    const uniqueClickers = toNum(row[11]);

    return {
      shopDomain: toStr(row[0]),
      shopName: toStr(row[1], toStr(row[0])),
      shopTab: toStr(row[2]),
      visits,
      uniqueVisitors,
      sessions: sessions > 0 ? sessions : uniqueVisitors,
      linkCopies,
      uniqueCopiers,
      linkClicks,
      uniqueClickers,
      copyRatePct: calcRate(uniqueCopiers, uniqueVisitors),
      shares: toNum(row[12]),
      qrOpens: toNum(row[13]),
    };
  });

  const shopVisitorsMap = new Map<string, number>();
  for (const s of shops) {
    shopVisitorsMap.set(s.shopDomain, s.uniqueVisitors);
  }

  const links: LinkStatRow[] = linkRows.map((row) => {
    const shopDomain = toStr(row[0], "default");
    const copyCount = toNum(row[6]);
    const uniqueCopiers = toNum(row[7]);
    const clickCount = toNum(row[8]);
    const uniqueClickers = toNum(row[9]);
    const denom =
      shopVisitorsMap.get(shopDomain) || overview.effectiveUniqueVisitors || 0;

    return {
      shopDomain,
      linkTitle: toStr(row[1], "Untitled Link"),
      linkDomain: toStr(row[2]),
      linkUrl: toStr(row[3]),
      category: toStr(row[4], "website"),
      position: toNum(row[5]),
      copyCount,
      uniqueCopiers,
      clickCount,
      uniqueClickers,
      totalActions: copyCount + clickCount,
      copyRateOfShopVisitorsPct: calcRate(uniqueCopiers, denom),
    };
  });

  const browsers: BrowserStatRow[] = browserRows.map((row) => {
    const visits = toNum(row[1]);
    const uniqueVisitors = toNum(row[2]);
    const linkCopies = toNum(row[3]);
    const uniqueCopiers = toNum(row[4]);
    const linkClicks = toNum(row[5]);

    return {
      inAppBrowser: toStr(row[0], "none"),
      visits,
      uniqueVisitors,
      linkCopies,
      uniqueCopiers,
      linkClicks,
      copyRatePct: calcRate(uniqueCopiers, uniqueVisitors),
    };
  });

  const referrers: ReferrerStatRow[] = referrerRows.map((row) => {
    const shopViews = toNum(row[1]);
    const webViews = toNum(row[2]);
    const uniqueShop = toNum(row[3]);
    const uniqueWeb = toNum(row[4]);
    const linkCopies = toNum(row[5]);
    const uniqueCopiers = toNum(row[6]);
    const visits = shopViews > 0 ? shopViews : webViews;
    const uniqueVisitors = uniqueShop > 0 ? uniqueShop : uniqueWeb;

    return {
      source: toStr(row[0], "direct"),
      visits,
      uniqueVisitors,
      linkCopies,
      copyRatePct: calcRate(uniqueCopiers, uniqueVisitors),
    };
  });

  const devices: DeviceStatRow[] = deviceRows.map((row) => {
    const raw = toStr(row[0], "Unknown").toLowerCase();
    const label =
      raw === "mobile"
        ? "Mobile"
        : raw === "desktop"
          ? "Desktop"
          : raw === "tablet"
            ? "Tablet"
            : toStr(row[0], "Unknown");
    const shopViews = toNum(row[1]);
    const webViews = toNum(row[2]);
    const uniqueShop = toNum(row[3]);
    const uniqueWeb = toNum(row[4]);
    const linkCopies = toNum(row[5]);
    const uniqueCopiers = toNum(row[6]);
    const visits = shopViews > 0 ? shopViews : webViews;
    const uniqueVisitors = uniqueShop > 0 ? uniqueShop : uniqueWeb;

    return {
      deviceType: label,
      visits,
      uniqueVisitors,
      linkCopies,
      copyRatePct: calcRate(uniqueCopiers, uniqueVisitors),
    };
  });

  const countries: CountryStatRow[] = countryRows.map((row) => {
    const shopViews = toNum(row[2]);
    const webViews = toNum(row[3]);
    const uniqueShop = toNum(row[4]);
    const uniqueWeb = toNum(row[5]);
    const linkCopies = toNum(row[6]);
    const uniqueCopiers = toNum(row[7]);
    const visits = shopViews > 0 ? shopViews : webViews;
    const uniqueVisitors = uniqueShop > 0 ? uniqueShop : uniqueWeb;

    return {
      countryName: toStr(row[0], "Unknown"),
      countryCode: toStr(row[1], "--"),
      visits,
      uniqueVisitors,
      linkCopies,
      copyRatePct: calcRate(uniqueCopiers, uniqueVisitors),
    };
  });

  return {
    configured: true,
    posthogAppUrl,
    timezone: "Asia/Ho_Chi_Minh",
    preset,
    granularity,
    bucketUnit,
    dateRange: {
      startDate: win.startDate,
      endDate: win.endDate,
      prevStartDate: win.prevStartDate,
      prevEndDate: win.prevEndDate,
    },
    excludeDev,
    selectedShop: normalizedShop,
    availableShops: shops.map((s) => ({
      shopDomain: s.shopDomain,
      shopName: s.shopName,
    })),
    generatedAt: new Date().toISOString(),
    overview,
    previousOverview,
    deltas,
    timeseries,
    shops,
    links,
    browsers,
    referrers,
    devices,
    countries,
  };
}
