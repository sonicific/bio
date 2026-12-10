export type AnalyticsGranularity = "day" | "week" | "month";
export type AnalyticsRangeDays = 7 | 30 | 90 | 365;

export interface AnalyticsOverview {
  totalWebPageviews: number;
  uniqueWebVisitors: number;
  totalShopViews: number;
  uniqueShopVisitors: number;
  effectiveVisits: number;
  effectiveUniqueVisitors: number;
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

export interface TimeSeriesPoint {
  bucket: string;
  webViews: number;
  shopViews: number;
  visits: number;
  uniqueVisitors: number;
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

export interface AnalyticsDashboardResponse {
  configured: boolean;
  missingEnvVars?: string[];
  posthogAppUrl: string;
  granularity: AnalyticsGranularity;
  rangeDays: AnalyticsRangeDays;
  selectedShop: string | null;
  availableShops: Array<{ shopDomain: string; shopName: string }>;
  generatedAt: string;
  overview: AnalyticsOverview;
  timeseries: TimeSeriesPoint[];
  shops: ShopStatRow[];
  links: LinkStatRow[];
  browsers: BrowserStatRow[];
  referrers: ReferrerStatRow[];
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

const SHOP_DOMAIN_EXPR = `lower(coalesce(nullIf(toString(properties.shop_domain), ''), nullIf(toString(properties.shop_tab), ''), nullIf(toString(properties.shop_id), ''), ''))`;
const SHOP_NAME_EXPR = `coalesce(nullIf(toString(properties.shop_name), ''), nullIf(toString(properties.shop_domain), ''), nullIf(toString(properties.shop_tab), ''), 'Unknown Shop')`;
const SHOP_TAB_EXPR = `coalesce(nullIf(toString(properties.shop_tab), ''), nullIf(toString(properties.shop_domain), ''), '')`;

const LINK_TITLE_EXPR = `coalesce(nullIf(toString(properties.link_title), ''), nullIf(toString(properties.channel_title), ''), 'Untitled Link')`;
const LINK_DOMAIN_EXPR = `coalesce(nullIf(toString(properties.link_domain), ''), nullIf(toString(properties.channel_domain), ''), '')`;
const LINK_URL_EXPR = `coalesce(nullIf(toString(properties.link_url), ''), nullIf(toString(properties.destination_url), ''), '')`;
const LINK_POS_EXPR = `coalesce(toInt64OrNull(toString(properties.link_position)), toInt64OrNull(toString(properties.position)), 0)`;

export async function fetchAnalyticsDashboard({
  granularity,
  rangeDays,
  selectedShop,
}: {
  granularity: AnalyticsGranularity;
  rangeDays: AnalyticsRangeDays;
  selectedShop: string | null;
}): Promise<AnalyticsDashboardResponse> {
  const cfg = getPostHogQueryConfig();
  const posthogAppUrl = cfg.projectId
    ? `${cfg.appHost}/project/${cfg.projectId}`
    : cfg.appHost;

  const emptyOverview: AnalyticsOverview = {
    totalWebPageviews: 0,
    uniqueWebVisitors: 0,
    totalShopViews: 0,
    uniqueShopVisitors: 0,
    effectiveVisits: 0,
    effectiveUniqueVisitors: 0,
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

  if (!cfg.configured) {
    return {
      configured: false,
      missingEnvVars: cfg.missingEnvVars,
      posthogAppUrl,
      granularity,
      rangeDays,
      selectedShop,
      availableShops: [],
      generatedAt: new Date().toISOString(),
      overview: emptyOverview,
      timeseries: [],
      shops: [],
      links: [],
      browsers: [],
      referrers: [],
    };
  }

  const normalizedShop = selectedShop?.trim().toLowerCase() || null;
  const shopWhere = normalizedShop ? `AND ${SHOP_DOMAIN_EXPR} = {shop}` : "";
  const queryValues = normalizedShop ? { shop: normalizedShop } : undefined;

  const bucketExpr =
    granularity === "month"
      ? "formatDateTime(toStartOfMonth(timestamp), '%Y-%m')"
      : granularity === "week"
        ? "toString(toStartOfWeek(timestamp, 1))"
        : "toString(toDate(timestamp))";

  const overviewSql = `
    SELECT
      countIf(event = '$pageview') AS total_web_pageviews,
      uniqExactIf(distinct_id, event = '$pageview') AS unique_web_visitors,
      countIf(event = 'shop_viewed') AS total_shop_views,
      uniqExactIf(distinct_id, event = 'shop_viewed') AS unique_shop_visitors,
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
    WHERE timestamp >= now() - INTERVAL ${rangeDays} DAY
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
      ${shopWhere}
  `;

  const timeseriesSql = `
    SELECT
      ${bucketExpr} AS bucket,
      countIf(event = '$pageview') AS web_views,
      countIf(event = 'shop_viewed') AS shop_views,
      uniqExactIf(distinct_id, event = 'shop_viewed') AS unique_shop_visitors,
      uniqExactIf(distinct_id, event = '$pageview') AS unique_web_visitors,
      countIf(event = 'store_channel_link_copied') AS link_copies,
      uniqExactIf(distinct_id, event = 'store_channel_link_copied') AS unique_copiers,
      countIf(event = 'store_channel_clicked') AS link_clicks
    FROM events
    WHERE timestamp >= now() - INTERVAL ${rangeDays} DAY
      AND event IN ('$pageview', 'shop_viewed', 'store_channel_link_copied', 'store_channel_clicked')
      ${shopWhere}
    GROUP BY bucket
    ORDER BY bucket ASC
  `;

  // Always fetch all shops so the shop switcher dropdown stays populated
  const shopsSql = `
    SELECT
      ${SHOP_DOMAIN_EXPR} AS shop_domain,
      any(${SHOP_NAME_EXPR}) AS shop_name,
      any(${SHOP_TAB_EXPR}) AS shop_tab,
      countIf(event = 'shop_viewed') AS shop_views,
      countIf(event = '$pageview') AS web_views,
      uniqExactIf(distinct_id, event = 'shop_viewed') AS unique_shop_visitors,
      uniqExactIf(distinct_id, event = '$pageview') AS unique_web_visitors,
      countIf(event = 'store_channel_link_copied') AS link_copies,
      uniqExactIf(distinct_id, event = 'store_channel_link_copied') AS unique_copiers,
      countIf(event = 'store_channel_clicked') AS link_clicks,
      uniqExactIf(distinct_id, event = 'store_channel_clicked') AS unique_clickers,
      countIf(event = 'profile_shared') AS shares,
      countIf(event = 'qr_code_opened') AS qr_opens
    FROM events
    WHERE timestamp >= now() - INTERVAL ${rangeDays} DAY
      AND event IN ('shop_viewed', '$pageview', 'store_channel_link_copied', 'store_channel_clicked', 'profile_shared', 'qr_code_opened')
      AND ${SHOP_DOMAIN_EXPR} != ''
    GROUP BY shop_domain
    ORDER BY greatest(shop_views, web_views) DESC, link_copies DESC
    LIMIT 100
  `;

  const linksSql = `
    SELECT
      ${SHOP_DOMAIN_EXPR} AS shop_domain,
      ${LINK_TITLE_EXPR} AS link_title,
      ${LINK_DOMAIN_EXPR} AS link_domain,
      ${LINK_URL_EXPR} AS link_url,
      minIf(${LINK_POS_EXPR}, ${LINK_POS_EXPR} > 0) AS position,
      countIf(event = 'store_channel_link_copied') AS copy_count,
      uniqExactIf(distinct_id, event = 'store_channel_link_copied') AS unique_copiers,
      countIf(event = 'store_channel_clicked') AS click_count,
      uniqExactIf(distinct_id, event = 'store_channel_clicked') AS unique_clickers
    FROM events
    WHERE timestamp >= now() - INTERVAL ${rangeDays} DAY
      AND event IN ('store_channel_link_copied', 'store_channel_clicked')
      ${shopWhere}
    GROUP BY shop_domain, link_title, link_domain, link_url
    ORDER BY copy_count DESC, click_count DESC
    LIMIT 100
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
    WHERE timestamp >= now() - INTERVAL ${rangeDays} DAY
      AND event IN ('shop_viewed', 'store_channel_link_copied', 'store_channel_clicked')
      ${shopWhere}
    GROUP BY in_app_browser
    ORDER BY visits DESC, link_copies DESC
    LIMIT 20
  `;

  const referrersSql = `
    SELECT
      coalesce(
        nullIf(toString(properties.utm_source), ''),
        nullIf(toString(properties.referrer_domain), ''),
        nullIf(toString(properties.$referring_domain), ''),
        'direct'
      ) AS source,
      countIf(event = 'shop_viewed') AS shop_views,
      countIf(event = '$pageview') AS web_views,
      uniqExactIf(distinct_id, event = 'shop_viewed') AS unique_shop_visitors,
      uniqExactIf(distinct_id, event = '$pageview') AS unique_web_visitors,
      countIf(event = 'store_channel_link_copied') AS link_copies,
      uniqExactIf(distinct_id, event = 'store_channel_link_copied') AS unique_copiers
    FROM events
    WHERE timestamp >= now() - INTERVAL ${rangeDays} DAY
      AND event IN ('shop_viewed', '$pageview', 'store_channel_link_copied')
      ${shopWhere}
    GROUP BY source
    ORDER BY greatest(shop_views, web_views) DESC
    LIMIT 15
  `;

  const [
    overviewRows,
    timeseriesRows,
    shopRows,
    linkRows,
    browserRows,
    referrerRows,
  ] = await Promise.all([
    runHogQL(overviewSql, queryValues),
    runHogQL(timeseriesSql, queryValues),
    runHogQL(shopsSql),
    runHogQL(linksSql, queryValues),
    runHogQL(browsersSql, queryValues),
    runHogQL(referrersSql, queryValues),
  ]);

  const ov = overviewRows[0] || [];
  const totalWebPageviews = toNum(ov[0]);
  const uniqueWebVisitors = toNum(ov[1]);
  const totalShopViews = toNum(ov[2]);
  const uniqueShopVisitors = toNum(ov[3]);
  const totalLinkCopies = toNum(ov[4]);
  const uniqueLinkCopiers = toNum(ov[5]);
  const totalLinkClicks = toNum(ov[6]);
  const uniqueLinkClickers = toNum(ov[7]);
  const uniqueAnyLinkActors = toNum(ov[8]);

  const effectiveVisits = totalShopViews > 0 ? totalShopViews : totalWebPageviews;
  const effectiveUniqueVisitors =
    uniqueShopVisitors > 0 ? uniqueShopVisitors : uniqueWebVisitors;

  const overview: AnalyticsOverview = {
    totalWebPageviews,
    uniqueWebVisitors,
    totalShopViews,
    uniqueShopVisitors,
    effectiveVisits,
    effectiveUniqueVisitors,
    totalLinkCopies,
    uniqueLinkCopiers,
    totalLinkClicks,
    uniqueLinkClickers,
    uniqueAnyLinkActors,
    copyLinkVisitorRate: calcRate(uniqueLinkCopiers, effectiveUniqueVisitors),
    clickLinkVisitorRate: calcRate(uniqueLinkClickers, effectiveUniqueVisitors),
    anyLinkActionRate: calcRate(uniqueAnyLinkActors, effectiveUniqueVisitors),
    copiesPerVisitRate: calcRate(totalLinkCopies, effectiveVisits),
    totalShares: toNum(ov[9]),
    totalQrOpens: toNum(ov[10]),
    totalQrDownloads: toNum(ov[11]),
    totalDomainCopies: toNum(ov[12]),
    totalContactSubmits: toNum(ov[13]),
    totalCopyFailures: toNum(ov[14]),
    avgTimeSpentSec: toNum(ov[15]),
    avgScrollDepthPct: toNum(ov[16]),
  };

  const timeseries: TimeSeriesPoint[] = timeseriesRows.map((row) => {
    const webViews = toNum(row[1]);
    const shopViews = toNum(row[2]);
    const uniqueShop = toNum(row[3]);
    const uniqueWeb = toNum(row[4]);
    const linkCopies = toNum(row[5]);
    const uniqueCopiers = toNum(row[6]);
    const linkClicks = toNum(row[7]);
    const visits = shopViews > 0 ? shopViews : webViews;
    const uniqueVisitors = uniqueShop > 0 ? uniqueShop : uniqueWeb;

    return {
      bucket: toStr(row[0]),
      webViews,
      shopViews,
      visits,
      uniqueVisitors,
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
    const visits = shopViews > 0 ? shopViews : webViews;
    const uniqueVisitors = uniqueShop > 0 ? uniqueShop : uniqueWeb;
    const linkCopies = toNum(row[7]);
    const uniqueCopiers = toNum(row[8]);
    const linkClicks = toNum(row[9]);
    const uniqueClickers = toNum(row[10]);

    return {
      shopDomain: toStr(row[0]),
      shopName: toStr(row[1], toStr(row[0])),
      shopTab: toStr(row[2]),
      visits,
      uniqueVisitors,
      linkCopies,
      uniqueCopiers,
      linkClicks,
      uniqueClickers,
      copyRatePct: calcRate(uniqueCopiers, uniqueVisitors),
      shares: toNum(row[11]),
      qrOpens: toNum(row[12]),
    };
  });

  const shopVisitorsMap = new Map<string, number>();
  for (const s of shops) {
    shopVisitorsMap.set(s.shopDomain, s.uniqueVisitors);
  }

  const links: LinkStatRow[] = linkRows.map((row) => {
    const shopDomain = toStr(row[0], "default");
    const copyCount = toNum(row[5]);
    const uniqueCopiers = toNum(row[6]);
    const clickCount = toNum(row[7]);
    const uniqueClickers = toNum(row[8]);
    const denom =
      shopVisitorsMap.get(shopDomain) || effectiveUniqueVisitors || 0;

    return {
      shopDomain,
      linkTitle: toStr(row[1], "Untitled Link"),
      linkDomain: toStr(row[2]),
      linkUrl: toStr(row[3]),
      position: toNum(row[4]),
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

  return {
    configured: true,
    posthogAppUrl,
    granularity,
    rangeDays,
    selectedShop: normalizedShop,
    availableShops: shops.map((s) => ({
      shopDomain: s.shopDomain,
      shopName: s.shopName,
    })),
    generatedAt: new Date().toISOString(),
    overview,
    timeseries,
    shops,
    links,
    browsers,
    referrers,
  };
}
