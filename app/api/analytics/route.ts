import { timingSafeEqual } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import {
  type AnalyticsGranularity,
  type AnalyticsRangeDays,
  fetchAnalyticsDashboard,
} from "@/lib/posthog-query";

const VALID_GRANULARITIES = new Set<AnalyticsGranularity>([
  "day",
  "week",
  "month",
]);
const VALID_RANGES = new Set<AnalyticsRangeDays>([7, 30, 90, 365]);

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

  const rawGranularity = (
    req.nextUrl.searchParams.get("granularity") || "day"
  ).toLowerCase() as AnalyticsGranularity;
  const granularity: AnalyticsGranularity = VALID_GRANULARITIES.has(
    rawGranularity,
  )
    ? rawGranularity
    : "day";

  const rawDays = Number(req.nextUrl.searchParams.get("days") || "30");
  const rangeDays: AnalyticsRangeDays = VALID_RANGES.has(
    rawDays as AnalyticsRangeDays,
  )
    ? (rawDays as AnalyticsRangeDays)
    : 30;

  const rawShop = req.nextUrl.searchParams.get("shop")?.trim() || null;
  const selectedShop =
    rawShop && rawShop.length <= 120 && rawShop !== "all" ? rawShop : null;

  try {
    const data = await fetchAnalyticsDashboard({
      granularity,
      rangeDays,
      selectedShop,
    });
    return NextResponse.json(data, {
      headers: {
        "Cache-Control": "no-store",
      },
    });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to query PostHog analytics";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
