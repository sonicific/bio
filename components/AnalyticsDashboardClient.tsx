"use client";

import type {
  AnalyticsDashboardResponse,
  AnalyticsGranularity,
  AnalyticsRangeDays,
  TimeSeriesPoint,
} from "@/lib/posthog-query";
import {
  AlertTriangle,
  ArrowLeft,
  BarChart3,
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  Eye,
  Globe,
  KeyRound,
  Link2,
  Mail,
  MousePointerClick,
  Percent,
  QrCode,
  RefreshCw,
  Search,
  Share2,
  Smartphone,
  Store,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

const GRANULARITY_OPTIONS: Array<{
  value: AnalyticsGranularity;
  label: string;
}> = [
  { value: "day", label: "Theo ngày" },
  { value: "week", label: "Theo tuần" },
  { value: "month", label: "Theo tháng" },
];

const RANGE_OPTIONS: Array<{ value: AnalyticsRangeDays; label: string }> = [
  { value: 7, label: "7 ngày" },
  { value: 30, label: "30 ngày" },
  { value: 90, label: "90 ngày" },
  { value: 365, label: "12 tháng" },
];

const BROWSER_LABELS: Record<string, string> = {
  tiktok: "TikTok In-App",
  instagram: "Instagram In-App",
  facebook: "Facebook In-App",
  messenger: "Messenger In-App",
  zalo: "Zalo In-App",
  threads: "Threads In-App",
  line: "LINE In-App",
  twitter: "X / Twitter In-App",
  snapchat: "Snapchat In-App",
  wechat: "WeChat In-App",
  other_webview: "WebView khác",
  none: "Chrome / Safari / Trình duyệt chuẩn",
};

function fmtNum(n: number): string {
  return new Intl.NumberFormat("vi-VN").format(n);
}

function fmtPct(n: number): string {
  return `${n.toFixed(1)}%`;
}

function fmtBucketLabel(
  bucket: string,
  granularity: AnalyticsGranularity,
): string {
  if (granularity === "month") return bucket;
  if (granularity === "week") return `Tuần ${bucket.slice(5)}`;
  return bucket.slice(5);
}

function TrendChart({
  data,
  granularity,
}: {
  data: TimeSeriesPoint[];
  granularity: AnalyticsGranularity;
}) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  if (data.length === 0) {
    return (
      <div className="h-56 flex flex-col items-center justify-center text-body-sm text-light-on-surface-variant dark:text-[#9EB5AA] gap-1.5">
        <BarChart3 className="w-6 h-6 opacity-50" />
        <p>Chưa có dữ liệu sự kiện trong khoảng thời gian này.</p>
      </div>
    );
  }

  const maxVal = Math.max(
    1,
    ...data.map((d) => Math.max(d.visits, d.linkCopies, d.linkClicks)),
  );
  const activePoint =
    hoveredIdx !== null ? data[hoveredIdx] : data[data.length - 1];

  return (
    <div className="flex flex-col gap-3">
      {/* Live legend + hovered point summary */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-label-sm">
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-1.5 text-light-on-surface-variant dark:text-[#B4C7BE]">
            <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]" />
            Lượt truy cập
          </span>
          <span className="inline-flex items-center gap-1.5 text-light-on-surface-variant dark:text-[#B4C7BE]">
            <span className="w-2.5 h-2.5 rounded-full bg-[#0EA5E9]" />
            Copy Link
          </span>
          <span className="inline-flex items-center gap-1.5 text-light-on-surface-variant dark:text-[#B4C7BE]">
            <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]" />
            Click mở link
          </span>
        </div>

        {activePoint && (
          <div className="flex flex-wrap items-center gap-2.5 px-3 py-1 rounded-full bg-light-surface-container/80 dark:bg-white/[0.06] text-light-on-surface dark:text-[#E5F2EC] font-mono text-[11px]">
            <span className="font-semibold">{activePoint.bucket}</span>
            <span>Truy cập: {fmtNum(activePoint.visits)}</span>
            <span className="text-[#0284C7] dark:text-[#38BDF8]">
              Copy: {fmtNum(activePoint.linkCopies)}
            </span>
            <span className="text-[#B45309] dark:text-[#FBBF24]">
              Click: {fmtNum(activePoint.linkClicks)}
            </span>
            <span className="text-[#047857] dark:text-[#34D399] font-semibold">
              Tỷ lệ Copy: {fmtPct(activePoint.copyRatePct)}
            </span>
          </div>
        )}
      </div>

      {/* Responsive Bar Chart */}
      <div className="w-full overflow-x-auto pb-1">
        <div
          className="h-56 flex items-end gap-1.5 sm:gap-2 pt-4 px-1"
          style={{ minWidth: `${Math.max(data.length * 36, 320)}px` }}
        >
          {data.map((point, idx) => {
            const visitH = Math.max(
              point.visits > 0 ? 4 : 0,
              Math.round((point.visits / maxVal) * 100),
            );
            const copyH = Math.max(
              point.linkCopies > 0 ? 4 : 0,
              Math.round((point.linkCopies / maxVal) * 100),
            );
            const clickH = Math.max(
              point.linkClicks > 0 ? 4 : 0,
              Math.round((point.linkClicks / maxVal) * 100),
            );
            const isHovered = hoveredIdx === idx;

            return (
              <button
                key={point.bucket}
                type="button"
                onMouseEnter={() => setHoveredIdx(idx)}
                onFocus={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                className={`group flex-1 min-w-[28px] h-full flex flex-col items-center justify-end gap-1.5 rounded-md px-0.5 py-1 transition-colors cursor-pointer ${
                  isHovered
                    ? "bg-light-primary/[0.08] dark:bg-white/[0.06]"
                    : "hover:bg-light-primary/[0.05] dark:hover:bg-white/[0.04]"
                }`}
              >
                <div className="w-full flex-1 flex items-end justify-center gap-[3px]">
                  <div
                    className="w-2.5 sm:w-3 rounded-t-sm bg-[#10B981]/85 dark:bg-[#34D399]/85 transition-all"
                    style={{ height: `${visitH}%` }}
                    title={`Truy cập: ${point.visits}`}
                  />
                  <div
                    className="w-2.5 sm:w-3 rounded-t-sm bg-[#0EA5E9]/90 dark:bg-[#38BDF8]/90 transition-all"
                    style={{ height: `${copyH}%` }}
                    title={`Copy Link: ${point.linkCopies}`}
                  />
                  <div
                    className="w-2 sm:w-2.5 rounded-t-sm bg-[#F59E0B]/85 dark:bg-[#FBBF24]/85 transition-all"
                    style={{ height: `${clickH}%` }}
                    title={`Click mở link: ${point.linkClicks}`}
                  />
                </div>
                <span className="text-[10px] leading-tight text-light-on-surface-variant dark:text-[#9EB5AA] truncate max-w-full">
                  {fmtBucketLabel(point.bucket, granularity)}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function AnalyticsDashboardClient() {
  const [granularity, setGranularity] = useState<AnalyticsGranularity>("day");
  const [rangeDays, setRangeDays] = useState<AnalyticsRangeDays>(30);
  const [selectedShop, setSelectedShop] = useState<string>("all");
  const [linkSearch, setLinkSearch] = useState("");
  const [accessKey, setAccessKey] = useState("");
  const [submittedKey, setSubmittedKey] = useState<string | null>(null);
  const [refreshTick, setRefreshTick] = useState(0);
  const [requiresAuth, setRequiresAuth] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const [data, setData] = useState<AnalyticsDashboardResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    const controller = new AbortController();

    const run = async () => {
      let keyToUse = submittedKey;
      if (keyToUse === null) {
        try {
          keyToUse = sessionStorage.getItem("mintify-analytics-key") || "";
        } catch {
          keyToUse = "";
        }
      }
      keyToUse = keyToUse.trim();

      const params = new URLSearchParams({
        granularity,
        days: String(rangeDays),
      });
      if (selectedShop && selectedShop !== "all") {
        params.set("shop", selectedShop);
      }

      try {
        const res = await fetch(`/api/analytics?${params.toString()}`, {
          headers: keyToUse ? { "x-analytics-key": keyToUse } : {},
          cache: "no-store",
          signal: controller.signal,
        });

        const body = await res.json().catch(() => ({}));
        if (!active) return;

        if (res.status === 401) {
          setRequiresAuth(true);
          setAuthError(
            keyToUse ? "Mã truy cập không đúng. Vui lòng thử lại." : null,
          );
          setError(null);
          setLoading(false);
          return;
        }

        if (!res.ok) {
          setError(body.error || `Không thể tải dữ liệu (HTTP ${res.status})`);
          setLoading(false);
          return;
        }

        setRequiresAuth(false);
        setAuthError(null);
        setError(null);
        setData(body as AnalyticsDashboardResponse);
        setLoading(false);
      } catch (err) {
        if (!active) return;
        if (err instanceof Error && err.name === "AbortError") return;
        setError("Lỗi kết nối khi gọi /api/analytics.");
        setLoading(false);
      }
    };

    void run();
    return () => {
      active = false;
      controller.abort();
    };
  }, [granularity, rangeDays, selectedShop, submittedKey, refreshTick]);

  const handleRefresh = () => {
    setLoading(true);
    setRefreshTick((t) => t + 1);
  };

  const filteredLinks = useMemo(() => {
    const allLinks = data?.links ?? [];
    const q = linkSearch.trim().toLowerCase();
    if (!q) return allLinks;
    return allLinks.filter(
      (item) =>
        item.linkTitle.toLowerCase().includes(q) ||
        item.linkDomain.toLowerCase().includes(q) ||
        item.shopDomain.toLowerCase().includes(q) ||
        item.linkUrl.toLowerCase().includes(q),
    );
  }, [data, linkSearch]);

  const maxLinkCopies = useMemo(() => {
    return Math.max(1, ...filteredLinks.map((l) => l.copyCount));
  }, [filteredLinks]);

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = accessKey.trim();
    try {
      sessionStorage.setItem("mintify-analytics-key", cleaned);
    } catch {
      // Ignore storage errors
    }
    setLoading(true);
    setSubmittedKey(cleaned);
    setRefreshTick((t) => t + 1);
  };

  return (
    <div className="relative min-h-[100dvh] w-full px-4 sm:px-6 py-6 overflow-x-hidden">
      {/* Ambient Liquid Glass Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-[#EFF7F1] dark:bg-[#070D0B]"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_#9FFDD3_0%,_#E5F4EC_45%,_#F6FBF5_100%)] dark:bg-[radial-gradient(ellipse_at_top_left,_#0A3B2C_0%,_#091411_48%,_#050A08_100%)]" />
        <div className="hidden dark:block absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full bg-[#10B981]/18 blur-[120px]" />
        <div className="hidden dark:block absolute top-1/3 -right-28 w-[380px] h-[380px] rounded-full bg-[#0EA5E9]/14 blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto flex flex-col gap-5">
        {/* Top Bar */}
        <header className="liquid-glass-card rounded-xl p-4 sm:p-5 bg-light-surface-container-lowest/80 dark:bg-[#111B17]/75 border border-light-surface-container-lowest/90 dark:border-white/[0.11] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <Link
              href="/"
              className="mt-0.5 inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container dark:bg-white/[0.08] text-light-on-surface-variant dark:text-[#B4C7BE] hover:text-light-on-surface dark:hover:text-white transition-colors"
              aria-label="Quay lại trang chủ"
            >
              <ArrowLeft className="w-4 h-4" />
            </Link>
            <div>
              <h1 className="font-headline text-headline-lg text-light-primary dark:text-[#86E6BF]">
                Bio Analytics
              </h1>
              <p className="font-body text-body-sm text-light-on-surface-variant dark:text-[#9EB5AA]">
                Thống kê lượt truy cập web, từng shop, từng link &amp; tỷ lệ
                Copy Link từ PostHog
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {data?.posthogAppUrl && (
              <a
                href={data.posthogAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-light-surface-container dark:bg-white/[0.08] text-label-sm text-light-on-surface dark:text-[#E5F2EC] hover:opacity-85 transition-opacity"
              >
                <span>Mở PostHog</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
            <button
              type="button"
              onClick={handleRefresh}
              disabled={loading}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-light-primary dark:bg-[#10B981] text-white dark:text-[#052E20] text-label-sm font-semibold hover:opacity-90 transition-opacity cursor-pointer disabled:opacity-60"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`}
              />
              <span>Làm mới</span>
            </button>
          </div>
        </header>

        {/* Auth Lock Screen */}
        {requiresAuth ? (
          <section className="liquid-glass-card max-w-md mx-auto w-full rounded-xl p-6 bg-light-surface-container-lowest/85 dark:bg-[#111B17]/80 border border-light-surface-container-lowest dark:border-white/[0.12] flex flex-col gap-4">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-full bg-[#10B981]/15 flex items-center justify-center text-[#047857] dark:text-[#34D399]">
                <KeyRound className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-headline text-headline-md text-light-on-surface dark:text-white">
                  Xác thực Dashboard
                </h2>
                <p className="text-body-sm text-light-on-surface-variant dark:text-[#9EB5AA]">
                  Nhập <code>ANALYTICS_ACCESS_KEY</code> để xem thống kê.
                </p>
              </div>
            </div>
            <form onSubmit={handleAuthSubmit} className="flex flex-col gap-3">
              <input
                type="password"
                value={accessKey}
                onChange={(e) => setAccessKey(e.target.value)}
                placeholder="Nhập mã truy cập..."
                className="w-full px-3.5 py-2.5 rounded-lg bg-light-surface-container-low dark:bg-white/[0.06] border border-light-outline-variant dark:border-white/[0.14] text-body-md text-light-on-surface dark:text-white focus:outline-none focus:ring-2 focus:ring-light-primary dark:focus:ring-[#34D399]"
              />
              {authError && (
                <p className="text-body-sm text-light-error dark:text-dark-error">
                  {authError}
                </p>
              )}
              <button
                type="submit"
                className="w-full py-2.5 rounded-full bg-light-primary dark:bg-[#10B981] text-white dark:text-[#052E20] text-label-lg cursor-pointer"
              >
                Mở khóa
              </button>
            </form>
          </section>
        ) : (
          <>
            {/* Filter Controls */}
            <section className="liquid-glass-card rounded-xl p-3.5 sm:p-4 bg-light-surface-container-lowest/75 dark:bg-[#111B17]/70 border border-light-surface-container-lowest/85 dark:border-white/[0.11] flex flex-wrap items-center justify-between gap-3">
              {/* Granularity: Day / Week / Month */}
              <div className="flex items-center gap-1 p-1 rounded-full bg-light-surface-container/80 dark:bg-white/[0.06]">
                {GRANULARITY_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => {
                      setLoading(true);
                      setGranularity(opt.value);
                    }}
                    className={`px-3 py-1.5 rounded-full text-label-sm transition-all cursor-pointer ${
                      granularity === opt.value
                        ? "bg-light-primary dark:bg-[#10B981] text-white dark:text-[#052E20] font-semibold shadow-sm"
                        : "text-light-on-surface-variant dark:text-[#B4C7BE] hover:text-light-on-surface dark:hover:text-white"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {/* Date Range */}
                <div className="flex items-center gap-1 p-1 rounded-full bg-light-surface-container/80 dark:bg-white/[0.06]">
                  {RANGE_OPTIONS.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => {
                        setLoading(true);
                        setRangeDays(opt.value);
                      }}
                      className={`px-2.5 py-1.5 rounded-full text-label-sm transition-all cursor-pointer ${
                        rangeDays === opt.value
                          ? "bg-white dark:bg-white/[0.16] text-light-primary dark:text-[#86E6BF] font-semibold shadow-xs"
                          : "text-light-on-surface-variant dark:text-[#9EB5AA] hover:text-light-on-surface dark:hover:text-white"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>

                {/* Shop Selector */}
                <select
                  aria-label="Lọc theo shop"
                  value={selectedShop}
                  onChange={(e) => {
                    setLoading(true);
                    setSelectedShop(e.target.value);
                  }}
                  className="px-3.5 py-2 rounded-full bg-light-surface-container/90 dark:bg-[#172620] border border-light-outline-variant/60 dark:border-white/[0.12] text-label-sm text-light-on-surface dark:text-[#E5F2EC] focus:outline-none focus:ring-2 focus:ring-light-primary dark:focus:ring-[#34D399]"
                >
                  <option value="all">Tất cả Shop (Toàn Web)</option>
                  {(data?.availableShops || []).map((shop) => (
                    <option key={shop.shopDomain} value={shop.shopDomain}>
                      {shop.shopName} ({shop.shopDomain})
                    </option>
                  ))}
                </select>
              </div>
            </section>

            {/* Setup Notice when Personal API Key or Project ID is missing */}
            {data && !data.configured && (
              <section className="liquid-glass-card rounded-xl p-5 bg-amber-50/90 dark:bg-amber-950/35 border border-amber-300/70 dark:border-amber-500/30 flex flex-col gap-3">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                  <div className="flex flex-col gap-1.5">
                    <h2 className="font-headline text-title-md text-light-on-surface dark:text-white">
                      Cần cấu hình PostHog Query API để hiển thị số liệu ngay
                      trong trang này
                    </h2>
                    <p className="text-body-sm text-light-on-surface-variant dark:text-[#C8D8D0]">
                      Tracking sự kiện (<code>shop_viewed</code>,{" "}
                      <code>store_channel_link_copied</code>,{" "}
                      <code>store_channel_clicked</code>...) đã hoạt động và gửi
                      về PostHog. Để đọc số liệu về Dashboard nội bộ{" "}
                      <code>/analytics</code> (và chạy script tự tạo Dashboard
                      trên PostHog Cloud), hãy thêm 2 biến sau vào{" "}
                      <code>.env.local</code>:
                    </p>
                    <pre className="p-3 rounded-lg bg-black/85 text-emerald-300 text-xs overflow-x-auto font-mono">
                      {`POSTHOG_PERSONAL_API_KEY="phx_..."
POSTHOG_PROJECT_ID="123456"
# Tuỳ chọn: khoá trang /analytics bằng mật khẩu
ANALYTICS_ACCESS_KEY="mat-khau-cua-ban"`}
                    </pre>
                    <p className="text-body-sm text-light-on-surface-variant dark:text-[#9EB5AA]">
                      Lấy Personal API Key (quyền <code>query:read</code>,{" "}
                      <code>insight:write</code>, <code>dashboard:write</code>)
                      tại{" "}
                      <a
                        href={`${data.posthogAppUrl}/settings/user-api-keys`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline text-light-primary dark:text-[#34D399]"
                      >
                        PostHog Settings → Personal API Keys
                      </a>
                      , sau đó chạy <code>npm run posthog:setup</code> để tự
                      động tạo sẵn bộ biểu đồ trên PostHog Cloud.
                    </p>
                  </div>
                </div>
              </section>
            )}

            {/* Error Banner */}
            {error && (
              <section className="rounded-xl p-4 bg-red-50/90 dark:bg-red-950/40 border border-red-300/70 dark:border-red-500/35 text-body-sm text-red-700 dark:text-red-300 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </section>
            )}

            {/* KPI Overview Cards */}
            <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              <article className="liquid-glass-card rounded-xl p-4 bg-light-surface-container-lowest/80 dark:bg-[#111B17]/75 border border-light-surface-container-lowest/90 dark:border-white/[0.11] flex flex-col gap-2">
                <div className="flex items-center justify-between text-light-on-surface-variant dark:text-[#9EB5AA]">
                  <span className="text-label-sm">Tổng lượt truy cập</span>
                  <Eye className="w-4 h-4 text-[#10B981]" />
                </div>
                <p className="font-headline text-3xl font-bold text-light-on-surface dark:text-white tabular-nums">
                  {loading ? "…" : fmtNum(data?.overview.effectiveVisits ?? 0)}
                </p>
                <p className="text-body-sm text-light-on-surface-variant dark:text-[#9EB5AA]">
                  Khách duy nhất:{" "}
                  <strong className="text-light-on-surface dark:text-[#E5F2EC]">
                    {fmtNum(data?.overview.effectiveUniqueVisitors ?? 0)}
                  </strong>{" "}
                  · Pageviews: {fmtNum(data?.overview.totalWebPageviews ?? 0)}
                </p>
              </article>

              <article className="liquid-glass-card rounded-xl p-4 bg-light-surface-container-lowest/80 dark:bg-[#111B17]/75 border border-light-surface-container-lowest/90 dark:border-white/[0.11] flex flex-col gap-2">
                <div className="flex items-center justify-between text-light-on-surface-variant dark:text-[#9EB5AA]">
                  <span className="text-label-sm">Lượt nhấn Copy Link</span>
                  <Copy className="w-4 h-4 text-[#0EA5E9]" />
                </div>
                <p className="font-headline text-3xl font-bold text-light-on-surface dark:text-white tabular-nums">
                  {loading ? "…" : fmtNum(data?.overview.totalLinkCopies ?? 0)}
                </p>
                <p className="text-body-sm text-light-on-surface-variant dark:text-[#9EB5AA]">
                  Khách đã copy:{" "}
                  <strong className="text-light-on-surface dark:text-[#E5F2EC]">
                    {fmtNum(data?.overview.uniqueLinkCopiers ?? 0)}
                  </strong>{" "}
                  · TB {fmtPct(data?.overview.copiesPerVisitRate ?? 0)} / lượt
                  xem
                </p>
              </article>

              <article className="liquid-glass-card rounded-xl p-4 bg-[#10B981]/[0.10] dark:bg-[#10B981]/[0.14] border border-[#10B981]/35 dark:border-[#34D399]/35 flex flex-col gap-2">
                <div className="flex items-center justify-between text-[#047857] dark:text-[#6EE7B7]">
                  <span className="text-label-sm font-semibold">
                    Tỷ lệ khách Copy Link
                  </span>
                  <Percent className="w-4 h-4" />
                </div>
                <p className="font-headline text-3xl font-bold text-[#047857] dark:text-[#6EE7B7] tabular-nums">
                  {loading
                    ? "…"
                    : fmtPct(data?.overview.copyLinkVisitorRate ?? 0)}
                </p>
                <p className="text-body-sm text-light-on-surface-variant dark:text-[#B4C7BE]">
                  Tương tác link tổng (Copy + Click):{" "}
                  <strong className="text-light-on-surface dark:text-white">
                    {fmtPct(data?.overview.anyLinkActionRate ?? 0)}
                  </strong>
                </p>
              </article>

              <article className="liquid-glass-card rounded-xl p-4 bg-light-surface-container-lowest/80 dark:bg-[#111B17]/75 border border-light-surface-container-lowest/90 dark:border-white/[0.11] flex flex-col gap-2">
                <div className="flex items-center justify-between text-light-on-surface-variant dark:text-[#9EB5AA]">
                  <span className="text-label-sm">Click mở Link trực tiếp</span>
                  <MousePointerClick className="w-4 h-4 text-[#F59E0B]" />
                </div>
                <p className="font-headline text-3xl font-bold text-light-on-surface dark:text-white tabular-nums">
                  {loading ? "…" : fmtNum(data?.overview.totalLinkClicks ?? 0)}
                </p>
                <p className="text-body-sm text-light-on-surface-variant dark:text-[#9EB5AA]">
                  Khách đã click:{" "}
                  <strong className="text-light-on-surface dark:text-[#E5F2EC]">
                    {fmtNum(data?.overview.uniqueLinkClickers ?? 0)}
                  </strong>{" "}
                  ({fmtPct(data?.overview.clickLinkVisitorRate ?? 0)})
                </p>
              </article>
            </section>

            {/* Time Series Chart */}
            <section className="liquid-glass-card rounded-xl p-4 sm:p-5 bg-light-surface-container-lowest/80 dark:bg-[#111B17]/75 border border-light-surface-container-lowest/90 dark:border-white/[0.11] flex flex-col gap-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="font-headline text-headline-md text-light-on-surface dark:text-white">
                    Biểu đồ truy cập &amp; Copy Link (
                    {granularity === "day"
                      ? "Theo ngày"
                      : granularity === "week"
                        ? "Theo tuần"
                        : "Theo tháng"}
                    )
                  </h2>
                  <p className="text-body-sm text-light-on-surface-variant dark:text-[#9EB5AA]">
                    Di chuột hoặc chạm vào từng cột để xem chi tiết lượt truy
                    cập, Copy Link, Click và tỷ lệ Copy Link.
                  </p>
                </div>
              </div>
              <TrendChart
                data={data?.timeseries || []}
                granularity={granularity}
              />
            </section>

            {/* Per-Shop Breakdown */}
            <section className="liquid-glass-card rounded-xl p-4 sm:p-5 bg-light-surface-container-lowest/80 dark:bg-[#111B17]/75 border border-light-surface-container-lowest/90 dark:border-white/[0.11] flex flex-col gap-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Store className="w-4 h-4 text-[#10B981]" />
                  <h2 className="font-headline text-headline-md text-light-on-surface dark:text-white">
                    Thống kê theo từng Shop
                  </h2>
                </div>
                {selectedShop !== "all" && (
                  <button
                    type="button"
                    onClick={() => setSelectedShop("all")}
                    className="text-label-sm text-light-primary dark:text-[#34D399] underline cursor-pointer"
                  >
                    Xem tất cả shop
                  </button>
                )}
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-body-sm">
                  <thead>
                    <tr className="border-b border-light-outline-variant/40 dark:border-white/[0.10] text-label-sm text-light-on-surface-variant dark:text-[#9EB5AA]">
                      <th className="py-2.5 pr-4">Shop</th>
                      <th className="py-2.5 px-3 text-right">Lượt truy cập</th>
                      <th className="py-2.5 px-3 text-right">Khách duy nhất</th>
                      <th className="py-2.5 px-3 text-right">Nhấn Copy Link</th>
                      <th className="py-2.5 px-3 text-right">Click Link</th>
                      <th className="py-2.5 px-3 text-right">
                        Tỷ lệ Copy Link
                      </th>
                      <th className="py-2.5 pl-3 text-right">Share / QR</th>
                    </tr>
                  </thead>
                  <tbody>
                    {(data?.shops || []).length === 0 ? (
                      <tr>
                        <td
                          colSpan={7}
                          className="py-8 text-center text-light-on-surface-variant dark:text-[#9EB5AA]"
                        >
                          Chưa có dữ liệu shop nào trong khoảng thời gian này.
                        </td>
                      </tr>
                    ) : (
                      (data?.shops || []).map((shop) => {
                        const isSelected = selectedShop === shop.shopDomain;
                        return (
                          <tr
                            key={shop.shopDomain}
                            onClick={() => {
                              setLoading(true);
                              setSelectedShop(
                                isSelected ? "all" : shop.shopDomain,
                              );
                            }}
                            className={`border-b border-light-outline-variant/25 dark:border-white/[0.06] cursor-pointer transition-colors ${
                              isSelected
                                ? "bg-[#10B981]/10 dark:bg-[#10B981]/15"
                                : "hover:bg-light-surface-container/60 dark:hover:bg-white/[0.04]"
                            }`}
                          >
                            <td className="py-2.5 pr-4">
                              <div className="font-semibold text-light-on-surface dark:text-white">
                                {shop.shopName}
                              </div>
                              <div className="text-[11px] font-mono text-light-on-surface-variant dark:text-[#9EB5AA]">
                                {shop.shopDomain}
                              </div>
                            </td>
                            <td className="py-2.5 px-3 text-right tabular-nums font-medium">
                              {fmtNum(shop.visits)}
                            </td>
                            <td className="py-2.5 px-3 text-right tabular-nums">
                              {fmtNum(shop.uniqueVisitors)}
                            </td>
                            <td className="py-2.5 px-3 text-right tabular-nums font-semibold text-[#0284C7] dark:text-[#38BDF8]">
                              {fmtNum(shop.linkCopies)}
                            </td>
                            <td className="py-2.5 px-3 text-right tabular-nums text-[#B45309] dark:text-[#FBBF24]">
                              {fmtNum(shop.linkClicks)}
                            </td>
                            <td className="py-2.5 px-3 text-right tabular-nums">
                              <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-[#10B981]/12 dark:bg-[#10B981]/20 text-[#047857] dark:text-[#6EE7B7] font-semibold text-xs">
                                {fmtPct(shop.copyRatePct)}
                              </span>
                            </td>
                            <td className="py-2.5 pl-3 text-right tabular-nums text-light-on-surface-variant dark:text-[#9EB5AA]">
                              {fmtNum(shop.shares)} / {fmtNum(shop.qrOpens)}
                            </td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Per-Link Performance Table */}
            <section className="liquid-glass-card rounded-xl p-4 sm:p-5 bg-light-surface-container-lowest/80 dark:bg-[#111B17]/75 border border-light-surface-container-lowest/90 dark:border-white/[0.11] flex flex-col gap-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <Link2 className="w-4 h-4 text-[#0EA5E9]" />
                  <h2 className="font-headline text-headline-md text-light-on-surface dark:text-white">
                    Số lượt nhấn &ldquo;Copy Link&rdquo; &amp; truy cập từng
                    Link trong Shop
                  </h2>
                </div>
                <div className="relative w-full sm:w-64">
                  <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-light-on-surface-variant dark:text-[#9EB5AA]" />
                  <input
                    type="search"
                    value={linkSearch}
                    onChange={(e) => setLinkSearch(e.target.value)}
                    placeholder="Tìm theo tên link, domain, shop..."
                    className="w-full pl-8 pr-3 py-1.5 rounded-full bg-light-surface-container/80 dark:bg-white/[0.06] border border-light-outline-variant/50 dark:border-white/[0.10] text-label-sm text-light-on-surface dark:text-white placeholder:text-light-on-surface-variant/70 focus:outline-none focus:ring-2 focus:ring-light-primary dark:focus:ring-[#34D399]"
                  />
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-body-sm">
                  <thead>
                    <tr className="border-b border-light-outline-variant/40 dark:border-white/[0.10] text-label-sm text-light-on-surface-variant dark:text-[#9EB5AA]">
                      <th className="py-2.5 pr-4">Link trong Shop</th>
                      <th className="py-2.5 px-3">Shop</th>
                      <th className="py-2.5 px-3 text-right">Nhấn Copy Link</th>
                      <th className="py-2.5 px-3 text-right">Khách Copy</th>
                      <th className="py-2.5 px-3 text-right">Click mở Link</th>
                      <th className="py-2.5 pl-3 text-right">
                        Tỷ lệ Copy / Khách Shop
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredLinks.length === 0 ? (
                      <tr>
                        <td
                          colSpan={6}
                          className="py-8 text-center text-light-on-surface-variant dark:text-[#9EB5AA]"
                        >
                          Chưa có lượt nhấn Copy Link hoặc Click Link nào.
                        </td>
                      </tr>
                    ) : (
                      filteredLinks.map((link) => {
                        const barPct = Math.round(
                          (link.copyCount / maxLinkCopies) * 100,
                        );
                        return (
                          <tr
                            key={`${link.shopDomain}-${link.linkTitle}-${link.linkUrl}`}
                            className="border-b border-light-outline-variant/25 dark:border-white/[0.06] hover:bg-light-surface-container/50 dark:hover:bg-white/[0.04]"
                          >
                            <td className="py-2.5 pr-4 min-w-[220px]">
                              <div className="flex items-center gap-2">
                                {link.position > 0 && (
                                  <span className="inline-flex items-center justify-center w-5 h-5 rounded text-[11px] font-bold bg-light-surface-container dark:bg-white/[0.08] text-light-on-surface-variant dark:text-[#B4C7BE] shrink-0">
                                    {link.position}
                                  </span>
                                )}
                                <div className="min-w-0">
                                  <div className="font-semibold text-light-on-surface dark:text-white truncate">
                                    {link.linkTitle}
                                  </div>
                                  <div className="text-[11px] font-mono text-light-primary/85 dark:text-[#7BD8B1] truncate">
                                    {link.linkDomain || link.linkUrl}
                                  </div>
                                </div>
                              </div>
                              <div className="mt-1.5 h-1.5 w-full rounded-full bg-light-surface-container dark:bg-white/[0.08] overflow-hidden">
                                <div
                                  className="h-full rounded-full bg-gradient-to-r from-[#10B981] to-[#0EA5E9]"
                                  style={{ width: `${barPct}%` }}
                                />
                              </div>
                            </td>
                            <td className="py-2.5 px-3 font-mono text-xs text-light-on-surface-variant dark:text-[#9EB5AA]">
                              {link.shopDomain}
                            </td>
                            <td className="py-2.5 px-3 text-right tabular-nums font-bold text-[#0284C7] dark:text-[#38BDF8]">
                              {fmtNum(link.copyCount)}
                            </td>
                            <td className="py-2.5 px-3 text-right tabular-nums">
                              {fmtNum(link.uniqueCopiers)}
                            </td>
                            <td className="py-2.5 px-3 text-right tabular-nums text-[#B45309] dark:text-[#FBBF24]">
                              {fmtNum(link.clickCount)}
                            </td>
                            <td className="py-2.5 pl-3 text-right tabular-nums">
                              <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-[#10B981]/12 dark:bg-[#10B981]/20 text-[#047857] dark:text-[#6EE7B7] font-semibold text-xs">
                                {fmtPct(link.copyRateOfShopVisitorsPct)}
                              </span>
                            </td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Extra Insights Grid: In-App Browsers, Referrers, Engagement */}
            <section className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              {/* In-App Browser Breakdown */}
              <article className="liquid-glass-card rounded-xl p-4 sm:p-5 bg-light-surface-container-lowest/80 dark:bg-[#111B17]/75 border border-light-surface-container-lowest/90 dark:border-white/[0.11] flex flex-col gap-3">
                <div className="flex items-center gap-2">
                  <Smartphone className="w-4 h-4 text-[#8B5CF6]" />
                  <h2 className="font-headline text-title-md text-light-on-surface dark:text-white">
                    In-App Browser (TikTok, FB, IG, Zalo)
                  </h2>
                </div>
                <div className="flex flex-col gap-2">
                  {(data?.browsers || []).length === 0 ? (
                    <p className="text-body-sm text-light-on-surface-variant dark:text-[#9EB5AA]">
                      Chưa có dữ liệu trình duyệt.
                    </p>
                  ) : (
                    (data?.browsers || []).map((b) => (
                      <div
                        key={b.inAppBrowser}
                        className="flex items-center justify-between gap-2 py-1.5 border-b border-light-outline-variant/25 dark:border-white/[0.06] last:border-0 text-body-sm"
                      >
                        <div className="min-w-0">
                          <div className="font-medium text-light-on-surface dark:text-white truncate">
                            {BROWSER_LABELS[b.inAppBrowser] || b.inAppBrowser}
                          </div>
                          <div className="text-[11px] text-light-on-surface-variant dark:text-[#9EB5AA]">
                            {fmtNum(b.visits)} lượt xem · {fmtNum(b.linkCopies)}{" "}
                            copy
                          </div>
                        </div>
                        <span className="shrink-0 px-2 py-0.5 rounded-full bg-[#10B981]/12 dark:bg-[#10B981]/20 text-[#047857] dark:text-[#6EE7B7] font-semibold text-xs tabular-nums">
                          {fmtPct(b.copyRatePct)}
                        </span>
                      </div>
                    ))
                  )}
                </div>
              </article>

              {/* Top Referrers & UTM Sources */}
              <article className="liquid-glass-card rounded-xl p-4 sm:p-5 bg-light-surface-container-lowest/80 dark:bg-[#111B17]/75 border border-light-surface-container-lowest/90 dark:border-white/[0.11] flex flex-col gap-3">
                <div className="flex items-center gap-2">
                  <Globe className="w-4 h-4 text-[#0EA5E9]" />
                  <h2 className="font-headline text-title-md text-light-on-surface dark:text-white">
                    Nguồn truy cập (Referrer / UTM)
                  </h2>
                </div>
                <div className="flex flex-col gap-2">
                  {(data?.referrers || []).length === 0 ? (
                    <p className="text-body-sm text-light-on-surface-variant dark:text-[#9EB5AA]">
                      Chưa có dữ liệu nguồn truy cập.
                    </p>
                  ) : (
                    (data?.referrers || []).map((r) => (
                      <div
                        key={r.source}
                        className="flex items-center justify-between gap-2 py-1.5 border-b border-light-outline-variant/25 dark:border-white/[0.06] last:border-0 text-body-sm"
                      >
                        <div className="min-w-0">
                          <div className="font-medium text-light-on-surface dark:text-white truncate">
                            {r.source === "direct"
                              ? "Trực tiếp (Direct)"
                              : r.source}
                          </div>
                          <div className="text-[11px] text-light-on-surface-variant dark:text-[#9EB5AA]">
                            {fmtNum(r.visits)} lượt xem · {fmtNum(r.linkCopies)}{" "}
                            copy
                          </div>
                        </div>
                        <span className="shrink-0 px-2 py-0.5 rounded-full bg-light-surface-container dark:bg-white/[0.08] text-light-on-surface dark:text-[#E5F2EC] font-semibold text-xs tabular-nums">
                          {fmtPct(r.copyRatePct)}
                        </span>
                      </div>
                    ))
                  )}
                </div>
              </article>

              {/* Other Engagement & UX Health Metrics */}
              <article className="liquid-glass-card rounded-xl p-4 sm:p-5 bg-light-surface-container-lowest/80 dark:bg-[#111B17]/75 border border-light-surface-container-lowest/90 dark:border-white/[0.11] flex flex-col gap-3">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
                  <h2 className="font-headline text-title-md text-light-on-surface dark:text-white">
                    Tương tác khác &amp; Chất lượng phiên
                  </h2>
                </div>
                <div className="grid grid-cols-2 gap-2.5 text-body-sm">
                  <div className="p-2.5 rounded-lg bg-light-surface-container/70 dark:bg-white/[0.05]">
                    <div className="flex items-center gap-1.5 text-[11px] text-light-on-surface-variant dark:text-[#9EB5AA]">
                      <Clock className="w-3.5 h-3.5" />
                      <span>Thời gian TB</span>
                    </div>
                    <div className="font-headline text-lg font-bold text-light-on-surface dark:text-white mt-0.5 tabular-nums">
                      {data?.overview.avgTimeSpentSec ?? 0}s
                    </div>
                  </div>
                  <div className="p-2.5 rounded-lg bg-light-surface-container/70 dark:bg-white/[0.05]">
                    <div className="text-[11px] text-light-on-surface-variant dark:text-[#9EB5AA]">
                      Cuộn trang TB
                    </div>
                    <div className="font-headline text-lg font-bold text-light-on-surface dark:text-white mt-0.5 tabular-nums">
                      {fmtPct(data?.overview.avgScrollDepthPct ?? 0)}
                    </div>
                  </div>
                  <div className="p-2.5 rounded-lg bg-light-surface-container/70 dark:bg-white/[0.05]">
                    <div className="flex items-center gap-1.5 text-[11px] text-light-on-surface-variant dark:text-[#9EB5AA]">
                      <Share2 className="w-3.5 h-3.5" />
                      <span>Chia sẻ Shop</span>
                    </div>
                    <div className="font-headline text-lg font-bold text-light-on-surface dark:text-white mt-0.5 tabular-nums">
                      {fmtNum(data?.overview.totalShares ?? 0)}
                    </div>
                  </div>
                  <div className="p-2.5 rounded-lg bg-light-surface-container/70 dark:bg-white/[0.05]">
                    <div className="flex items-center gap-1.5 text-[11px] text-light-on-surface-variant dark:text-[#9EB5AA]">
                      <QrCode className="w-3.5 h-3.5" />
                      <span>Mở / Tải QR</span>
                    </div>
                    <div className="font-headline text-lg font-bold text-light-on-surface dark:text-white mt-0.5 tabular-nums">
                      {fmtNum(data?.overview.totalQrOpens ?? 0)} /{" "}
                      {fmtNum(data?.overview.totalQrDownloads ?? 0)}
                    </div>
                  </div>
                  <div className="p-2.5 rounded-lg bg-light-surface-container/70 dark:bg-white/[0.05]">
                    <div className="flex items-center gap-1.5 text-[11px] text-light-on-surface-variant dark:text-[#9EB5AA]">
                      <Mail className="w-3.5 h-3.5" />
                      <span>Liên hệ gửi đi</span>
                    </div>
                    <div className="font-headline text-lg font-bold text-light-on-surface dark:text-white mt-0.5 tabular-nums">
                      {fmtNum(data?.overview.totalContactSubmits ?? 0)}
                    </div>
                  </div>
                  <div className="p-2.5 rounded-lg bg-light-surface-container/70 dark:bg-white/[0.05]">
                    <div className="text-[11px] text-light-on-surface-variant dark:text-[#9EB5AA]">
                      Lỗi Copy Clipboard
                    </div>
                    <div
                      className={`font-headline text-lg font-bold mt-0.5 tabular-nums ${
                        (data?.overview.totalCopyFailures ?? 0) > 0
                          ? "text-amber-600 dark:text-amber-400"
                          : "text-light-on-surface dark:text-white"
                      }`}
                    >
                      {fmtNum(data?.overview.totalCopyFailures ?? 0)}
                    </div>
                  </div>
                </div>
              </article>
            </section>
          </>
        )}
      </div>
    </div>
  );
}
