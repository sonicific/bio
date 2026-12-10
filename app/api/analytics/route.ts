import { timingSafeEqual } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import {
  type AnalyticsDashboardResponse,
  type AnalyticsDatePreset,
  type AnalyticsGranularity,
  fetchAnalyticsDashboard,
} from "@/lib/posthog-query";

const VALID_GRANULARITIES = new Set<AnalyticsGranularity>([
  "day",
  "week",
  "month",
]);
const VALID_PRESETS = new Set<AnalyticsDatePreset>([
  "today",
  "yesterday",
  "7d",
  "30d",
  "90d",
  "12m",
  "this_week",
  "this_month",
  "custom",
]);

const CACHE_TTL_MS = 30_000;
const MAX_CACHE_ENTRIES = 40;
const responseCache = new Map<
  string,
  { expiresAt: number; payload: AnalyticsDashboardResponse }
>();

function isAuthorized(req: NextRequest): boolean {
  const configuredKey = process.env.ANALYTICS_ACCESS_KEY?.trim();
  if (!configuredKey) return true;

  const provided = req.headers.get("x-analytics-key")?.trim() || "";
  if (!provided) return false;

  const a = Buffer.from(configuredKey, "utf8");
  const b = Buffer.from(provided, "utf8");
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

export async function GET(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json(
      { error: "Unauthorized", requiresAuth: true },
      { status: 401 },
    );
  }

  const sp = req.nextUrl.searchParams;
  const rawGranularity = (
    sp.get("granularity") || "day"
  ).toLowerCase() as AnalyticsGranularity;
  const granularity: AnalyticsGranularity = VALID_GRANULARITIES.has(
    rawGranularity,
  )
    ? rawGranularity
    : "day";

  const rawPreset = (
    sp.get("preset") || "30d"
  ).toLowerCase() as AnalyticsDatePreset;
  const preset: AnalyticsDatePreset = VALID_PRESETS.has(rawPreset)
    ? rawPreset
    : "30d";

  const from = sp.get("from")?.trim() || null;
  const to = sp.get("to")?.trim() || null;

  const rawShop = sp.get("shop")?.trim() || null;
  const selectedShop =
    rawShop && rawShop.length <= 120 && rawShop !== "all" ? rawShop : null;

  const excludeDevParam = sp.get("excludeDev");
  const excludeDev =
    excludeDevParam === null
      ? true
      : excludeDevParam === "1" || excludeDevParam === "true";
  const bypassCache = sp.get("fresh") === "1";

  const cacheKey = JSON.stringify({
    preset,
    granularity,
    from,
    to,
    selectedShop,
    excludeDev,
  });

  if (!bypassCache) {
    const cached = responseCache.get(cacheKey);
    if (cached && cached.expiresAt > Date.now()) {
      return NextResponse.json(
        { ...cached.payload, cached: true },
        { headers: { "Cache-Control": "private, max-age=30" } },
      );
    }
  }

  try {
    const data = await fetchAnalyticsDashboard({
      preset,
      granularity,
      from,
      to,
      selectedShop,
      excludeDev,
    });

    if (data.configured) {
      if (responseCache.size >= MAX_CACHE_ENTRIES) {
        const firstKey = responseCache.keys().next().value;
        if (firstKey) responseCache.delete(firstKey);
      }
      responseCache.set(cacheKey, {
        expiresAt: Date.now() + CACHE_TTL_MS,
        payload: data,
      });
    }

    return NextResponse.json(data, {
      headers: {
        "Cache-Control": "private, max-age=30",
      },
    });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to query PostHog analytics";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
