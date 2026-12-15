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
  totalEngagedEvents: number;
  uniqueEngagedVisitors: number;
  engagedVisitorRate: number;
  engagedDwellCount: number;
  engagedScrollCount: number;
  bounceRatePct: number;
  avgSessionDurationSec: number;
  medianSessionDurationSec: number;
  avgPagesPerSession: number;
  multiPageSessions: number;
  totalLinkCopies: number;
  uniqueLinkCopiers: number;
  totalLinkClicks: number;
  uniqueLinkClickers: number;
  uniqueAnyLinkActors: number;
  totalLinkImpressions: number;
  uniqueImpressionViewers: number;
  viewToCopyRatePct: number | null;
  viewToClickRatePct: number | null;
  copyLinkVisitorRate: number;
  clickLinkVisitorRate: number;
  anyLinkActionRate: number;
  copiesPerVisitRate: number;
  avgTimeToCopySec: number;
  copyClipboardApiCount: number;
  copyExecCommandCount: number;
  totalShares: number;
  totalQrOpens: number;
  totalQrDownloads: number;
  totalDomainCopies: number;
  totalContactClicks: number;
  totalCopyFailures: number;
  totalExceptions: number;
  totalDeadClicks: number;
  totalRageClicks: number;
  themeLightVisitors: number;
  themeDarkVisitors: number;
  themeToggleCount: number;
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
  engagedRateDiffPts: number | null;
  linkClicksPct: number | null;
}

export interface RealtimePulse {
  active5m: number;
  active30m: number;
  active24h: number;
}

export interface TimeSeriesPoint {
  bucket: string;
  webViews: number;
  shopViews: number;
  visits: number;
  uniqueVisitors: number;
  engagedVisitors: number;
  sessions: number;
  linkCopies: number;
  uniqueCopiers: number;
  linkClicks: number;
  copyRatePct: number;
}

export interface ShopEfficiencyBreakdown {
  score: number;
  rawScore: number;
  copyPoints: number;
  clickPoints: number;
  engagedPoints: number;
  confidence: "low" | "medium" | "high";
  grade: "A" | "B" | "C" | "D";
  priorScore: number;
}

export interface ShopStatRow {
  shopDomain: string;
  shopName: string;
  shopTab: string;
  visits: number;
  uniqueVisitors: number;
  uniqueEngaged: number;
  engagedRatePct: number;
  sessions: number;
  linkCopies: number;
  uniqueCopiers: number;
  linkClicks: number;
  uniqueClickers: number;
  uniqueAnyLinkActors: number;
  copyRatePct: number;
  clickRatePct: number;
  anyLinkActionRatePct: number;
  efficiencyScore: number;
  efficiency: ShopEfficiencyBreakdown;
  shares: number;
  qrOpens: number;
  avgTimeSpentSec: number;
}

export interface LinkStatRow {
  shopDomain: string;
  linkTitle: string;
  linkDomain: string;
  linkUrl: string;
  category: string;
  position: number;
  impressions: number;
  uniqueImpressions: number;
  copyCount: number;
  uniqueCopiers: number;
  clickCount: number;
  uniqueClickers: number;
  totalActions: number;
  copyRateOfShopVisitorsPct: number;
  viewToCopyRatePct: number | null;
  viewToClickRatePct: number | null;
  scrollReachPct: number | null;
  avgTimeToCopySec: number;
}

export interface PositionStatRow {
  position: number;
  linkCount: number;
  impressions: number;
  uniqueImpressions: number;
  copyCount: number;
  clickCount: number;
  viewToCopyRatePct: number | null;
  viewToClickRatePct: number | null;
  scrollReachPct: number | null;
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

export interface TechBreakdownRow {
  name: string;
  visits: number;
  uniqueVisitors: number;
  linkCopies: number;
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

export interface CityStatRow {
  countryName: string;
  countryCode: string;
  regionName: string;
  cityName: string;
  visits: number;
  uniqueVisitors: number;
  linkCopies: number;
  copyRatePct: number;
}

export interface ChannelStatRow {
  channel: string;
  sessions: number;
  bounces: number;
  bounceRatePct: number;
  multiPageSessions: number;
  avgDurationSec: number;
  medianDurationSec: number;
  pageviews: number;
}

export interface PagePathStatRow {
  entryPath: string;
  exitPath: string;
  sessions: number;
  bounces: number;
  bounceRatePct: number;
  avgDurationSec: number;
  pageviews: number;
}

export interface WebVitalMetricScore {
  p75: number | null;
  good: number;
  needsImprovement: number;
  poor: number;
}

export interface WebVitalsPathRow {
  path: string;
  samples: number;
  lcpP75: number | null;
  fcpP75: number | null;
  inpP75: number | null;
  clsP75: number | null;
}

export interface WebVitalsSummary {
  samples: number;
  lcp: WebVitalMetricScore;
  fcp: WebVitalMetricScore;
  inp: WebVitalMetricScore;
  cls: WebVitalMetricScore;
  byPath: WebVitalsPathRow[];
}

export interface RetentionCohortRow {
  cohortDay: string;
  size: number;
  days: Array<{ day: number; users: number; pct: number }>;
}

export interface RetentionSummary {
  newVisitors: number;
  returningVisitors: number;
  returningRatePct: number;
  cohorts: RetentionCohortRow[];
}

export interface HourlyTrafficPoint {
  hour: number;
  visits: number;
  uniqueVisitors: number;
  engagedVisitors: number;
  linkCopies: number;
  linkClicks: number;
}

export interface ExceptionStatRow {
  type: string;
  message: string;
  path: string;
  browser: string;
  os: string;
  count: number;
  lastSeen: string;
}

export interface FrictionStatRow {
  event: "$dead_click" | "$rageclick";
  path: string;
  elementText: string;
  count: number;
  lastSeen: string;
}

export interface LiveEventRow {
  timestamp: string;
  event: string;
  shopDomain: string;
  path: string;
  linkTitle: string;
  location: string;
  device: string;
  browser: string;
  inAppBrowser: string;
}

export interface AvailableLinkOption {
  linkKey: string;
  linkTitle: string;
  linkDomain: string;
  linkUrl: string;
  shopDomain: string;
  copyCount: number;
  clickCount: number;
  impressions: number;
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
  selectedLink: string | null;
  availableShops: Array<{ shopDomain: string; shopName: string }>;
  availableLinks: AvailableLinkOption[];
  generatedAt: string;
  cached?: boolean;
  realtime: RealtimePulse;
  overview: AnalyticsOverview;
  previousOverview: AnalyticsOverview;
  deltas: AnalyticsGrowthDeltas;
  timeseries: TimeSeriesPoint[];
  hourlyPattern: HourlyTrafficPoint[];
  shops: ShopStatRow[];
  links: LinkStatRow[];
  positionStats: PositionStatRow[];
  channels: ChannelStatRow[];
  pagePaths: PagePathStatRow[];
  browsers: BrowserStatRow[];
  webBrowsers: TechBreakdownRow[];
  operatingSystems: TechBreakdownRow[];
  referrers: ReferrerStatRow[];
  devices: DeviceStatRow[];
  countries: CountryStatRow[];
  cities: CityStatRow[];
  webVitals: WebVitalsSummary;
  retention: RetentionSummary;
  exceptions: ExceptionStatRow[];
  friction: FrictionStatRow[];
  liveEvents: LiveEventRow[];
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
  attempt = 0,
  forceFresh = false,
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
      refresh: forceFresh ? "force_blocking" : "blocking",
    }),
    cache: "no-store",
    signal: AbortSignal.timeout(15_000),
  });

  if (res.status === 429 && attempt < 1) {
    await new Promise((r) => setTimeout(r, 650));
    return runHogQL(query, values, attempt + 1, forceFresh);
  }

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

async function safeRunHogQL(
  query: string,
  values?: Record<string, unknown>,
  forceFresh = false,
): Promise<unknown[][]> {
  try {
    return await runHogQL(query, values, 0, forceFresh);
  } catch {
    return [];
  }
}

async function runWithConcurrency<T>(
  tasks: Array<() => Promise<T>>,
  limit = 6,
): Promise<T[]> {
  const results = new Array<T>(tasks.length);
  let nextIdx = 0;

  async function worker() {
    while (nextIdx < tasks.length) {
      const idx = nextIdx++;
      results[idx] = await tasks[idx]();
    }
  }

  const workers = Array.from(
    { length: Math.min(limit, tasks.length) },
    () => worker(),
  );
  await Promise.all(workers);
  return results;
}

function toNum(v: unknown): number {
  const n = Number(v ?? 0);
  return Number.isFinite(n) ? n : 0;
}

function toNullableNum(v: unknown): number | null {
  if (v === null || v === undefined || v === "") return null;
  const n = Number(v);
  return Number.isFinite(n) ? n : null;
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

export const SHOP_EFFICIENCY_CONFIG = {
  copyWeight: 55,
  copyTargetPct: 25,
  clickWeight: 20,
  clickTargetPct: 20,
  engagedWeight: 25,
  engagedTargetPct: 100,
  priorVisitors: 10,
  defaultPriorScore: 25,
  minMediumVisitors: 10,
  minHighVisitors: 30,
} as const;

function clamp01(value: number): number {
  if (!Number.isFinite(value) || value <= 0) return 0;
  if (value >= 1) return 1;
  return value;
}

function round1(value: number): number {
  return Math.round(value * 10) / 10;
}

export function computeRawShopEfficiency({
  copyRatePct,
  clickRatePct,
  engagedRatePct,
}: {
  copyRatePct: number;
  clickRatePct: number;
  engagedRatePct: number;
}): {
  rawScore: number;
  copyPoints: number;
  clickPoints: number;
  engagedPoints: number;
} {
  const copyNorm = clamp01(copyRatePct / SHOP_EFFICIENCY_CONFIG.copyTargetPct);
  const clickNorm = clamp01(
    clickRatePct / SHOP_EFFICIENCY_CONFIG.clickTargetPct,
  );
  const engagedNorm = clamp01(
    engagedRatePct / SHOP_EFFICIENCY_CONFIG.engagedTargetPct,
  );

  const copyPoints = round1(copyNorm * SHOP_EFFICIENCY_CONFIG.copyWeight);
  const clickPoints = round1(clickNorm * SHOP_EFFICIENCY_CONFIG.clickWeight);
  const engagedPoints = round1(
    engagedNorm * SHOP_EFFICIENCY_CONFIG.engagedWeight,
  );
  const rawScore = round1(
    Math.min(100, copyPoints + clickPoints + engagedPoints),
  );

  return { rawScore, copyPoints, clickPoints, engagedPoints };
}

export function computeShopEfficiency({
  uniqueVisitors,
  copyRatePct,
  clickRatePct,
  engagedRatePct,
  priorScore = SHOP_EFFICIENCY_CONFIG.defaultPriorScore,
}: {
  uniqueVisitors: number;
  copyRatePct: number;
  clickRatePct: number;
  engagedRatePct: number;
  priorScore?: number;
}): ShopEfficiencyBreakdown {
  const safeVisitors = Math.max(0, Math.floor(uniqueVisitors));
  const safePrior = Math.max(
    0,
    Math.min(
      100,
      Number.isFinite(priorScore)
        ? round1(priorScore)
        : SHOP_EFFICIENCY_CONFIG.defaultPriorScore,
    ),
  );

  if (safeVisitors <= 0) {
    return {
      score: 0,
      rawScore: 0,
      copyPoints: 0,
      clickPoints: 0,
      engagedPoints: 0,
      confidence: "low",
      grade: "D",
      priorScore: safePrior,
    };
  }

  const { rawScore, copyPoints, clickPoints, engagedPoints } =
    computeRawShopEfficiency({
      copyRatePct,
      clickRatePct,
      engagedRatePct,
    });

  // Empirical Bayes shrinkage toward the site-wide prior to prevent small-sample inflation
  const m = SHOP_EFFICIENCY_CONFIG.priorVisitors;
  const adjusted = (safeVisitors * rawScore + m * safePrior) / (safeVisitors + m);
  const score = Math.max(0, Math.min(100, Math.round(adjusted)));

  const confidence: ShopEfficiencyBreakdown["confidence"] =
    safeVisitors >= SHOP_EFFICIENCY_CONFIG.minHighVisitors
      ? "high"
      : safeVisitors >= SHOP_EFFICIENCY_CONFIG.minMediumVisitors
        ? "medium"
        : "low";

  const grade: ShopEfficiencyBreakdown["grade"] =
    score >= 70 ? "A" : score >= 45 ? "B" : score >= 25 ? "C" : "D";

  return {
    score,
    rawScore,
    copyPoints,
    clickPoints,
    engagedPoints,
    confidence,
    grade,
    priorScore: safePrior,
  };
}

function emptyWebVitals(): WebVitalsSummary {
  const emptyMetric = (): WebVitalMetricScore => ({
    p75: null,
    good: 0,
    needsImprovement: 0,
    poor: 0,
  });
  return {
    samples: 0,
    lcp: emptyMetric(),
    fcp: emptyMetric(),
    inp: emptyMetric(),
    cls: emptyMetric(),
    byPath: [],
  };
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
    totalEngagedEvents: 0,
    uniqueEngagedVisitors: 0,
    engagedVisitorRate: 0,
    engagedDwellCount: 0,
    engagedScrollCount: 0,
    bounceRatePct: 0,
    avgSessionDurationSec: 0,
    medianSessionDurationSec: 0,
    avgPagesPerSession: 0,
    multiPageSessions: 0,
    totalLinkCopies: 0,
    uniqueLinkCopiers: 0,
    totalLinkClicks: 0,
    uniqueLinkClickers: 0,
    uniqueAnyLinkActors: 0,
    totalLinkImpressions: 0,
    uniqueImpressionViewers: 0,
    viewToCopyRatePct: null,
    viewToClickRatePct: null,
    copyLinkVisitorRate: 0,
    clickLinkVisitorRate: 0,
    anyLinkActionRate: 0,
    copiesPerVisitRate: 0,
    avgTimeToCopySec: 0,
    copyClipboardApiCount: 0,
    copyExecCommandCount: 0,
    totalShares: 0,
    totalQrOpens: 0,
    totalQrDownloads: 0,
    totalDomainCopies: 0,
    totalContactClicks: 0,
    totalCopyFailures: 0,
    totalExceptions: 0,
    totalDeadClicks: 0,
    totalRageClicks: 0,
    themeLightVisitors: 0,
    themeDarkVisitors: 0,
    themeToggleCount: 0,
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

  const totalEngagedEvents = toNum(row[18]);
  const uniqueEngagedVisitors = toNum(row[19]);
  const engagedDwellCount = toNum(row[20]);
  const engagedScrollCount = toNum(row[21]);
  const avgTimeSpentSec = toNum(row[16]);
  const totalLinkImpressions = toNum(row[31]);
  const uniqueImpressionViewers = toNum(row[32]);

  return {
    totalWebPageviews,
    uniqueWebVisitors,
    totalShopViews,
    uniqueShopVisitors,
    effectiveVisits,
    effectiveUniqueVisitors,
    totalSessions,
    totalEngagedEvents,
    uniqueEngagedVisitors,
    engagedVisitorRate: calcRate(
      uniqueEngagedVisitors,
      effectiveUniqueVisitors,
    ),
    engagedDwellCount,
    engagedScrollCount,
    bounceRatePct: 0,
    avgSessionDurationSec: avgTimeSpentSec,
    medianSessionDurationSec: 0,
    avgPagesPerSession:
      totalSessions > 0
        ? Math.round((effectiveVisits / totalSessions) * 100) / 100
        : 0,
    multiPageSessions: 0,
    totalLinkCopies,
    uniqueLinkCopiers,
    totalLinkClicks,
    uniqueLinkClickers,
    uniqueAnyLinkActors,
    totalLinkImpressions,
    uniqueImpressionViewers,
    viewToCopyRatePct:
      totalLinkImpressions > 0
        ? Math.min(100, calcRate(totalLinkCopies, totalLinkImpressions))
        : null,
    viewToClickRatePct:
      totalLinkImpressions > 0
        ? Math.min(100, calcRate(totalLinkClicks, totalLinkImpressions))
        : null,
    copyLinkVisitorRate: calcRate(uniqueLinkCopiers, effectiveUniqueVisitors),
    clickLinkVisitorRate: calcRate(uniqueLinkClickers, effectiveUniqueVisitors),
    anyLinkActionRate: calcRate(uniqueAnyLinkActors, effectiveUniqueVisitors),
    copiesPerVisitRate: calcRate(totalLinkCopies, effectiveVisits),
    avgTimeToCopySec: Math.round((toNum(row[22]) / 1000) * 10) / 10,
    copyClipboardApiCount: toNum(row[23]),
    copyExecCommandCount: toNum(row[24]),
    totalShares: toNum(row[10]),
    totalQrOpens: toNum(row[11]),
    totalQrDownloads: toNum(row[12]),
    totalDomainCopies: toNum(row[13]),
    totalContactClicks: toNum(row[14]),
    totalCopyFailures: toNum(row[15]),
    totalExceptions: toNum(row[25]),
    totalDeadClicks: toNum(row[26]),
    totalRageClicks: toNum(row[27]),
    themeLightVisitors: toNum(row[28]),
    themeDarkVisitors: toNum(row[29]),
    themeToggleCount: toNum(row[30]),
    avgTimeSpentSec,
    avgScrollDepthPct: toNum(row[17]),
  };
}

function parseExceptionList(
  rawList: unknown,
  fallbackType: string,
  fallbackMsg: string,
): { type: string; message: string } {
  if (typeof rawList === "string" && rawList.trim().startsWith("[")) {
    try {
      const parsed = JSON.parse(rawList) as Array<{
        type?: string;
        value?: string;
      }>;
      if (Array.isArray(parsed) && parsed.length > 0) {
        return {
          type: parsed[0]?.type?.trim() || fallbackType || "Error",
          message:
            parsed[0]?.value?.trim() || fallbackMsg || "Unhandled exception",
        };
      }
    } catch {
      // Ignore malformed JSON
    }
  }
  return {
    type: fallbackType || "Error",
    message: fallbackMsg || "Unhandled exception",
  };
}

const SHOP_DOMAIN_EXPR = `lower(coalesce(nullIf(toString(properties.shop_domain), ''), nullIf(toString(properties.shop_tab), ''), nullIf(toString(properties.shop_id), ''), ''))`;
const SHOP_NAME_EXPR = `coalesce(nullIf(toString(properties.shop_name), ''), nullIf(toString(properties.shop_domain), ''), nullIf(toString(properties.shop_tab), ''), 'Unknown Shop')`;
const SHOP_TAB_EXPR = `coalesce(nullIf(toString(properties.shop_tab), ''), nullIf(toString(properties.shop_domain), ''), '')`;

const LINK_TITLE_EXPR = `coalesce(nullIf(toString(properties.link_title), ''), nullIf(toString(properties.channel_title), ''), 'Untitled Link')`;
const LINK_DOMAIN_EXPR = `coalesce(nullIf(toString(properties.link_domain), ''), nullIf(toString(properties.channel_domain), ''), '')`;
const LINK_URL_EXPR = `coalesce(nullIf(toString(properties.link_url), ''), nullIf(toString(properties.destination_url), ''), '')`;
const LINK_MATCH_EXPR = `lower(coalesce(nullIf(toString(properties.link_url), ''), nullIf(toString(properties.destination_url), ''), nullIf(toString(properties.link_domain), ''), nullIf(toString(properties.channel_domain), ''), nullIf(toString(properties.link_title), ''), nullIf(toString(properties.channel_title), ''), ''))`;
const LINK_SCOPED_EVENTS = `'store_impression', 'store_channel_link_copied', 'store_channel_link_copy_failed', 'store_channel_clicked'`;
const LINK_CATEGORY_EXPR = `coalesce(nullIf(toString(properties.category), ''), 'website')`;
const LINK_POS_EXPR = `coalesce(toInt64OrNull(toString(properties.link_position)), toInt64OrNull(toString(properties.position)), 0)`;

function buildLinkMatchKey(link: {
  linkUrl: string;
  linkDomain: string;
  linkTitle: string;
}): string {
  return (link.linkUrl || link.linkDomain || link.linkTitle || "")
    .trim()
    .toLowerCase();
}

const ADMIN_EXCLUDE_CLAUSE = `NOT startsWith(coalesce(toString(properties.$pathname), ''), '/analytics') AND coalesce(toString(properties.$pathname), '') != '/' AND coalesce(toString(properties.path), '') != '/' AND coalesce(toString(properties.shop_id), '') != 'home-gateway'`;
const SESSIONS_PATH_EXCLUDE_CLAUSE = `NOT startsWith(coalesce(toString($entry_pathname), ''), '/analytics') AND coalesce(nullIf(toString($entry_pathname), ''), '/') != '/'`;
const DEV_EXCLUDE_CLAUSE = `lower(coalesce(toString(properties.$host), '')) NOT LIKE 'localhost%' AND lower(coalesce(toString(properties.$host), '')) NOT LIKE '127.0.0.1%' AND coalesce(toString(properties.app_environment), 'production') != 'development'`;
const SESSIONS_DEV_EXCLUDE_CLAUSE = `lower(coalesce(toString($entry_current_url), '')) NOT LIKE '%localhost%' AND lower(coalesce(toString($entry_current_url), '')) NOT LIKE '%127.0.0.1%'`;

export async function fetchAnalyticsDashboard({
  preset,
  granularity,
  from,
  to,
  selectedShop,
  selectedLink = null,
  sheetTabs = null,
  excludeDev,
  forceFresh = false,
}: {
  preset: AnalyticsDatePreset;
  granularity: AnalyticsGranularity;
  from?: string | null;
  to?: string | null;
  selectedShop: string | null;
  selectedLink?: string | null;
  sheetTabs?: Array<{ name: string; gid: string }> | null;
  excludeDev: boolean;
  forceFresh?: boolean;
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

  const normalizedShop = selectedShop?.trim().toLowerCase() || null;
  const normalizedLink = selectedLink?.trim().toLowerCase() || null;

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
      selectedShop: normalizedShop,
      selectedLink: normalizedLink,
      availableShops: [],
      availableLinks: [],
      generatedAt: new Date().toISOString(),
      realtime: { active5m: 0, active30m: 0, active24h: 0 },
      overview: emptyOverview(),
      previousOverview: emptyOverview(),
      deltas: {
        uniqueVisitorsPct: null,
        pageviewsPct: null,
        sessionsPct: null,
        linkCopiesPct: null,
        uniqueCopiersPct: null,
        conversionRateDiffPts: null,
        engagedRateDiffPts: null,
        linkClicksPct: null,
      },
      timeseries: [],
      hourlyPattern: [],
      shops: [],
      links: [],
      positionStats: [],
      channels: [],
      pagePaths: [],
      browsers: [],
      webBrowsers: [],
      operatingSystems: [],
      referrers: [],
      devices: [],
      countries: [],
      cities: [],
      webVitals: emptyWebVitals(),
      retention: {
        newVisitors: 0,
        returningVisitors: 0,
        returningRatePct: 0,
        cohorts: [],
      },
      exceptions: [],
      friction: [],
      liveEvents: [],
    };
  }

  // Use real tabs from Google Sheet (passed by server route) so phantom/bot paths never pollute the Shop filter or stats
  const validSheetShopList =
    sheetTabs && sheetTabs.length > 0
      ? Array.from(
          new Set(
            sheetTabs
              .map((t) => t.name.trim().toLowerCase())
              .filter(Boolean),
          ),
        )
      : [];

  const validShopsValues: Record<string, unknown> = {};
  const validShopPlaceholders = validSheetShopList
    .slice(0, 200)
    .map((domain, idx) => {
      const key = `vs_${idx}`;
      validShopsValues[key] = domain;
      return `{${key}}`;
    });

  const validShopsOnlyWhere =
    validShopPlaceholders.length > 0
      ? `AND ${SHOP_DOMAIN_EXPR} IN (${validShopPlaceholders.join(", ")})`
      : "";
  const validShopsOrEmptyWhere =
    validShopPlaceholders.length > 0
      ? `AND (${SHOP_DOMAIN_EXPR} = '' OR ${SHOP_DOMAIN_EXPR} IN (${validShopPlaceholders.join(", ")}))`
      : "";

  const shopWhere = normalizedShop
    ? `AND ${SHOP_DOMAIN_EXPR} = {shop}`
    : validShopsOrEmptyWhere;
  const linkWhere = normalizedLink
    ? `AND (event NOT IN (${LINK_SCOPED_EVENTS}) OR ${LINK_MATCH_EXPR} = {link})`
    : "";
  const envWhere = excludeDev ? `AND ${DEV_EXCLUDE_CLAUSE}` : "";
  const sessionsEnvWhere = excludeDev
    ? `AND ${SESSIONS_DEV_EXCLUDE_CLAUSE}`
    : "";

  const startIso = new Date(win.startMs).toISOString();
  const endIso = new Date(win.endMs).toISOString();
  const prevStartIso = new Date(win.prevStartMs).toISOString();
  const prevEndIso = new Date(win.prevEndMs).toISOString();

  const currentValues: Record<string, unknown> = {
    start: startIso,
    end: endIso,
    ...validShopsValues,
    ...(normalizedShop ? { shop: normalizedShop } : {}),
    ...(normalizedLink ? { link: normalizedLink } : {}),
  };

  const prevValues: Record<string, unknown> = {
    start: prevStartIso,
    end: prevEndIso,
    ...validShopsValues,
    ...(normalizedShop ? { shop: normalizedShop } : {}),
    ...(normalizedLink ? { link: normalizedLink } : {}),
  };

  const allShopsValues: Record<string, unknown> = {
    start: startIso,
    end: endIso,
    ...validShopsValues,
    ...(normalizedLink ? { link: normalizedLink } : {}),
  };

  const realtimeValues: Record<string, unknown> = {
    ...validShopsValues,
    ...(normalizedShop ? { shop: normalizedShop } : {}),
    ...(normalizedLink ? { link: normalizedLink } : {}),
  };

  const sessionShopWhere = normalizedShop
    ? `AND session_id IN (
        SELECT DISTINCT nullIf(toString(properties.$session_id), '')
        FROM events
        WHERE timestamp >= parseDateTimeBestEffort({start})
          AND timestamp < parseDateTimeBestEffort({end})
          AND ${ADMIN_EXCLUDE_CLAUSE}
          ${envWhere}
          AND ${SHOP_DOMAIN_EXPR} = {shop}
      )`
    : "";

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
      countIf(event IN ('contact_email_clicked', 'contact_modal_opened', 'contact_inquiry_submitted')) AS total_contact_clicks,
      countIf(event = 'store_channel_link_copy_failed') AS total_copy_failures,
      round(avgIf(toFloat64OrNull(toString(properties.time_spent_seconds)), event = 'shop_session_summary'), 1) AS avg_time_spent_sec,
      round(avgIf(toFloat64OrNull(toString(properties.max_scroll_depth_pct)), event = 'shop_session_summary'), 1) AS avg_scroll_depth_pct,
      countIf(event = 'shop_engaged') AS total_engaged_events,
      uniqExactIf(distinct_id, event = 'shop_engaged') AS unique_engaged_visitors,
      countIf(event = 'shop_engaged' AND toString(properties.engagement_trigger) = 'dwell_5s') AS engaged_dwell,
      countIf(event = 'shop_engaged' AND toString(properties.engagement_trigger) = 'scroll') AS engaged_scroll,
      round(avgIf(toFloat64OrNull(toString(properties.time_to_action_ms)), event = 'store_channel_link_copied'), 0) AS avg_time_to_copy_ms,
      countIf(event = 'store_channel_link_copied' AND toString(properties.copy_method) = 'clipboard_api') AS copy_clipboard_api,
      countIf(event = 'store_channel_link_copied' AND toString(properties.copy_method) = 'exec_command') AS copy_exec_command,
      countIf(event = '$exception') AS total_exceptions,
      countIf(event = '$dead_click') AS total_dead_clicks,
      countIf(event = '$rageclick') AS total_rage_clicks,
      uniqExactIf(distinct_id, event = 'shop_viewed' AND toString(properties.theme) = 'light') AS theme_light_visitors,
      uniqExactIf(distinct_id, event = 'shop_viewed' AND toString(properties.theme) = 'dark') AS theme_dark_visitors,
      countIf(event = 'theme_toggled') AS theme_toggle_count,
      countIf(event = 'store_impression') AS total_link_impressions,
      uniqExactIf(distinct_id, event = 'store_impression') AS unique_impression_viewers
    FROM events
    WHERE timestamp >= parseDateTimeBestEffort({start})
      AND timestamp < parseDateTimeBestEffort({end})
      AND ${ADMIN_EXCLUDE_CLAUSE}
      ${envWhere}
      ${shopWhere}
      ${linkWhere}
      AND event IN (
        '$pageview',
        'shop_viewed',
        'shop_engaged',
        'store_impression',
        'store_channel_link_copied',
        'store_channel_link_copy_failed',
        'store_channel_clicked',
        'profile_shared',
        'qr_code_opened',
        'qr_code_downloaded',
        'profile_domain_copied',
        'contact_email_clicked',
        'contact_modal_opened',
        'contact_inquiry_submitted',
        'shop_session_summary',
        'theme_toggled',
        '$exception',
        '$dead_click',
        '$rageclick'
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
      countIf(event = 'store_channel_clicked') AS link_clicks,
      uniqExactIf(distinct_id, event = 'shop_engaged') AS engaged_visitors
    FROM events
    WHERE timestamp >= parseDateTimeBestEffort({start})
      AND timestamp < parseDateTimeBestEffort({end})
      AND ${ADMIN_EXCLUDE_CLAUSE}
      ${envWhere}
      ${shopWhere}
      ${linkWhere}
      AND event IN ('$pageview', 'shop_viewed', 'shop_engaged', 'store_channel_link_copied', 'store_channel_clicked')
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
      countIf(event = 'qr_code_opened') AS qr_opens,
      uniqExactIf(distinct_id, event = 'shop_engaged') AS unique_engaged,
      round(avgIf(toFloat64OrNull(toString(properties.time_spent_seconds)), event = 'shop_session_summary'), 1) AS avg_time_spent_sec,
      uniqExactIf(distinct_id, event IN ('store_channel_link_copied', 'store_channel_clicked')) AS unique_any_link_actors
    FROM events
    WHERE timestamp >= parseDateTimeBestEffort({start})
      AND timestamp < parseDateTimeBestEffort({end})
      AND ${ADMIN_EXCLUDE_CLAUSE}
      ${envWhere}
      ${validShopsOnlyWhere}
      ${linkWhere}
      AND event IN ('shop_viewed', '$pageview', 'shop_engaged', 'shop_session_summary', 'store_channel_link_copied', 'store_channel_clicked', 'profile_shared', 'qr_code_opened')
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
      uniqExactIf(distinct_id, event = 'store_channel_clicked') AS unique_clickers,
      round(avgIf(toFloat64OrNull(toString(properties.time_to_action_ms)), event = 'store_channel_link_copied'), 0) AS avg_time_to_copy_ms,
      countIf(event = 'store_impression') AS impressions,
      uniqExactIf(distinct_id, event = 'store_impression') AS unique_impressions
    FROM events
    WHERE timestamp >= parseDateTimeBestEffort({start})
      AND timestamp < parseDateTimeBestEffort({end})
      AND ${ADMIN_EXCLUDE_CLAUSE}
      ${envWhere}
      ${shopWhere}
      AND event IN ('store_channel_link_copied', 'store_channel_clicked', 'store_impression')
    GROUP BY shop_domain, link_title, link_domain, link_url
    ORDER BY copy_count DESC, click_count DESC, impressions DESC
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
      ${linkWhere}
      AND event IN ('shop_viewed', 'store_channel_link_copied', 'store_channel_clicked')
    GROUP BY in_app_browser
    ORDER BY visits DESC, link_copies DESC
    LIMIT 20
  `;

  // Fix referrer shadowing: treat 'direct' / '$direct' as fallback so $referring_domain shines through
  const referrersSql = `
    SELECT
      coalesce(
        nullIf(toString(properties.utm_source), ''),
        nullIf(nullIf(lower(toString(properties.referrer_domain)), ''), 'direct'),
        nullIf(nullIf(nullIf(lower(toString(properties.$referring_domain)), ''), '$direct'), 'direct'),
        'direct'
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
      ${linkWhere}
      AND event IN ('shop_viewed', '$pageview', 'store_channel_link_copied')
    GROUP BY source
    ORDER BY greatest(shop_views, web_views) DESC
    LIMIT 15
  `;

  // Single consolidated query for Devices, Web Browsers ($browser), and Operating Systems ($os)
  const techStackSql = `
    SELECT
      coalesce(
        nullIf(toString(properties.$device_type), ''),
        nullIf(toString(properties.device_category), ''),
        'Unknown'
      ) AS device_type,
      coalesce(nullIf(toString(properties.$browser), ''), 'Unknown') AS web_browser,
      coalesce(nullIf(toString(properties.$os), ''), 'Unknown') AS os_name,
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
      ${linkWhere}
      AND event IN ('shop_viewed', '$pageview', 'store_channel_link_copied')
    GROUP BY device_type, web_browser, os_name
    ORDER BY greatest(shop_views, web_views) DESC
    LIMIT 60
  `;

  // Single consolidated query for Countries + Regions + Cities
  const geoSql = `
    SELECT
      coalesce(nullIf(toString(properties.$geoip_country_name), ''), 'Unknown') AS country_name,
      coalesce(nullIf(toString(properties.$geoip_country_code), ''), '--') AS country_code,
      coalesce(nullIf(toString(properties.$geoip_subdivision_1_name), ''), '') AS region_name,
      coalesce(nullIf(toString(properties.$geoip_city_name), ''), '') AS city_name,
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
      ${linkWhere}
      AND event IN ('shop_viewed', '$pageview', 'store_channel_link_copied')
    GROUP BY country_name, country_code, region_name, city_name
    ORDER BY greatest(shop_views, web_views) DESC
    LIMIT 80
  `;

  // PostHog Web Analytics Sessions: Channels + Bounce Rate + Avg/Median Session Duration
  const sessionsChannelsSql = `
    SELECT
      coalesce(nullIf(toString($channel_type), ''), 'Direct') AS channel,
      count() AS sessions,
      countIf($is_bounce = 1) AS bounces,
      countIf($pageview_count > 1) AS multi_page,
      round(avg($session_duration), 1) AS avg_dur,
      round(quantile(0.5)($session_duration), 1) AS med_dur,
      sum($pageview_count) AS total_pvs
    FROM sessions
    WHERE $start_timestamp >= parseDateTimeBestEffort({start})
      AND $start_timestamp < parseDateTimeBestEffort({end})
      AND ${SESSIONS_PATH_EXCLUDE_CLAUSE}
      ${sessionsEnvWhere}
      ${sessionShopWhere}
    GROUP BY channel
    ORDER BY sessions DESC
    LIMIT 15
  `;

  // PostHog Web Analytics Entry & Exit Paths
  const sessionsPathsSql = `
    SELECT
      coalesce(nullIf(toString($entry_pathname), ''), '/') AS entry_path,
      coalesce(nullIf(toString($end_pathname), ''), '/') AS exit_path,
      count() AS sessions,
      countIf($is_bounce = 1) AS bounces,
      round(avg($session_duration), 1) AS avg_dur,
      sum($pageview_count) AS total_pvs
    FROM sessions
    WHERE $start_timestamp >= parseDateTimeBestEffort({start})
      AND $start_timestamp < parseDateTimeBestEffort({end})
      AND ${SESSIONS_PATH_EXCLUDE_CLAUSE}
      ${sessionsEnvWhere}
      ${sessionShopWhere}
    GROUP BY entry_path, exit_path
    ORDER BY sessions DESC
    LIMIT 20
  `;

  // Core Web Vitals overall + Good/Needs Improvement/Poor distribution
  const webVitalsOverallSql = `
    SELECT
      count() AS samples,
      round(quantile(0.75)(toFloat64OrNull(toString(properties.$web_vitals_LCP_value))), 0) AS lcp_p75,
      round(quantile(0.75)(toFloat64OrNull(toString(properties.$web_vitals_FCP_value))), 0) AS fcp_p75,
      round(quantile(0.75)(toFloat64OrNull(toString(properties.$web_vitals_INP_value))), 0) AS inp_p75,
      round(quantile(0.75)(toFloat64OrNull(toString(properties.$web_vitals_CLS_value))), 4) AS cls_p75,
      countIf(toFloat64OrNull(toString(properties.$web_vitals_LCP_value)) <= 2500) AS lcp_good,
      countIf(toFloat64OrNull(toString(properties.$web_vitals_LCP_value)) > 2500 AND toFloat64OrNull(toString(properties.$web_vitals_LCP_value)) <= 4000) AS lcp_warn,
      countIf(toFloat64OrNull(toString(properties.$web_vitals_LCP_value)) > 4000) AS lcp_poor,
      countIf(toFloat64OrNull(toString(properties.$web_vitals_FCP_value)) <= 1800) AS fcp_good,
      countIf(toFloat64OrNull(toString(properties.$web_vitals_FCP_value)) > 1800 AND toFloat64OrNull(toString(properties.$web_vitals_FCP_value)) <= 3000) AS fcp_warn,
      countIf(toFloat64OrNull(toString(properties.$web_vitals_FCP_value)) > 3000) AS fcp_poor,
      countIf(toFloat64OrNull(toString(properties.$web_vitals_INP_value)) <= 200) AS inp_good,
      countIf(toFloat64OrNull(toString(properties.$web_vitals_INP_value)) > 200 AND toFloat64OrNull(toString(properties.$web_vitals_INP_value)) <= 500) AS inp_warn,
      countIf(toFloat64OrNull(toString(properties.$web_vitals_INP_value)) > 500) AS inp_poor,
      countIf(toFloat64OrNull(toString(properties.$web_vitals_CLS_value)) <= 0.1) AS cls_good,
      countIf(toFloat64OrNull(toString(properties.$web_vitals_CLS_value)) > 0.1 AND toFloat64OrNull(toString(properties.$web_vitals_CLS_value)) <= 0.25) AS cls_warn,
      countIf(toFloat64OrNull(toString(properties.$web_vitals_CLS_value)) > 0.25) AS cls_poor
    FROM events
    WHERE event = '$web_vitals'
      AND timestamp >= parseDateTimeBestEffort({start})
      AND timestamp < parseDateTimeBestEffort({end})
      AND ${ADMIN_EXCLUDE_CLAUSE}
      ${envWhere}
      ${shopWhere}
  `;

  // Core Web Vitals broken down by pathname
  const webVitalsByPathSql = `
    SELECT
      coalesce(nullIf(toString(properties.$pathname), ''), '/') AS path,
      count() AS samples,
      round(quantile(0.75)(toFloat64OrNull(toString(properties.$web_vitals_LCP_value))), 0) AS lcp_p75,
      round(quantile(0.75)(toFloat64OrNull(toString(properties.$web_vitals_FCP_value))), 0) AS fcp_p75,
      round(quantile(0.75)(toFloat64OrNull(toString(properties.$web_vitals_INP_value))), 0) AS inp_p75,
      round(quantile(0.75)(toFloat64OrNull(toString(properties.$web_vitals_CLS_value))), 4) AS cls_p75
    FROM events
    WHERE event = '$web_vitals'
      AND timestamp >= parseDateTimeBestEffort({start})
      AND timestamp < parseDateTimeBestEffort({end})
      AND ${ADMIN_EXCLUDE_CLAUSE}
      ${envWhere}
      ${shopWhere}
    GROUP BY path
    ORDER BY samples DESC
    LIMIT 12
  `;

  // Peak Hours distribution (0..23 in Asia/Ho_Chi_Minh)
  const hourlySql = `
    SELECT
      toHour(${localTs}) AS hr,
      countIf(event = 'shop_viewed') AS shop_views,
      countIf(event = '$pageview') AS web_views,
      uniqExactIf(distinct_id, event IN ('shop_viewed', '$pageview')) AS unique_visitors,
      uniqExactIf(distinct_id, event = 'shop_engaged') AS engaged_visitors,
      countIf(event = 'store_channel_link_copied') AS link_copies,
      countIf(event = 'store_channel_clicked') AS link_clicks
    FROM events
    WHERE timestamp >= parseDateTimeBestEffort({start})
      AND timestamp < parseDateTimeBestEffort({end})
      AND ${ADMIN_EXCLUDE_CLAUSE}
      ${envWhere}
      ${shopWhere}
      ${linkWhere}
      AND event IN ('shop_viewed', '$pageview', 'shop_engaged', 'store_channel_link_copied', 'store_channel_clicked')
    GROUP BY hr
    ORDER BY hr ASC
  `;

  // Returning vs New visitors in window
  const returningUsersSql = `
    SELECT
      countIf(sessions_cnt <= 1) AS one_time,
      countIf(sessions_cnt > 1) AS returning_users
    FROM (
      SELECT
        distinct_id,
        uniqExact(nullIf(toString(properties.$session_id), '')) AS sessions_cnt
      FROM events
      WHERE timestamp >= parseDateTimeBestEffort({start})
        AND timestamp < parseDateTimeBestEffort({end})
        AND ${ADMIN_EXCLUDE_CLAUSE}
        ${envWhere}
        ${shopWhere}
        AND event IN ('shop_viewed', '$pageview')
      GROUP BY distinct_id
    )
  `;

  // Daily cohort retention (up to last 7 cohort days, Day 0..Day 7)
  const retentionCohortsSql = `
    WITH first_seen AS (
      SELECT
        distinct_id,
        toDate(toTimeZone(min(timestamp), 'Asia/Ho_Chi_Minh')) AS cohort_day
      FROM events
      WHERE timestamp >= parseDateTimeBestEffort({start})
        AND timestamp < parseDateTimeBestEffort({end})
        AND ${ADMIN_EXCLUDE_CLAUSE}
        ${envWhere}
        ${shopWhere}
        AND event IN ('shop_viewed', '$pageview')
      GROUP BY distinct_id
      HAVING cohort_day >= toDate(toTimeZone(parseDateTimeBestEffort({end}), 'Asia/Ho_Chi_Minh')) - INTERVAL 14 DAY
    )
    SELECT
      formatDateTime(f.cohort_day, '%Y-%m-%d') AS cohort_day,
      dateDiff('day', f.cohort_day, toDate(toTimeZone(e.timestamp, 'Asia/Ho_Chi_Minh'))) AS day_num,
      uniqExact(e.distinct_id) AS users
    FROM events e
    INNER JOIN first_seen f ON e.distinct_id = f.distinct_id
    WHERE e.timestamp >= parseDateTimeBestEffort({start})
      AND e.timestamp < parseDateTimeBestEffort({end})
      AND NOT startsWith(coalesce(toString(e.properties.$pathname), ''), '/analytics')
      AND coalesce(toString(e.properties.$pathname), '') != '/'
      AND coalesce(toString(e.properties.path), '') != '/'
      ${excludeDev ? `AND lower(coalesce(toString(e.properties.$host), '')) NOT LIKE 'localhost%' AND lower(coalesce(toString(e.properties.$host), '')) NOT LIKE '127.0.0.1%' AND coalesce(toString(e.properties.app_environment), 'production') != 'development'` : ""}
      AND e.event IN ('shop_viewed', '$pageview')
    GROUP BY cohort_day, day_num
    HAVING day_num >= 0 AND day_num <= 7
    ORDER BY cohort_day DESC, day_num ASC
    LIMIT 100
  `;

  // Exceptions + Dead/Rage clicks
  const exceptionsSql = `
    SELECT
      coalesce(nullIf(toString(properties.$pathname), ''), '/') AS path,
      coalesce(nullIf(toString(properties.$browser), ''), 'Unknown') AS browser,
      coalesce(nullIf(toString(properties.$os), ''), 'Unknown') AS os,
      coalesce(nullIf(toString(properties.$exception_type), ''), '') AS exc_type,
      coalesce(nullIf(toString(properties.$exception_message), ''), '') AS exc_msg,
      any(toString(properties.$exception_list)) AS exc_list,
      count() AS cnt,
      max(timestamp) AS last_seen
    FROM events
    WHERE event = '$exception'
      AND timestamp >= parseDateTimeBestEffort({start})
      AND timestamp < parseDateTimeBestEffort({end})
      AND ${ADMIN_EXCLUDE_CLAUSE}
      ${envWhere}
      ${shopWhere}
    GROUP BY path, browser, os, exc_type, exc_msg
    ORDER BY cnt DESC, last_seen DESC
    LIMIT 20
  `;

  const frictionSql = `
    SELECT
      event,
      coalesce(nullIf(toString(properties.$pathname), ''), '/') AS path,
      coalesce(nullIf(toString(properties.$el_text), ''), '(Không có nhãn)') AS el_text,
      count() AS cnt,
      max(timestamp) AS last_seen
    FROM events
    WHERE event IN ('$dead_click', '$rageclick')
      AND timestamp >= parseDateTimeBestEffort({start})
      AND timestamp < parseDateTimeBestEffort({end})
      AND ${ADMIN_EXCLUDE_CLAUSE}
      ${envWhere}
      ${shopWhere}
    GROUP BY event, path, el_text
    ORDER BY cnt DESC, last_seen DESC
    LIMIT 20
  `;

  // Live pulse (5m / 30m / 24h) + Recent activity stream
  const realtimePulseSql = `
    SELECT
      uniqExactIf(distinct_id, timestamp >= now() - INTERVAL 5 MINUTE) AS active_5m,
      uniqExactIf(distinct_id, timestamp >= now() - INTERVAL 30 MINUTE) AS active_30m,
      uniqExactIf(distinct_id, timestamp >= now() - INTERVAL 24 HOUR) AS active_24h
    FROM events
    WHERE timestamp >= now() - INTERVAL 24 HOUR
      AND ${ADMIN_EXCLUDE_CLAUSE}
      ${envWhere}
      ${shopWhere}
      ${linkWhere}
      AND event IN ('$pageview', 'shop_viewed', 'shop_engaged', 'store_channel_link_copied', 'store_channel_clicked')
  `;

  const liveEventsSql = `
    SELECT
      timestamp,
      event,
      ${SHOP_DOMAIN_EXPR} AS shop_domain,
      coalesce(nullIf(toString(properties.$pathname), ''), '/') AS path,
      coalesce(nullIf(toString(properties.link_title), ''), nullIf(toString(properties.channel_title), ''), '') AS link_title,
      coalesce(
        nullIf(toString(properties.$geoip_city_name), ''),
        nullIf(toString(properties.$geoip_subdivision_1_name), ''),
        nullIf(toString(properties.$geoip_country_name), ''),
        'Unknown'
      ) AS location,
      coalesce(nullIf(toString(properties.$device_type), ''), nullIf(toString(properties.device_category), ''), 'Unknown') AS device,
      coalesce(nullIf(toString(properties.$browser), ''), 'Unknown') AS browser,
      coalesce(nullIf(toString(properties.in_app_browser), ''), 'none') AS in_app_browser
    FROM events
    WHERE timestamp >= parseDateTimeBestEffort({start})
      AND timestamp < parseDateTimeBestEffort({end})
      AND ${ADMIN_EXCLUDE_CLAUSE}
      ${envWhere}
      ${shopWhere}
      ${linkWhere}
      AND event IN (
        'shop_viewed',
        'shop_engaged',
        'store_channel_link_copied',
        'store_channel_link_copy_failed',
        'store_channel_clicked',
        'profile_shared',
        'qr_code_opened',
        'qr_code_downloaded',
        'profile_domain_copied',
        'contact_email_clicked',
        'theme_toggled',
        '$exception',
        '$dead_click',
        '$rageclick'
      )
    ORDER BY timestamp DESC
    LIMIT 40
  `;

  // Run all queries with concurrency cap of 6 so PostHog Cloud never returns 429
  const [
    overviewRows,
    prevOverviewRows,
    timeseriesRows,
    shopRows,
    linkRows,
    browserRows,
    referrerRows,
    techStackRows,
    geoRows,
    sessionsChannelRows,
    sessionsPathRows,
    webVitalsOverallRows,
    webVitalsByPathRows,
    hourlyRows,
    returningRows,
    retentionCohortRows,
    exceptionRows,
    frictionRows,
    realtimeRows,
    liveEventRows,
  ] = await runWithConcurrency<unknown[][]>(
    [
      () => runHogQL(buildOverviewSql(), currentValues, 0, forceFresh),
      () => runHogQL(buildOverviewSql(), prevValues, 0, forceFresh),
      () => runHogQL(timeseriesSql, currentValues, 0, forceFresh),
      () => runHogQL(shopsSql, allShopsValues, 0, forceFresh),
      () => runHogQL(linksSql, currentValues, 0, forceFresh),
      () => runHogQL(browsersSql, currentValues, 0, forceFresh),
      () => runHogQL(referrersSql, currentValues, 0, forceFresh),
      () => runHogQL(techStackSql, currentValues, 0, forceFresh),
      () => runHogQL(geoSql, currentValues, 0, forceFresh),
      () => safeRunHogQL(sessionsChannelsSql, currentValues, forceFresh),
      () => safeRunHogQL(sessionsPathsSql, currentValues, forceFresh),
      () => safeRunHogQL(webVitalsOverallSql, currentValues, forceFresh),
      () => safeRunHogQL(webVitalsByPathSql, currentValues, forceFresh),
      () => safeRunHogQL(hourlySql, currentValues, forceFresh),
      () => safeRunHogQL(returningUsersSql, currentValues, forceFresh),
      () => safeRunHogQL(retentionCohortsSql, currentValues, forceFresh),
      () => safeRunHogQL(exceptionsSql, currentValues, forceFresh),
      () => safeRunHogQL(frictionSql, currentValues, forceFresh),
      () =>
        safeRunHogQL(
          realtimePulseSql,
          Object.keys(realtimeValues).length > 0 ? realtimeValues : undefined,
          forceFresh,
        ),
      () => safeRunHogQL(liveEventsSql, currentValues, forceFresh),
    ],
    6,
  );

  const overview = parseOverviewRow(overviewRows[0] || []);
  const previousOverview = parseOverviewRow(prevOverviewRows[0] || []);

  // Merge PostHog sessions table stats into overview & channels
  const channels: ChannelStatRow[] = sessionsChannelRows.map((row) => {
    const sessions = toNum(row[1]);
    const bounces = toNum(row[2]);
    return {
      channel: toStr(row[0], "Direct"),
      sessions,
      bounces,
      bounceRatePct: calcRate(bounces, sessions),
      multiPageSessions: toNum(row[3]),
      avgDurationSec: toNum(row[4]),
      medianDurationSec: toNum(row[5]),
      pageviews: toNum(row[6]),
    };
  });

  if (channels.length > 0) {
    const totalSessFromTable = channels.reduce((s, c) => s + c.sessions, 0);
    const totalBounces = channels.reduce((s, c) => s + c.bounces, 0);
    const totalMultiPage = channels.reduce(
      (s, c) => s + c.multiPageSessions,
      0,
    );
    const weightedDurSum = channels.reduce(
      (s, c) => s + c.avgDurationSec * c.sessions,
      0,
    );
    const totalPvs = channels.reduce((s, c) => s + c.pageviews, 0);

    if (totalSessFromTable > 0) {
      overview.bounceRatePct = calcRate(totalBounces, totalSessFromTable);
      overview.multiPageSessions = totalMultiPage;
      overview.avgSessionDurationSec =
        Math.round((weightedDurSum / totalSessFromTable) * 10) / 10;
      overview.medianSessionDurationSec = channels[0]?.medianDurationSec ?? 0;
      if (totalPvs > 0) {
        overview.avgPagesPerSession =
          Math.round((totalPvs / totalSessFromTable) * 100) / 100;
      }
    }
  }

  const pagePaths: PagePathStatRow[] = sessionsPathRows.map((row) => {
    const sessions = toNum(row[2]);
    const bounces = toNum(row[3]);
    return {
      entryPath: toStr(row[0], "/"),
      exitPath: toStr(row[1], "/"),
      sessions,
      bounces,
      bounceRatePct: calcRate(bounces, sessions),
      avgDurationSec: toNum(row[4]),
      pageviews: toNum(row[5]),
    };
  });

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
    engagedRateDiffPts:
      previousOverview.effectiveUniqueVisitors > 0 ||
      overview.effectiveUniqueVisitors > 0
        ? Math.round(
            (overview.engagedVisitorRate -
              previousOverview.engagedVisitorRate) *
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
    const engagedVisitors = toNum(row[9]);
    const visits = shopViews > 0 ? shopViews : webViews;
    const uniqueVisitors = uniqueShop > 0 ? uniqueShop : uniqueWeb;

    return {
      bucket: toStr(row[0]),
      webViews,
      shopViews,
      visits,
      uniqueVisitors,
      engagedVisitors,
      sessions: sessions > 0 ? sessions : uniqueVisitors,
      linkCopies,
      uniqueCopiers,
      linkClicks,
      copyRatePct: calcRate(uniqueCopiers, uniqueVisitors),
    };
  });

  // Fill all 24 hours (0..23) for smooth hourly heatmap/bar chart
  const hourlyMap = new Map<number, HourlyTrafficPoint>();
  for (let h = 0; h < 24; h++) {
    hourlyMap.set(h, {
      hour: h,
      visits: 0,
      uniqueVisitors: 0,
      engagedVisitors: 0,
      linkCopies: 0,
      linkClicks: 0,
    });
  }
  for (const row of hourlyRows) {
    const hr = toNum(row[0]);
    if (hr >= 0 && hr <= 23) {
      const shopViews = toNum(row[1]);
      const webViews = toNum(row[2]);
      hourlyMap.set(hr, {
        hour: hr,
        visits: shopViews > 0 ? shopViews : webViews,
        uniqueVisitors: toNum(row[3]),
        engagedVisitors: toNum(row[4]),
        linkCopies: toNum(row[5]),
        linkClicks: toNum(row[6]),
      });
    }
  }
  const hourlyPattern = Array.from(hourlyMap.values());

  const rawShopMetrics = shopRows.map((row) => {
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
    const uniqueEngaged = toNum(row[14]);
    const uniqueAnyLinkActors = toNum(row[16]);

    return {
      shopDomain: toStr(row[0]),
      shopName: toStr(row[1], toStr(row[0])),
      shopTab: toStr(row[2]),
      visits,
      uniqueVisitors,
      uniqueEngaged,
      engagedRatePct: calcRate(uniqueEngaged, uniqueVisitors),
      sessions: sessions > 0 ? sessions : uniqueVisitors,
      linkCopies,
      uniqueCopiers,
      linkClicks,
      uniqueClickers,
      uniqueAnyLinkActors,
      copyRatePct: calcRate(uniqueCopiers, uniqueVisitors),
      clickRatePct: calcRate(uniqueClickers, uniqueVisitors),
      anyLinkActionRatePct: calcRate(uniqueAnyLinkActors, uniqueVisitors),
      shares: toNum(row[12]),
      qrOpens: toNum(row[13]),
      avgTimeSpentSec: toNum(row[15]),
    };
  });

  // Compute an invariant all-shops Bayesian prior (independent of selectedShop filter)
  const totalAllShopVisitors = rawShopMetrics.reduce(
    (sum, s) => sum + s.uniqueVisitors,
    0,
  );
  const globalPriorScore =
    totalAllShopVisitors >= SHOP_EFFICIENCY_CONFIG.minMediumVisitors
      ? computeRawShopEfficiency({
          copyRatePct: calcRate(
            rawShopMetrics.reduce((sum, s) => sum + s.uniqueCopiers, 0),
            totalAllShopVisitors,
          ),
          clickRatePct: calcRate(
            rawShopMetrics.reduce((sum, s) => sum + s.uniqueClickers, 0),
            totalAllShopVisitors,
          ),
          engagedRatePct: calcRate(
            rawShopMetrics.reduce((sum, s) => sum + s.uniqueEngaged, 0),
            totalAllShopVisitors,
          ),
        }).rawScore
      : SHOP_EFFICIENCY_CONFIG.defaultPriorScore;

  const shops: ShopStatRow[] = rawShopMetrics.map((s) => {
    const efficiency = computeShopEfficiency({
      uniqueVisitors: s.uniqueVisitors,
      copyRatePct: s.copyRatePct,
      clickRatePct: s.clickRatePct,
      engagedRatePct: s.engagedRatePct,
      priorScore: globalPriorScore,
    });
    return {
      ...s,
      efficiencyScore: efficiency.score,
      efficiency,
    };
  });

  const shopVisitorsMap = new Map<string, number>();
  for (const s of shops) {
    shopVisitorsMap.set(s.shopDomain, s.uniqueVisitors);
  }

  const allLinks: LinkStatRow[] = linkRows.map((row) => {
    const shopDomain = toStr(row[0], "default");
    const copyCount = toNum(row[6]);
    const uniqueCopiers = toNum(row[7]);
    const clickCount = toNum(row[8]);
    const uniqueClickers = toNum(row[9]);
    const impressions = toNum(row[11]);
    const uniqueImpressions = toNum(row[12]);
    const denom =
      shopVisitorsMap.get(shopDomain) || overview.effectiveUniqueVisitors || 0;

    return {
      shopDomain,
      linkTitle: toStr(row[1], "Untitled Link"),
      linkDomain: toStr(row[2]),
      linkUrl: toStr(row[3]),
      category: toStr(row[4], "website"),
      position: toNum(row[5]),
      impressions,
      uniqueImpressions,
      copyCount,
      uniqueCopiers,
      clickCount,
      uniqueClickers,
      totalActions: copyCount + clickCount,
      copyRateOfShopVisitorsPct: calcRate(uniqueCopiers, denom),
      viewToCopyRatePct:
        impressions > 0
          ? Math.min(100, calcRate(copyCount, impressions))
          : null,
      viewToClickRatePct:
        impressions > 0
          ? Math.min(100, calcRate(clickCount, impressions))
          : null,
      scrollReachPct:
        uniqueImpressions > 0 && denom > 0
          ? Math.min(100, calcRate(uniqueImpressions, denom))
          : null,
      avgTimeToCopySec: Math.round((toNum(row[10]) / 1000) * 10) / 10,
    };
  });

  // Build deduplicated link selector options (scoped to selectedShop, unfiltered by selectedLink)
  const availableLinksMap = new Map<string, AvailableLinkOption>();
  for (const l of allLinks) {
    const linkKey = buildLinkMatchKey(l);
    if (!linkKey) continue;
    const prev = availableLinksMap.get(linkKey);
    if (!prev) {
      availableLinksMap.set(linkKey, {
        linkKey,
        linkTitle: l.linkTitle,
        linkDomain: l.linkDomain,
        linkUrl: l.linkUrl,
        shopDomain: l.shopDomain,
        copyCount: l.copyCount,
        clickCount: l.clickCount,
        impressions: l.impressions,
      });
    } else {
      prev.copyCount += l.copyCount;
      prev.clickCount += l.clickCount;
      prev.impressions += l.impressions;
      if (prev.shopDomain !== l.shopDomain && !prev.shopDomain.includes("·")) {
        prev.shopDomain = `${prev.shopDomain} · nhiều shop`;
      }
    }
  }
  const availableLinks: AvailableLinkOption[] = Array.from(
    availableLinksMap.values(),
  ).sort(
    (a, b) =>
      b.copyCount - a.copyCount ||
      b.clickCount - a.clickCount ||
      b.impressions - a.impressions,
  );

  const links: LinkStatRow[] = normalizedLink
    ? allLinks.filter((l) => buildLinkMatchKey(l) === normalizedLink)
    : allLinks;

  // Aggregate position effectiveness (#1, #2, #3...) directly from link rows (zero extra HogQL queries)
  const positionAgg = new Map<
    number,
    {
      linkCount: number;
      impressions: number;
      uniqueImpressions: number;
      copyCount: number;
      clickCount: number;
      reachDenom: number;
    }
  >();

  for (const link of links) {
    if (link.position <= 0) continue;
    const prev = positionAgg.get(link.position) || {
      linkCount: 0,
      impressions: 0,
      uniqueImpressions: 0,
      copyCount: 0,
      clickCount: 0,
      reachDenom: 0,
    };
    prev.linkCount += 1;
    prev.impressions += link.impressions;
    prev.uniqueImpressions += link.uniqueImpressions;
    prev.copyCount += link.copyCount;
    prev.clickCount += link.clickCount;
    if (link.uniqueImpressions > 0) {
      prev.reachDenom +=
        shopVisitorsMap.get(link.shopDomain) ||
        overview.effectiveUniqueVisitors ||
        0;
    }
    positionAgg.set(link.position, prev);
  }

  const positionStats: PositionStatRow[] = Array.from(positionAgg.entries())
    .sort((a, b) => a[0] - b[0])
    .map(([position, v]) => ({
      position,
      linkCount: v.linkCount,
      impressions: v.impressions,
      uniqueImpressions: v.uniqueImpressions,
      copyCount: v.copyCount,
      clickCount: v.clickCount,
      viewToCopyRatePct:
        v.impressions > 0
          ? Math.min(100, calcRate(v.copyCount, v.impressions))
          : null,
      viewToClickRatePct:
        v.impressions > 0
          ? Math.min(100, calcRate(v.clickCount, v.impressions))
          : null,
      scrollReachPct:
        v.uniqueImpressions > 0 && v.reachDenom > 0
          ? Math.min(100, calcRate(v.uniqueImpressions, v.reachDenom))
          : null,
    }));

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

  // Aggregate Devices, Real Web Browsers ($browser), and OS ($os) from techStackRows
  const deviceAgg = new Map<
    string,
    { visits: number; uniqueVisitors: number; linkCopies: number; uniqueCopiers: number }
  >();
  const webBrowserAgg = new Map<
    string,
    { visits: number; uniqueVisitors: number; linkCopies: number; uniqueCopiers: number }
  >();
  const osAgg = new Map<
    string,
    { visits: number; uniqueVisitors: number; linkCopies: number; uniqueCopiers: number }
  >();

  for (const row of techStackRows) {
    const rawDev = toStr(row[0], "Unknown").toLowerCase();
    const devLabel =
      rawDev === "mobile"
        ? "Mobile"
        : rawDev === "desktop"
          ? "Desktop"
          : rawDev === "tablet"
            ? "Tablet"
            : toStr(row[0], "Unknown");
    const browserLabel = toStr(row[1], "Unknown");
    const osLabel = toStr(row[2], "Unknown");
    const shopViews = toNum(row[3]);
    const webViews = toNum(row[4]);
    const uniqueShop = toNum(row[5]);
    const uniqueWeb = toNum(row[6]);
    const linkCopies = toNum(row[7]);
    const uniqueCopiers = toNum(row[8]);
    const visits = shopViews > 0 ? shopViews : webViews;
    const uniqueVisitors = uniqueShop > 0 ? uniqueShop : uniqueWeb;

    const addTo = (
      map: Map<
        string,
        { visits: number; uniqueVisitors: number; linkCopies: number; uniqueCopiers: number }
      >,
      key: string,
    ) => {
      const prev = map.get(key) || {
        visits: 0,
        uniqueVisitors: 0,
        linkCopies: 0,
        uniqueCopiers: 0,
      };
      prev.visits += visits;
      prev.uniqueVisitors += uniqueVisitors;
      prev.linkCopies += linkCopies;
      prev.uniqueCopiers += uniqueCopiers;
      map.set(key, prev);
    };

    addTo(deviceAgg, devLabel);
    addTo(webBrowserAgg, browserLabel);
    addTo(osAgg, osLabel);
  }

  const devices: DeviceStatRow[] = Array.from(deviceAgg.entries())
    .map(([deviceType, v]) => ({
      deviceType,
      visits: v.visits,
      uniqueVisitors: v.uniqueVisitors,
      linkCopies: v.linkCopies,
      copyRatePct: calcRate(v.uniqueCopiers, v.uniqueVisitors),
    }))
    .sort((a, b) => b.visits - a.visits)
    .slice(0, 10);

  const webBrowsers: TechBreakdownRow[] = Array.from(webBrowserAgg.entries())
    .map(([name, v]) => ({
      name,
      visits: v.visits,
      uniqueVisitors: v.uniqueVisitors,
      linkCopies: v.linkCopies,
      copyRatePct: calcRate(v.uniqueCopiers, v.uniqueVisitors),
    }))
    .sort((a, b) => b.visits - a.visits)
    .slice(0, 12);

  const operatingSystems: TechBreakdownRow[] = Array.from(osAgg.entries())
    .map(([name, v]) => ({
      name,
      visits: v.visits,
      uniqueVisitors: v.uniqueVisitors,
      linkCopies: v.linkCopies,
      copyRatePct: calcRate(v.uniqueCopiers, v.uniqueVisitors),
    }))
    .sort((a, b) => b.visits - a.visits)
    .slice(0, 12);

  // Aggregate Countries and Cities from geoRows
  const countryAgg = new Map<
    string,
    {
      countryName: string;
      countryCode: string;
      visits: number;
      uniqueVisitors: number;
      linkCopies: number;
      uniqueCopiers: number;
    }
  >();
  const cities: CityStatRow[] = [];

  for (const row of geoRows) {
    const countryName = toStr(row[0], "Unknown");
    const countryCode = toStr(row[1], "--");
    const regionName = toStr(row[2], "");
    const cityName = toStr(row[3], "");
    const shopViews = toNum(row[4]);
    const webViews = toNum(row[5]);
    const uniqueShop = toNum(row[6]);
    const uniqueWeb = toNum(row[7]);
    const linkCopies = toNum(row[8]);
    const uniqueCopiers = toNum(row[9]);
    const visits = shopViews > 0 ? shopViews : webViews;
    const uniqueVisitors = uniqueShop > 0 ? uniqueShop : uniqueWeb;

    const cKey = `${countryCode}::${countryName}`;
    const prev = countryAgg.get(cKey) || {
      countryName,
      countryCode,
      visits: 0,
      uniqueVisitors: 0,
      linkCopies: 0,
      uniqueCopiers: 0,
    };
    prev.visits += visits;
    prev.uniqueVisitors += uniqueVisitors;
    prev.linkCopies += linkCopies;
    prev.uniqueCopiers += uniqueCopiers;
    countryAgg.set(cKey, prev);

    if (cityName || regionName) {
      cities.push({
        countryName,
        countryCode,
        regionName,
        cityName: cityName || regionName,
        visits,
        uniqueVisitors,
        linkCopies,
        copyRatePct: calcRate(uniqueCopiers, uniqueVisitors),
      });
    }
  }

  const countries: CountryStatRow[] = Array.from(countryAgg.values())
    .map((c) => ({
      countryName: c.countryName,
      countryCode: c.countryCode,
      visits: c.visits,
      uniqueVisitors: c.uniqueVisitors,
      linkCopies: c.linkCopies,
      copyRatePct: calcRate(c.uniqueCopiers, c.uniqueVisitors),
    }))
    .sort((a, b) => b.visits - a.visits)
    .slice(0, 15);

  cities.sort((a, b) => b.visits - a.visits);
  const topCities = cities.slice(0, 18);

  // Core Web Vitals
  const wvRow = webVitalsOverallRows[0] || [];
  const webVitals: WebVitalsSummary = {
    samples: toNum(wvRow[0]),
    lcp: {
      p75: toNullableNum(wvRow[1]),
      good: toNum(wvRow[5]),
      needsImprovement: toNum(wvRow[6]),
      poor: toNum(wvRow[7]),
    },
    fcp: {
      p75: toNullableNum(wvRow[2]),
      good: toNum(wvRow[8]),
      needsImprovement: toNum(wvRow[9]),
      poor: toNum(wvRow[10]),
    },
    inp: {
      p75: toNullableNum(wvRow[3]),
      good: toNum(wvRow[11]),
      needsImprovement: toNum(wvRow[12]),
      poor: toNum(wvRow[13]),
    },
    cls: {
      p75: toNullableNum(wvRow[4]),
      good: toNum(wvRow[14]),
      needsImprovement: toNum(wvRow[15]),
      poor: toNum(wvRow[16]),
    },
    byPath: webVitalsByPathRows.map((r) => ({
      path: toStr(r[0], "/"),
      samples: toNum(r[1]),
      lcpP75: toNullableNum(r[2]),
      fcpP75: toNullableNum(r[3]),
      inpP75: toNullableNum(r[4]),
      clsP75: toNullableNum(r[5]),
    })),
  };

  // Retention & Returning Users
  const retRow = returningRows[0] || [];
  const newVisitors = toNum(retRow[0]);
  const returningVisitors = toNum(retRow[1]);
  const cohortMap = new Map<string, Map<number, number>>();
  for (const r of retentionCohortRows) {
    const cohortDay = toStr(r[0]);
    const dayNum = toNum(r[1]);
    const users = toNum(r[2]);
    if (!cohortDay) continue;
    let dMap = cohortMap.get(cohortDay);
    if (!dMap) {
      dMap = new Map<number, number>();
      cohortMap.set(cohortDay, dMap);
    }
    dMap.set(dayNum, users);
  }
  const cohorts: RetentionCohortRow[] = Array.from(cohortMap.entries())
    .sort((a, b) => b[0].localeCompare(a[0]))
    .slice(0, 7)
    .map(([cohortDay, dMap]) => {
      const size = dMap.get(0) ?? 0;
      const days: Array<{ day: number; users: number; pct: number }> = [];
      for (let d = 0; d <= 7; d++) {
        if (dMap.has(d)) {
          const u = dMap.get(d) ?? 0;
          days.push({ day: d, users: u, pct: calcRate(u, size) });
        }
      }
      return { cohortDay, size, days };
    });

  const retention: RetentionSummary = {
    newVisitors,
    returningVisitors,
    returningRatePct: calcRate(
      returningVisitors,
      newVisitors + returningVisitors,
    ),
    cohorts,
  };

  // Exceptions & UX Friction
  const exceptions: ExceptionStatRow[] = exceptionRows.map((r) => {
    const parsed = parseExceptionList(r[5], toStr(r[3]), toStr(r[4]));
    return {
      path: toStr(r[0], "/"),
      browser: toStr(r[1], "Unknown"),
      os: toStr(r[2], "Unknown"),
      type: parsed.type,
      message: parsed.message,
      count: toNum(r[6]),
      lastSeen: toStr(r[7]),
    };
  });

  const friction: FrictionStatRow[] = frictionRows.map((r) => ({
    event: toStr(r[0]) === "$rageclick" ? "$rageclick" : "$dead_click",
    path: toStr(r[1], "/"),
    elementText: toStr(r[2], "(Không có nhãn)"),
    count: toNum(r[3]),
    lastSeen: toStr(r[4]),
  }));

  // Realtime pulse & Live Activity Feed
  const pulseRow = realtimeRows[0] || [];
  const realtime: RealtimePulse = {
    active5m: toNum(pulseRow[0]),
    active30m: toNum(pulseRow[1]),
    active24h: toNum(pulseRow[2]),
  };

  const liveEvents: LiveEventRow[] = liveEventRows.map((r) => ({
    timestamp: toStr(r[0]),
    event: toStr(r[1]),
    shopDomain: toStr(r[2]),
    path: toStr(r[3], "/"),
    linkTitle: toStr(r[4]),
    location: toStr(r[5], "Unknown"),
    device: toStr(r[6], "Unknown"),
    browser: toStr(r[7], "Unknown"),
    inAppBrowser: toStr(r[8], "none"),
  }));

  // Build authoritative Shop selector options: prioritize real Google Sheet tabs (active first)
  const availableShops: Array<{ shopDomain: string; shopName: string }> =
    sheetTabs && sheetTabs.length > 0
      ? (() => {
          const activeOrder = new Map<string, number>();
          shops.forEach((s, idx) =>
            activeOrder.set(s.shopDomain.toLowerCase(), idx),
          );
          const seen = new Set<string>();
          const items: Array<{ shopDomain: string; shopName: string }> = [];
          for (const tab of sheetTabs) {
            const domainKey = tab.name.trim().toLowerCase();
            if (!domainKey || seen.has(domainKey)) continue;
            seen.add(domainKey);
            items.push({ shopDomain: domainKey, shopName: tab.name.trim() });
          }
          items.sort((a, b) => {
            const rankA = activeOrder.get(a.shopDomain) ?? 9999;
            const rankB = activeOrder.get(b.shopDomain) ?? 9999;
            return rankA - rankB;
          });
          return items;
        })()
      : shops.map((s) => ({
          shopDomain: s.shopDomain,
          shopName: s.shopName,
        }));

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
    selectedLink: normalizedLink,
    availableShops,
    availableLinks,
    generatedAt: new Date().toISOString(),
    realtime,
    overview,
    previousOverview,
    deltas,
    timeseries,
    hourlyPattern,
    shops,
    links,
    positionStats,
    channels,
    pagePaths,
    browsers,
    webBrowsers,
    operatingSystems,
    referrers,
    devices,
    countries,
    cities: topCities,
    webVitals,
    retention,
    exceptions,
    friction,
    liveEvents,
  };
}
