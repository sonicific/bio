import { createHash, timingSafeEqual } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { fetchGoogleSheetTabs } from "@/lib/google-sheets";
import {
  type AnalyticsDashboardResponse,
  type AnalyticsDatePreset,
  type AnalyticsGranularity,
  fetchAnalyticsDashboard,
} from "@/lib/posthog-query";
import {
  checkRateLimit,
  clearRateLimit,
  getClientIp,
} from "@/lib/rate-limit";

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
const FRESH_COOLDOWN_MS = 8_000;
const MAX_CACHE_ENTRIES = 40;

interface CacheEntry {
  fetchedAt: number;
  expiresAt: number;
  payload: AnalyticsDashboardResponse;
}

const responseCache = new Map<string, CacheEntry>();
const inFlightRequests = new Map<string, Promise<AnalyticsDashboardResponse>>();

function sha256(value: string): Buffer {
  return createHash("sha256").update(value, "utf8").digest();
}

function checkAuthorization(req: NextRequest):
  | { ok: true }
  | { ok: false; status: 401 | 503; error: string } {
  const configuredKey = process.env.ANALYTICS_ACCESS_KEY?.trim();

  // Fail closed in production so /api/analytics is never accidentally exposed publicly
  if (!configuredKey) {
    if (process.env.NODE_ENV === "production") {
      return {
        ok: false,
        status: 503,
        error:
          "ANALYTICS_ACCESS_KEY chưa được cấu hình trên môi trường production.",
      };
    }
    return { ok: true };
  }

  const provided = req.headers.get("x-analytics-key")?.trim() || "";
  if (!provided) {
    return { ok: false, status: 401, error: "Unauthorized" };
  }

  // Compare fixed-length SHA-256 digests so key byte length is never leaked via timing
  const ok = timingSafeEqual(sha256(configuredKey), sha256(provided));
  return ok
    ? { ok: true }
    : { ok: false, status: 401, error: "Unauthorized" };
}

export async function GET(req: NextRequest) {
  const ip = getClientIp(req);

  const generalLimit = checkRateLimit({
    namespace: "analytics-api",
    key: ip,
    limit: 60,
    windowMs: 60_000,
  });
  if (!generalLimit.allowed) {
    return NextResponse.json(
      { error: "Quá nhiều yêu cầu. Vui lòng thử lại sau ít giây." },
      {
        status: 429,
        headers: {
          "Retry-After": String(generalLimit.retryAfterSec),
          "Cache-Control": "private, no-store",
        },
      },
    );
  }

  const auth = checkAuthorization(req);
  if (!auth.ok) {
    if (auth.status === 401 && req.headers.get("x-analytics-key")) {
      const failLimit = checkRateLimit({
        namespace: "analytics-auth-fail",
        key: ip,
        limit: 10,
        windowMs: 5 * 60_000,
      });
      if (!failLimit.allowed) {
        return NextResponse.json(
          {
            error: "Quá nhiều lần nhập sai mã truy cập. Vui lòng thử lại sau.",
            requiresAuth: true,
          },
          {
            status: 429,
            headers: {
              "Retry-After": String(failLimit.retryAfterSec),
              "Cache-Control": "private, no-store",
            },
          },
        );
      }
    }

    return NextResponse.json(
      { error: auth.error, requiresAuth: auth.status === 401 },
      {
        status: auth.status,
        headers: { "Cache-Control": "private, no-store" },
      },
    );
  }

  clearRateLimit("analytics-auth-fail", ip);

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
    sp.get("preset") || "this_month"
  ).toLowerCase() as AnalyticsDatePreset;
  const preset: AnalyticsDatePreset = VALID_PRESETS.has(rawPreset)
    ? rawPreset
    : "this_month";

  const from = sp.get("from")?.trim() || null;
  const to = sp.get("to")?.trim() || null;

  const rawShop = sp.get("shop")?.trim() || null;
  const selectedShop =
    rawShop && rawShop.length <= 120 && rawShop !== "all" ? rawShop : null;

  const rawLink = sp.get("link")?.trim() || null;
  const selectedLink =
    rawLink && rawLink.length <= 500 && rawLink !== "all" ? rawLink : null;

  const excludeDevParam = sp.get("excludeDev");
  const excludeDev =
    excludeDevParam === null
      ? true
      : excludeDevParam === "1" || excludeDevParam === "true";
  const wantsFresh = sp.get("fresh") === "1";

  const cacheKey = JSON.stringify({
    preset,
    granularity,
    from,
    to,
    selectedShop,
    selectedLink,
    excludeDev,
  });

  const now = Date.now();
  const cached = responseCache.get(cacheKey);
  if (cached) {
    // Allow explicit manual refresh after a short 8s cooldown; otherwise serve warm cache
    const withinCooldown = now - cached.fetchedAt < FRESH_COOLDOWN_MS;
    const withinTtl = cached.expiresAt > now;
    if ((!wantsFresh && withinTtl) || (wantsFresh && withinCooldown)) {
      return NextResponse.json(
        { ...cached.payload, cached: true },
        { headers: { "Cache-Control": "private, max-age=15" } },
      );
    }
  }

  try {
    // Deduplicate concurrent in-flight requests for the exact same dashboard query
    let pending = inFlightRequests.get(cacheKey);
    if (!pending) {
      const sheetTabs = await fetchGoogleSheetTabs().catch(() => null);
      pending = fetchAnalyticsDashboard({
        preset,
        granularity,
        from,
        to,
        selectedShop,
        selectedLink,
        sheetTabs,
        excludeDev,
        forceFresh: wantsFresh,
      });
      inFlightRequests.set(cacheKey, pending);
    }

    let data: AnalyticsDashboardResponse;
    try {
      data = await pending;
    } finally {
      if (inFlightRequests.get(cacheKey) === pending) {
        inFlightRequests.delete(cacheKey);
      }
    }

    if (data.configured) {
      if (responseCache.size >= MAX_CACHE_ENTRIES) {
        const firstKey = responseCache.keys().next().value;
        if (firstKey) responseCache.delete(firstKey);
      }
      const completedAt = Date.now();
      responseCache.set(cacheKey, {
        fetchedAt: completedAt,
        expiresAt: completedAt + CACHE_TTL_MS,
        payload: data,
      });
    }

    return NextResponse.json(data, {
      headers: {
        "Cache-Control": "private, max-age=15",
      },
    });
  } catch (err) {
    if (process.env.NODE_ENV !== "production") {
      console.error("[/api/analytics] Query error:", err);
    }
    return NextResponse.json(
      { error: "Không thể truy vấn dữ liệu PostHog lúc này. Vui lòng thử lại." },
      { status: 502, headers: { "Cache-Control": "private, no-store" } },
    );
  }
}
