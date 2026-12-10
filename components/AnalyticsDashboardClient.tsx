"use client";

import {
  ConversionDonutChart,
  GlassCustomDatePopover,
  GlassShopDropdown,
  SmoothTrendChart,
  TrafficSourceDonut,
  fmtNum,
  fmtPct,
} from "@/components/AnalyticsCharts";
import type {
  AnalyticsDashboardResponse,
  AnalyticsDatePreset,
  AnalyticsGranularity,
  LinkStatRow,
  ShopStatRow,
} from "@/lib/posthog-query";
import {
  Activity,
  AlertOctagon,
  AlertTriangle,
  ArrowDown,
  ArrowDownToLine,
  ArrowLeft,
  ArrowUp,
  ArrowUpDown,
  BarChart3,
  CalendarRange,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Compass,
  Copy,
  Download,
  ExternalLink,
  Eye,
  Filter,
  Globe,
  KeyRound,
  Layers,
  Link2,
  Mail,
  Monitor,
  Moon,
  PieChart,
  QrCode,
  RefreshCw,
  Search,
  Share2,
  Smartphone,
  Store,
  Sun,
  Tablet,
  Target,
  TrendingUp,
  UserCheck,
  Users,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useState, useSyncExternalStore } from "react";

const GRANULARITY_OPTIONS: Array<{
  value: AnalyticsGranularity;
  label: string;
}> = [
  { value: "day", label: "Ngày" },
  { value: "week", label: "Tuần" },
  { value: "month", label: "Tháng" },
];

const PRESET_OPTIONS: Array<{
  value: Exclude<AnalyticsDatePreset, "custom">;
  label: string;
}> = [
  { value: "today", label: "Hôm nay" },
  { value: "yesterday", label: "Hôm qua" },
  { value: "7d", label: "7 ngày" },
  { value: "this_week", label: "Tuần này" },
  { value: "30d", label: "30 ngày" },
  { value: "this_month", label: "Tháng này" },
  { value: "90d", label: "90 ngày" },
  { value: "12m", label: "12 tháng" },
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
  none: "Chrome / Safari / Chuẩn",
};

const PAGE_SIZE = 10;

type ShopSortKey =
  | "linkCopies"
  | "visits"
  | "uniqueVisitors"
  | "linkClicks"
  | "copyRatePct";
type LinkSortKey =
  | "copyCount"
  | "uniqueCopiers"
  | "clickCount"
  | "copyRateOfShopVisitorsPct"
  | "position";

function subscribeTheme(callback: () => void) {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });
  return () => observer.disconnect();
}

function getThemeSnapshot() {
  return document.documentElement.classList.contains("dark");
}

function getThemeServerSnapshot() {
  return false;
}

function DeltaBadge({
  value,
  suffix = "%",
}: {
  value: number | null | undefined;
  suffix?: string;
}) {
  if (value === null || value === undefined) {
    return (
      <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-light-surface-container/90 dark:bg-white/[0.06] text-light-on-surface-variant dark:text-[#8DA599]">
        -- vs kỳ trước
      </span>
    );
  }
  const positive = value > 0;
  const negative = value < 0;
  const sign = positive ? "+" : "";
  return (
    <span
      className={`inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full text-[11px] font-semibold tabular-nums ${
        positive
          ? "bg-[#10B981]/14 dark:bg-[#10B981]/20 text-[#047857] dark:text-[#6EE7B7]"
          : negative
            ? "bg-rose-500/12 dark:bg-rose-500/20 text-rose-600 dark:text-rose-300"
            : "bg-light-surface-container dark:bg-white/[0.08] text-light-on-surface-variant dark:text-[#9EB5AA]"
      }`}
    >
      {positive && <ArrowUp className="w-3 h-3" />}
      {negative && <ArrowDown className="w-3 h-3" />}
      <span>
        {sign}
        {value.toFixed(1)}
        {suffix}
      </span>
    </span>
  );
}

function SortIcon({ active, dir }: { active: boolean; dir: "asc" | "desc" }) {
  if (!active) {
    return <ArrowUpDown className="w-3 h-3 opacity-45 inline ml-1" />;
  }
  return dir === "desc" ? (
    <ArrowDown className="w-3 h-3 text-[#10B981] inline ml-1" />
  ) : (
    <ArrowUp className="w-3 h-3 text-[#10B981] inline ml-1" />
  );
}

function escapeCsvCell(value: string | number): string {
  const s = String(value ?? "");
  if (/[",\r\n]/.test(s)) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

function downloadAnalyticsCsv(data: AnalyticsDashboardResponse) {
  const lines: string[] = [];
  lines.push(
    `Bio Store Analytics Report (${data.dateRange.startDate} to ${data.dateRange.endDate}, ${data.timezone})`,
  );
  lines.push("");
  lines.push("TONG QUAN,GIA TRI");
  lines.push(`Unique Visitors,${data.overview.effectiveUniqueVisitors}`);
  lines.push(`Page Views,${data.overview.effectiveVisits}`);
  lines.push(`Sessions,${data.overview.totalSessions}`);
  lines.push(`Total Copy Links,${data.overview.totalLinkCopies}`);
  lines.push(`Unique Copiers,${data.overview.uniqueLinkCopiers}`);
  lines.push(`Conversion Rate (%),${data.overview.copyLinkVisitorRate}`);
  lines.push(`Direct Link Clicks,${data.overview.totalLinkClicks}`);
  lines.push("");
  lines.push(
    "BANG XEP HANG SHOP,Domain,Lượt truy cập,Khách duy nhất,Sessions,Copy Links,Unique Copiers,Click Links,Conversion Rate (%)",
  );
  for (const s of data.shops) {
    lines.push(
      [
        s.shopName,
        s.shopDomain,
        s.visits,
        s.uniqueVisitors,
        s.sessions,
        s.linkCopies,
        s.uniqueCopiers,
        s.linkClicks,
        s.copyRatePct,
      ]
        .map(escapeCsvCell)
        .join(","),
    );
  }
  lines.push("");
  lines.push(
    "CHI TIET TUNG LINK,Shop,Link Domain,URL,Category,Vị trí,Copy Links,Unique Copiers,Click Links,Tỷ lệ Copy (%)",
  );
  for (const l of data.links) {
    lines.push(
      [
        l.linkTitle,
        l.shopDomain,
        l.linkDomain,
        l.linkUrl,
        l.category,
        l.position,
        l.copyCount,
        l.uniqueCopiers,
        l.clickCount,
        l.copyRateOfShopVisitorsPct,
      ]
        .map(escapeCsvCell)
        .join(","),
    );
  }

  const blob = new Blob(["\uFEFF" + lines.join("\r\n")], {
    type: "text/csv;charset=utf-8;",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `mintify-analytics-${data.dateRange.startDate}_to_${data.dateRange.endDate}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function AnalyticsDashboardClient() {
  const isDark = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getThemeServerSnapshot,
  );

  const [granularity, setGranularity] = useState<AnalyticsGranularity>("day");
  const [preset, setPreset] = useState<AnalyticsDatePreset>("30d");
  const [customFrom, setCustomFrom] = useState("");
  const [customTo, setCustomTo] = useState("");
  const [selectedShop, setSelectedShop] = useState<string>("all");
  const [excludeDev, setExcludeDev] = useState<boolean>(true);

  const [linkSearch, setLinkSearch] = useState("");
  const [shopSortKey, setShopSortKey] = useState<ShopSortKey>("linkCopies");
  const [shopSortDir, setShopSortDir] = useState<"asc" | "desc">("desc");
  const [shopPage, setShopPage] = useState(1);

  const [linkSortKey, setLinkSortKey] = useState<LinkSortKey>("copyCount");
  const [linkSortDir, setLinkSortDir] = useState<"asc" | "desc">("desc");
  const [linkPage, setLinkPage] = useState(1);

  const [accessKey, setAccessKey] = useState("");
  const [submittedKey, setSubmittedKey] = useState<string | null>(null);
  const [refreshTick, setRefreshTick] = useState(0);
  const [forceFresh, setForceFresh] = useState(false);
  const [requiresAuth, setRequiresAuth] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const [data, setData] = useState<AnalyticsDashboardResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const handleToggleTheme = () => {
    const nextDark = !isDark;
    document.documentElement.classList.toggle("dark", nextDark);
    try {
      localStorage.setItem("yourlink-theme", nextDark ? "dark" : "light");
    } catch {
      // Ignore storage errors
    }
  };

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
        preset,
        granularity,
      });
      if (preset === "custom" && customFrom && customTo) {
        params.set("from", customFrom);
        params.set("to", customTo);
      }
      if (selectedShop && selectedShop !== "all") {
        params.set("shop", selectedShop);
      }
      params.set("excludeDev", excludeDev ? "1" : "0");
      if (forceFresh) {
        params.set("fresh", "1");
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
  }, [
    preset,
    granularity,
    customFrom,
    customTo,
    selectedShop,
    excludeDev,
    submittedKey,
    refreshTick,
    forceFresh,
  ]);

  const handleRefresh = () => {
    setLoading(true);
    setForceFresh(true);
    setRefreshTick((t) => t + 1);
  };

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = accessKey.trim();
    try {
      sessionStorage.setItem("mintify-analytics-key", cleaned);
    } catch {
      // Ignore storage errors
    }
    setLoading(true);
    setForceFresh(false);
    setSubmittedKey(cleaned);
    setRefreshTick((t) => t + 1);
  };

  const toggleShopSort = (key: ShopSortKey) => {
    setShopPage(1);
    if (shopSortKey === key) {
      setShopSortDir((d) => (d === "desc" ? "asc" : "desc"));
    } else {
      setShopSortKey(key);
      setShopSortDir("desc");
    }
  };

  const toggleLinkSort = (key: LinkSortKey) => {
    setLinkPage(1);
    if (linkSortKey === key) {
      setLinkSortDir((d) => (d === "desc" ? "asc" : "desc"));
    } else {
      setLinkSortKey(key);
      setLinkSortDir(key === "position" ? "asc" : "desc");
    }
  };

  const sortedShops = useMemo(() => {
    const list = [...(data?.shops ?? [])];
    const mult = shopSortDir === "desc" ? -1 : 1;
    list.sort(
      (a: ShopStatRow, b: ShopStatRow) =>
        (a[shopSortKey] - b[shopSortKey]) * mult,
    );
    return list;
  }, [data, shopSortKey, shopSortDir]);

  const totalShopPages = Math.max(1, Math.ceil(sortedShops.length / PAGE_SIZE));
  const pagedShops = sortedShops.slice(
    (shopPage - 1) * PAGE_SIZE,
    shopPage * PAGE_SIZE,
  );

  const filteredLinks = useMemo(() => {
    const allLinks = data?.links ?? [];
    const q = linkSearch.trim().toLowerCase();
    const matched = q
      ? allLinks.filter(
          (item) =>
            item.linkTitle.toLowerCase().includes(q) ||
            item.linkDomain.toLowerCase().includes(q) ||
            item.shopDomain.toLowerCase().includes(q) ||
            item.linkUrl.toLowerCase().includes(q),
        )
      : [...allLinks];

    const mult = linkSortDir === "desc" ? -1 : 1;
    matched.sort(
      (a: LinkStatRow, b: LinkStatRow) =>
        (a[linkSortKey] - b[linkSortKey]) * mult,
    );
    return matched;
  }, [data, linkSearch, linkSortKey, linkSortDir]);

  const totalLinkPages = Math.max(
    1,
    Math.ceil(filteredLinks.length / PAGE_SIZE),
  );
  const pagedLinks = filteredLinks.slice(
    (linkPage - 1) * PAGE_SIZE,
    linkPage * PAGE_SIZE,
  );

  const maxLinkCopies = useMemo(
    () => Math.max(1, ...filteredLinks.map((l) => l.copyCount)),
    [filteredLinks],
  );

  const totalDeviceVisits = useMemo(
    () => (data?.devices ?? []).reduce((acc, d) => acc + d.visits, 0),
    [data],
  );

  const isFirstLoad = loading && !data;

  // Determine how many days the active date range covers so chart granularity stays meaningful
  const activeSpanDays = useMemo(() => {
    if (preset === "today" || preset === "yesterday") return 1;
    if (preset === "7d" || preset === "this_week") return 7;
    if (preset === "30d" || preset === "this_month") return 30;
    if (preset === "90d") return 90;
    if (preset === "12m") return 365;
    if (preset === "custom" && customFrom && customTo) {
      const a = Date.parse(customFrom);
      const b = Date.parse(customTo);
      if (Number.isFinite(a) && Number.isFinite(b)) {
        return Math.max(1, Math.round(Math.abs(b - a) / 86_400_000) + 1);
      }
    }
    return 30;
  }, [preset, customFrom, customTo]);

  const isSingleDayRange = activeSpanDays <= 1;
  const allowWeekBucket = activeSpanDays >= 8;
  const allowMonthBucket = activeSpanDays >= 32;

  const handleSelectPreset = (nextPreset: Exclude<AnalyticsDatePreset, "custom">) => {
    setLoading(true);
    setForceFresh(false);
    setPreset(nextPreset);
    if (nextPreset === "today" || nextPreset === "yesterday" || nextPreset === "7d" || nextPreset === "this_week") {
      setGranularity("day");
    } else if ((nextPreset === "30d" || nextPreset === "this_month") && granularity === "month") {
      setGranularity("day");
    } else if (nextPreset === "12m" && granularity === "day") {
      setGranularity("month");
    }
  };

  return (
    <div className="relative min-h-[100dvh] w-full px-4 sm:px-6 py-6 overflow-x-hidden">
      {/* Ambient Liquid Glass Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-[#EFF7F1] dark:bg-[#070D0B]"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_#9FFDD3_0%,_#E5F4EC_45%,_#F6FBF5_100%)] dark:bg-[radial-gradient(ellipse_at_top_left,_#0A3B2C_0%,_#091411_48%,_#050A08_100%)]" />
        <div className="hidden dark:block absolute -top-24 -left-24 w-[440px] h-[440px] rounded-full bg-[#10B981]/18 blur-[125px]" />
        <div className="hidden dark:block absolute top-1/3 -right-28 w-[400px] h-[400px] rounded-full bg-[#3B82F6]/14 blur-[125px]" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto flex flex-col gap-5">
        {/* Top Header */}
        <header className="liquid-glass-card rounded-2xl p-4 sm:p-5 bg-light-surface-container-lowest/82 dark:bg-[#111B17]/78 border border-light-surface-container-lowest/90 dark:border-white/[0.11] flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <Link
              href="/"
              className="mt-0.5 inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container dark:bg-white/[0.08] text-light-on-surface-variant dark:text-[#B4C7BE] hover:text-light-on-surface dark:hover:text-white transition-colors shrink-0"
              aria-label="Quay lại trang chủ"
            >
              <ArrowLeft className="w-4 h-4" />
            </Link>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="w-7 h-7 rounded-lg bg-[#10B981]/15 dark:bg-[#10B981]/20 flex items-center justify-center text-[#047857] dark:text-[#34D399] shrink-0">
                  <BarChart3 className="w-4 h-4" />
                </span>
                <h1 className="font-headline text-headline-lg text-light-primary dark:text-[#86E6BF]">
                  Bio Analytics
                </h1>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-[#10B981]/14 dark:bg-[#10B981]/20 text-[#047857] dark:text-[#6EE7B7]">
                  <Clock className="w-3 h-3" />
                  GMT+7
                </span>
                {data?.dateRange && (
                  <span className="inline-flex items-center gap-1 text-xs font-mono text-light-on-surface-variant dark:text-[#9EB5AA]">
                    <CalendarRange className="w-3.5 h-3.5 opacity-70" />
                    {data.dateRange.startDate} → {data.dateRange.endDate}
                  </span>
                )}
              </div>
              <p className="font-body text-body-sm text-light-on-surface-variant dark:text-[#9EB5AA] mt-0.5">
                Phân tích lượt truy cập web, từng shop, từng link &amp; tỷ lệ
                chuyển đổi Copy Link
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleToggleTheme}
              aria-label={
                isDark
                  ? "Chuyển sang giao diện sáng"
                  : "Chuyển sang giao diện tối"
              }
              className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container dark:bg-white/[0.08] text-light-on-surface-variant dark:text-[#B4C7BE] hover:text-light-on-surface dark:hover:text-white transition-colors cursor-pointer"
            >
              {isDark ? (
                <Sun className="w-4 h-4" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </button>

            {data?.configured && (
              <button
                type="button"
                onClick={() => downloadAnalyticsCsv(data)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-light-surface-container dark:bg-white/[0.08] text-label-sm text-light-on-surface dark:text-[#E5F2EC] hover:opacity-85 transition-opacity cursor-pointer"
              >
                <Download className="w-3.5 h-3.5 text-[#0284C7] dark:text-[#38BDF8]" />
                <span>Export CSV</span>
              </button>
            )}

            {data?.posthogAppUrl && (
              <a
                href={data.posthogAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-light-surface-container dark:bg-white/[0.08] text-label-sm text-light-on-surface dark:text-[#E5F2EC] hover:opacity-85 transition-opacity"
              >
                <span>PostHog</span>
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
          <section className="liquid-glass-card max-w-md mx-auto w-full rounded-2xl p-6 bg-light-surface-container-lowest/85 dark:bg-[#111B17]/80 border border-light-surface-container-lowest dark:border-white/[0.12] flex flex-col gap-4">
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
                className="w-full px-3.5 py-2.5 rounded-xl bg-light-surface-container-low dark:bg-white/[0.06] border border-light-outline-variant dark:border-white/[0.14] text-body-md text-light-on-surface dark:text-white focus:outline-none focus:ring-2 focus:ring-[#10B981]/50"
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
            {/* Filter Toolbar (Custom Glass Controls — zero native <select>) */}
            <section className="relative z-30 liquid-glass-card rounded-2xl p-3.5 sm:p-4 bg-light-surface-container-lowest/78 dark:bg-[#111B17]/74 border border-light-surface-container-lowest/88 dark:border-white/[0.11] flex flex-col gap-3">
              <div className="flex flex-wrap items-center justify-between gap-2.5">
                {/* Date Presets + Custom Date Range */}
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-light-on-surface-variant dark:text-[#9EB5AA] pr-1">
                    <CalendarRange className="w-3.5 h-3.5 text-[#10B981]" />
                    <span>Khoảng thời gian:</span>
                  </span>
                  <div className="flex flex-wrap items-center gap-1 p-1 rounded-full bg-light-surface-container/85 dark:bg-white/[0.06]">
                    {PRESET_OPTIONS.map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => handleSelectPreset(opt.value)}
                        className={`px-2.5 sm:px-3 py-1.5 rounded-full text-label-sm transition-all cursor-pointer ${
                          preset === opt.value
                            ? "bg-white dark:bg-white/[0.16] text-[#047857] dark:text-[#6EE7B7] font-semibold shadow-xs"
                            : "text-light-on-surface-variant dark:text-[#9EB5AA] hover:text-light-on-surface dark:hover:text-white"
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}

                    <GlassCustomDatePopover
                      active={preset === "custom"}
                      fromDate={customFrom || data?.dateRange.startDate || ""}
                      toDate={customTo || data?.dateRange.endDate || ""}
                      onApply={(from, to) => {
                        setLoading(true);
                        setForceFresh(false);
                        setCustomFrom(from);
                        setCustomTo(to);
                        setPreset("custom");
                      }}
                    />
                  </div>
                </div>
              </div>

              {/* Second Row: Custom Glass Shop Selector + Exclude Dev Toggle */}
              <div className="flex flex-wrap items-center justify-between gap-2.5 pt-2.5 border-t border-light-outline-variant/25 dark:border-white/[0.07]">
                <GlassShopDropdown
                  shops={data?.availableShops ?? []}
                  selectedShop={selectedShop}
                  onChange={(next) => {
                    setLoading(true);
                    setForceFresh(false);
                    setShopPage(1);
                    setLinkPage(1);
                    setSelectedShop(next);
                  }}
                />

                <button
                  type="button"
                  role="switch"
                  aria-checked={excludeDev}
                  onClick={() => {
                    setLoading(true);
                    setForceFresh(false);
                    setExcludeDev((v) => !v);
                  }}
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-light-surface-container/75 dark:bg-white/[0.06] text-xs font-medium text-light-on-surface-variant dark:text-[#B4C7BE] hover:text-light-on-surface dark:hover:text-white transition-colors cursor-pointer"
                >
                  <Filter className="w-3.5 h-3.5 text-[#10B981]" />
                  <span>Loại bỏ traffic localhost/dev</span>
                  <span
                    className={`w-8 h-4.5 rounded-full p-0.5 transition-colors flex items-center ${
                      excludeDev
                        ? "bg-[#10B981] justify-end"
                        : "bg-light-outline-variant/70 dark:bg-white/[0.18] justify-start"
                    }`}
                  >
                    <span className="w-3.5 h-3.5 rounded-full bg-white shadow-xs" />
                  </span>
                </button>
              </div>
            </section>

            {/* Setup Notice when Personal API Key or Project ID is missing */}
            {data && !data.configured && (
              <section className="liquid-glass-card rounded-2xl p-5 bg-amber-50/90 dark:bg-amber-950/35 border border-amber-300/70 dark:border-amber-500/30 flex flex-col gap-3">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                  <div className="flex flex-col gap-1.5">
                    <h2 className="font-headline text-title-md text-light-on-surface dark:text-white">
                      Cần cấu hình PostHog Query API để hiển thị số liệu
                    </h2>
                    <p className="text-body-sm text-light-on-surface-variant dark:text-[#C8D8D0]">
                      Tracking sự kiện đã hoạt động và gửi về PostHog. Để đọc số
                      liệu về <code>/analytics</code>, thêm 2 biến sau vào{" "}
                      <code>.env.local</code> (và trên Vercel Environment
                      Variables):
                    </p>
                    <pre className="p-3 rounded-xl bg-black/85 text-emerald-300 text-xs overflow-x-auto font-mono">
                      {`POSTHOG_PERSONAL_API_KEY="phx_..."
POSTHOG_PROJECT_ID="123456"
# Tuỳ chọn: khoá trang /analytics bằng mật khẩu
ANALYTICS_ACCESS_KEY="mat-khau-cua-ban"`}
                    </pre>
                  </div>
                </div>
              </section>
            )}

            {/* Error Banner */}
            {error && (
              <section className="rounded-2xl p-4 bg-rose-50/90 dark:bg-rose-950/40 border border-rose-300/70 dark:border-rose-500/35 text-body-sm text-rose-700 dark:text-rose-300 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </section>
            )}

            {/* 6 Vibrant Colored KPI Cards with Period-over-Period Growth Deltas */}
            <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {isFirstLoad ? (
                Array.from({ length: 6 }).map((_, idx) => (
                  <div
                    key={idx}
                    className="liquid-glass-card rounded-2xl p-4 bg-light-surface-container-lowest/75 dark:bg-[#111B17]/70 border border-light-surface-container-lowest/85 dark:border-white/[0.10] h-32 animate-pulse"
                  />
                ))
              ) : (
                <>
                  {/* 1. Unique Visitors — Blue */}
                  <article className="liquid-glass-card rounded-2xl p-4 bg-light-surface-container-lowest/85 dark:bg-[#111B17]/78 border border-light-surface-container-lowest/90 dark:border-white/[0.11] flex flex-col justify-between gap-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-label-sm font-medium text-light-on-surface-variant dark:text-[#A4B9AE]">
                        Unique Visitors
                      </span>
                      <span className="w-8 h-8 rounded-xl bg-[#2563EB]/12 dark:bg-[#3B82F6]/20 flex items-center justify-center text-[#2563EB] dark:text-[#60A5FA]">
                        <Users className="w-4 h-4" />
                      </span>
                    </div>
                    <p className="font-headline text-3xl font-bold text-[#2563EB] dark:text-[#60A5FA] tabular-nums tracking-tight">
                      {fmtNum(data?.overview.effectiveUniqueVisitors ?? 0)}
                    </p>
                    <div className="flex items-center justify-between gap-2 text-xs text-light-on-surface-variant dark:text-[#9EB5AA]">
                      <DeltaBadge value={data?.deltas.uniqueVisitorsPct} />
                      <span>
                        Kỳ trước:{" "}
                        {fmtNum(
                          data?.previousOverview.effectiveUniqueVisitors ?? 0,
                        )}
                      </span>
                    </div>
                  </article>

                  {/* 2. Page Views — Purple */}
                  <article className="liquid-glass-card rounded-2xl p-4 bg-light-surface-container-lowest/85 dark:bg-[#111B17]/78 border border-light-surface-container-lowest/90 dark:border-white/[0.11] flex flex-col justify-between gap-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-label-sm font-medium text-light-on-surface-variant dark:text-[#A4B9AE]">
                        Page Views (Tổng truy cập)
                      </span>
                      <span className="w-8 h-8 rounded-xl bg-[#7C3AED]/12 dark:bg-[#8B5CF6]/20 flex items-center justify-center text-[#7C3AED] dark:text-[#A78BFA]">
                        <Eye className="w-4 h-4" />
                      </span>
                    </div>
                    <p className="font-headline text-3xl font-bold text-[#7C3AED] dark:text-[#A78BFA] tabular-nums tracking-tight">
                      {fmtNum(data?.overview.effectiveVisits ?? 0)}
                    </p>
                    <div className="flex items-center justify-between gap-2 text-xs text-light-on-surface-variant dark:text-[#9EB5AA]">
                      <DeltaBadge value={data?.deltas.pageviewsPct} />
                      <span>
                        Web $pageview:{" "}
                        {fmtNum(data?.overview.totalWebPageviews ?? 0)}
                      </span>
                    </div>
                  </article>

                  {/* 3. Sessions — Cyan */}
                  <article className="liquid-glass-card rounded-2xl p-4 bg-light-surface-container-lowest/85 dark:bg-[#111B17]/78 border border-light-surface-container-lowest/90 dark:border-white/[0.11] flex flex-col justify-between gap-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-label-sm font-medium text-light-on-surface-variant dark:text-[#A4B9AE]">
                        Sessions (Phiên truy cập)
                      </span>
                      <span className="w-8 h-8 rounded-xl bg-[#0891B2]/12 dark:bg-[#06B6D4]/20 flex items-center justify-center text-[#0891B2] dark:text-[#22D3EE]">
                        <Activity className="w-4 h-4" />
                      </span>
                    </div>
                    <p className="font-headline text-3xl font-bold text-[#0891B2] dark:text-[#22D3EE] tabular-nums tracking-tight">
                      {fmtNum(data?.overview.totalSessions ?? 0)}
                    </p>
                    <div className="flex items-center justify-between gap-2 text-xs text-light-on-surface-variant dark:text-[#9EB5AA]">
                      <DeltaBadge value={data?.deltas.sessionsPct} />
                      <span>
                        Click trực tiếp:{" "}
                        <strong className="text-[#D97706] dark:text-[#FBBF24]">
                          {fmtNum(data?.overview.totalLinkClicks ?? 0)}
                        </strong>
                      </span>
                    </div>
                  </article>

                  {/* 4. Total Copy Links — Orange */}
                  <article className="liquid-glass-card rounded-2xl p-4 bg-light-surface-container-lowest/85 dark:bg-[#111B17]/78 border border-light-surface-container-lowest/90 dark:border-white/[0.11] flex flex-col justify-between gap-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-label-sm font-medium text-light-on-surface-variant dark:text-[#A4B9AE]">
                        Copy Links (Tổng lượt nhấn)
                      </span>
                      <span className="w-8 h-8 rounded-xl bg-[#EA580C]/12 dark:bg-[#F97316]/20 flex items-center justify-center text-[#EA580C] dark:text-[#FB923C]">
                        <Copy className="w-4 h-4" />
                      </span>
                    </div>
                    <p className="font-headline text-3xl font-bold text-[#EA580C] dark:text-[#FB923C] tabular-nums tracking-tight">
                      {fmtNum(data?.overview.totalLinkCopies ?? 0)}
                    </p>
                    <div className="flex items-center justify-between gap-2 text-xs text-light-on-surface-variant dark:text-[#9EB5AA]">
                      <DeltaBadge value={data?.deltas.linkCopiesPct} />
                      <span>
                        TB {fmtPct(data?.overview.copiesPerVisitRate ?? 0)} /
                        view
                      </span>
                    </div>
                  </article>

                  {/* 5. Unique Copiers — Sky */}
                  <article className="liquid-glass-card rounded-2xl p-4 bg-light-surface-container-lowest/85 dark:bg-[#111B17]/78 border border-light-surface-container-lowest/90 dark:border-white/[0.11] flex flex-col justify-between gap-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-label-sm font-medium text-light-on-surface-variant dark:text-[#A4B9AE]">
                        Unique Copiers (Khách đã Copy)
                      </span>
                      <span className="w-8 h-8 rounded-xl bg-[#0284C7]/12 dark:bg-[#0EA5E9]/20 flex items-center justify-center text-[#0284C7] dark:text-[#38BDF8]">
                        <UserCheck className="w-4 h-4" />
                      </span>
                    </div>
                    <p className="font-headline text-3xl font-bold text-[#0284C7] dark:text-[#38BDF8] tabular-nums tracking-tight">
                      {fmtNum(data?.overview.uniqueLinkCopiers ?? 0)}
                    </p>
                    <div className="flex items-center justify-between gap-2 text-xs text-light-on-surface-variant dark:text-[#9EB5AA]">
                      <DeltaBadge value={data?.deltas.uniqueCopiersPct} />
                      <span>
                        Kỳ trước:{" "}
                        {fmtNum(data?.previousOverview.uniqueLinkCopiers ?? 0)}
                      </span>
                    </div>
                  </article>

                  {/* 6. Conversion Rate — Emerald */}
                  <article className="liquid-glass-card rounded-2xl p-4 bg-[#10B981]/[0.09] dark:bg-[#10B981]/[0.13] border border-[#10B981]/35 dark:border-[#34D399]/35 flex flex-col justify-between gap-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-label-sm font-semibold text-[#047857] dark:text-[#6EE7B7]">
                        Conversion Rate (Tỷ lệ Copy Link)
                      </span>
                      <span className="w-8 h-8 rounded-xl bg-[#16A34A]/15 dark:bg-[#34D399]/20 flex items-center justify-center text-[#16A34A] dark:text-[#34D399]">
                        <Target className="w-4 h-4" />
                      </span>
                    </div>
                    <p className="font-headline text-3xl font-bold text-[#16A34A] dark:text-[#34D399] tabular-nums tracking-tight">
                      {fmtPct(data?.overview.copyLinkVisitorRate ?? 0)}
                    </p>
                    <div className="flex items-center justify-between gap-2 text-xs text-light-on-surface-variant dark:text-[#B4C7BE]">
                      <DeltaBadge
                        value={data?.deltas.conversionRateDiffPts}
                        suffix="đ%"
                      />
                      <span>
                        Tổng tương tác:{" "}
                        <strong className="text-[#047857] dark:text-[#6EE7B7]">
                          {fmtPct(data?.overview.anyLinkActionRate ?? 0)}
                        </strong>
                      </span>
                    </div>
                  </article>
                </>
              )}
            </section>

            {/* Smooth Area / Line / Bar Trend Chart */}
            <section className="liquid-glass-card rounded-2xl p-4 sm:p-5 bg-light-surface-container-lowest/85 dark:bg-[#111B17]/78 border border-light-surface-container-lowest/90 dark:border-white/[0.11] flex flex-col gap-3">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-start gap-2.5">
                  <span className="mt-0.5 w-8 h-8 rounded-xl bg-[#2563EB]/12 dark:bg-[#3B82F6]/20 flex items-center justify-center text-[#2563EB] dark:text-[#60A5FA] shrink-0">
                    <TrendingUp className="w-4 h-4" />
                  </span>
                  <div>
                    <h2 className="font-headline text-headline-md text-light-on-surface dark:text-white">
                      Traffic &amp; Copy Link Trend
                    </h2>
                    <p className="text-body-sm text-light-on-surface-variant dark:text-[#9EB5AA]">
                      Xu hướng Visitors, Page Views, Copy Links và Conversion
                      Rate theo{" "}
                      {data?.bucketUnit === "hour"
                        ? "từng giờ (GMT+7)"
                        : data?.bucketUnit === "week"
                          ? "từng tuần"
                          : data?.bucketUnit === "month"
                            ? "từng tháng"
                            : "từng ngày"}
                    </p>
                  </div>
                </div>

                {/* Chart Interval Granularity — contextual to the selected date range */}
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-light-on-surface-variant dark:text-[#9EB5AA]">
                    <Layers className="w-3.5 h-3.5 text-[#0891B2] dark:text-[#22D3EE]" />
                    <span>Đơn vị cột:</span>
                  </span>
                  {isSingleDayRange ? (
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-label-sm font-semibold bg-[#10B981]/14 dark:bg-[#10B981]/20 text-[#047857] dark:text-[#6EE7B7]">
                      <Clock className="w-3.5 h-3.5" />
                      Theo giờ
                    </span>
                  ) : (
                    <div className="inline-flex items-center gap-1 p-1 rounded-full bg-light-surface-container/85 dark:bg-white/[0.06]">
                      {GRANULARITY_OPTIONS.map((opt) => {
                        const disabled =
                          (opt.value === "week" && !allowWeekBucket) ||
                          (opt.value === "month" && !allowMonthBucket);
                        const isActive =
                          (data?.bucketUnit ?? granularity) === opt.value;
                        return (
                          <button
                            key={opt.value}
                            type="button"
                            disabled={disabled}
                            title={
                              disabled
                                ? opt.value === "week"
                                  ? "Chọn khoảng từ 8 ngày trở lên để nhóm theo tuần"
                                  : "Chọn khoảng từ 90 ngày / 12 tháng để nhóm theo tháng"
                                : `Nhóm biểu đồ theo ${opt.label.toLowerCase()}`
                            }
                            onClick={() => {
                              setLoading(true);
                              setForceFresh(false);
                              setGranularity(opt.value);
                            }}
                            className={`px-3 py-1 rounded-full text-label-sm transition-all ${
                              disabled
                                ? "opacity-35 cursor-not-allowed text-light-on-surface-variant dark:text-[#9EB5AA]"
                                : isActive
                                  ? "bg-light-primary dark:bg-[#10B981] text-white dark:text-[#052E20] font-semibold shadow-xs cursor-pointer"
                                  : "text-light-on-surface-variant dark:text-[#9EB5AA] hover:text-light-on-surface dark:hover:text-white cursor-pointer"
                            }`}
                          >
                            {opt.label}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
              {isFirstLoad ? (
                <div className="h-60 rounded-xl bg-light-surface-container/60 dark:bg-white/[0.05] animate-pulse" />
              ) : (
                <SmoothTrendChart
                  data={data?.timeseries ?? []}
                  bucketUnit={data?.bucketUnit ?? granularity}
                />
              )}
            </section>

            {/* Visitor Conversion Donut + Traffic Sources Donut */}
            <section className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <article className="liquid-glass-card rounded-2xl p-4 sm:p-5 bg-light-surface-container-lowest/85 dark:bg-[#111B17]/78 border border-light-surface-container-lowest/90 dark:border-white/[0.11] flex flex-col gap-3">
                <div className="flex items-start gap-2.5">
                  <span className="mt-0.5 w-8 h-8 rounded-xl bg-[#10B981]/14 dark:bg-[#10B981]/20 flex items-center justify-center text-[#16A34A] dark:text-[#34D399] shrink-0">
                    <PieChart className="w-4 h-4" />
                  </span>
                  <div>
                    <h2 className="font-headline text-headline-md text-light-on-surface dark:text-white">
                      Visitor Conversion (Khách thực hiện Copy Link)
                    </h2>
                    <p className="text-body-sm text-light-on-surface-variant dark:text-[#9EB5AA]">
                      Tỷ lệ khách duy nhất đã nhấn Copy Link trên tổng số Unique
                      Visitors cùng kỳ
                    </p>
                  </div>
                </div>
                <ConversionDonutChart
                  uniqueVisitors={data?.overview.effectiveUniqueVisitors ?? 0}
                  uniqueCopiers={data?.overview.uniqueLinkCopiers ?? 0}
                  uniqueClickers={data?.overview.uniqueLinkClickers ?? 0}
                  conversionRate={data?.overview.copyLinkVisitorRate ?? 0}
                />
              </article>

              <article className="liquid-glass-card rounded-2xl p-4 sm:p-5 bg-light-surface-container-lowest/85 dark:bg-[#111B17]/78 border border-light-surface-container-lowest/90 dark:border-white/[0.11] flex flex-col gap-3">
                <div className="flex items-start gap-2.5">
                  <span className="mt-0.5 w-8 h-8 rounded-xl bg-[#3B82F6]/12 dark:bg-[#3B82F6]/20 flex items-center justify-center text-[#2563EB] dark:text-[#60A5FA] shrink-0">
                    <Compass className="w-4 h-4" />
                  </span>
                  <div>
                    <h2 className="font-headline text-headline-md text-light-on-surface dark:text-white">
                      Phân bổ nguồn Traffic (Referrer / UTM)
                    </h2>
                    <p className="text-body-sm text-light-on-surface-variant dark:text-[#9EB5AA]">
                      Tỷ trọng lượt truy cập và hiệu suất Copy Link theo từng
                      nguồn
                    </p>
                  </div>
                </div>
                <TrafficSourceDonut referrers={data?.referrers ?? []} />
              </article>
            </section>

            {/* Per-Shop Ranking Table (Sortable + Paginated) */}
            <section className="liquid-glass-card rounded-2xl p-4 sm:p-5 bg-light-surface-container-lowest/85 dark:bg-[#111B17]/78 border border-light-surface-container-lowest/90 dark:border-white/[0.11] flex flex-col gap-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Store className="w-4 h-4 text-[#10B981]" />
                  <h2 className="font-headline text-headline-md text-light-on-surface dark:text-white">
                    Bảng xếp hạng Shop theo lượt Copy Link
                  </h2>
                  <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-light-surface-container dark:bg-white/[0.08] text-light-on-surface-variant dark:text-[#B4C7BE]">
                    {sortedShops.length} shop
                  </span>
                </div>
                {selectedShop !== "all" && (
                  <button
                    type="button"
                    onClick={() => {
                      setLoading(true);
                      setSelectedShop("all");
                    }}
                    className="text-label-sm font-semibold text-[#10B981] hover:underline cursor-pointer"
                  >
                    Bỏ lọc · Xem tất cả shop
                  </button>
                )}
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-body-sm">
                  <thead>
                    <tr className="border-b border-light-outline-variant/40 dark:border-white/[0.10] text-label-sm text-light-on-surface-variant dark:text-[#9EB5AA]">
                      <th className="py-2.5 pr-4">Shop</th>
                      <th className="py-2.5 px-3 text-right">
                        <button
                          type="button"
                          onClick={() => toggleShopSort("visits")}
                          className="cursor-pointer hover:text-light-on-surface dark:hover:text-white"
                        >
                          Views
                          <SortIcon
                            active={shopSortKey === "visits"}
                            dir={shopSortDir}
                          />
                        </button>
                      </th>
                      <th className="py-2.5 px-3 text-right">
                        <button
                          type="button"
                          onClick={() => toggleShopSort("uniqueVisitors")}
                          className="cursor-pointer hover:text-light-on-surface dark:hover:text-white"
                        >
                          Visitors
                          <SortIcon
                            active={shopSortKey === "uniqueVisitors"}
                            dir={shopSortDir}
                          />
                        </button>
                      </th>
                      <th className="py-2.5 px-3 text-right">
                        <button
                          type="button"
                          onClick={() => toggleShopSort("linkCopies")}
                          className="cursor-pointer hover:text-light-on-surface dark:hover:text-white"
                        >
                          Copy Links
                          <SortIcon
                            active={shopSortKey === "linkCopies"}
                            dir={shopSortDir}
                          />
                        </button>
                      </th>
                      <th className="py-2.5 px-3 text-right">
                        <button
                          type="button"
                          onClick={() => toggleShopSort("linkClicks")}
                          className="cursor-pointer hover:text-light-on-surface dark:hover:text-white"
                        >
                          Clicks
                          <SortIcon
                            active={shopSortKey === "linkClicks"}
                            dir={shopSortDir}
                          />
                        </button>
                      </th>
                      <th className="py-2.5 px-3 text-right">
                        <button
                          type="button"
                          onClick={() => toggleShopSort("copyRatePct")}
                          className="cursor-pointer hover:text-light-on-surface dark:hover:text-white"
                        >
                          Tỷ lệ Copy
                          <SortIcon
                            active={shopSortKey === "copyRatePct"}
                            dir={shopSortDir}
                          />
                        </button>
                      </th>
                      <th className="py-2.5 pl-3 text-right">Share / QR</th>
                    </tr>
                  </thead>
                  <tbody>
                    {pagedShops.length === 0 ? (
                      <tr>
                        <td
                          colSpan={7}
                          className="py-8 text-center text-light-on-surface-variant dark:text-[#9EB5AA]"
                        >
                          Chưa có dữ liệu shop nào trong khoảng thời gian này.
                        </td>
                      </tr>
                    ) : (
                      pagedShops.map((shop, idx) => {
                        const rank = (shopPage - 1) * PAGE_SIZE + idx + 1;
                        const isSelected = selectedShop === shop.shopDomain;
                        return (
                          <tr
                            key={shop.shopDomain}
                            onClick={() => {
                              setLoading(true);
                              setForceFresh(false);
                              setLinkPage(1);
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
                              <div className="flex items-center gap-2.5">
                                <span className="w-6 h-6 rounded-lg bg-light-surface-container dark:bg-white/[0.08] text-[11px] font-bold flex items-center justify-center text-light-on-surface-variant dark:text-[#B4C7BE] shrink-0">
                                  {rank}
                                </span>
                                <div className="min-w-0">
                                  <div className="font-semibold text-light-on-surface dark:text-white truncate">
                                    {shop.shopName}
                                  </div>
                                  <div className="text-[11px] font-mono text-light-on-surface-variant dark:text-[#9EB5AA] truncate">
                                    {shop.shopDomain}
                                  </div>
                                </div>
                              </div>
                            </td>
                            <td className="py-2.5 px-3 text-right tabular-nums font-semibold text-[#7C3AED] dark:text-[#A78BFA]">
                              {fmtNum(shop.visits)}
                            </td>
                            <td className="py-2.5 px-3 text-right tabular-nums font-semibold text-[#2563EB] dark:text-[#60A5FA]">
                              {fmtNum(shop.uniqueVisitors)}
                            </td>
                            <td className="py-2.5 px-3 text-right tabular-nums font-bold text-[#EA580C] dark:text-[#FB923C]">
                              {fmtNum(shop.linkCopies)}
                            </td>
                            <td className="py-2.5 px-3 text-right tabular-nums font-medium text-[#D97706] dark:text-[#FBBF24]">
                              {fmtNum(shop.linkClicks)}
                            </td>
                            <td className="py-2.5 px-3 text-right tabular-nums">
                              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#10B981]/14 dark:bg-[#10B981]/20 text-[#16A34A] dark:text-[#34D399] font-bold text-xs">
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

              {totalShopPages > 1 && (
                <div className="flex items-center justify-between pt-2 text-xs text-light-on-surface-variant dark:text-[#9EB5AA]">
                  <span>
                    Trang {shopPage} / {totalShopPages}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      disabled={shopPage <= 1}
                      onClick={() => setShopPage((p) => Math.max(1, p - 1))}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-light-surface-container dark:bg-white/[0.08] disabled:opacity-40 cursor-pointer"
                    >
                      <ChevronLeft className="w-3.5 h-3.5" />
                      Trước
                    </button>
                    <button
                      type="button"
                      disabled={shopPage >= totalShopPages}
                      onClick={() =>
                        setShopPage((p) => Math.min(totalShopPages, p + 1))
                      }
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-light-surface-container dark:bg-white/[0.08] disabled:opacity-40 cursor-pointer"
                    >
                      Sau
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}
            </section>

            {/* Per-Link Performance Table (Searchable + Sortable + Paginated) */}
            <section className="liquid-glass-card rounded-2xl p-4 sm:p-5 bg-light-surface-container-lowest/85 dark:bg-[#111B17]/78 border border-light-surface-container-lowest/90 dark:border-white/[0.11] flex flex-col gap-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <Link2 className="w-4 h-4 text-[#EA580C] dark:text-[#FB923C]" />
                  <h2 className="font-headline text-headline-md text-light-on-surface dark:text-white">
                    Số lượt nhấn &ldquo;Copy Link&rdquo; &amp; truy cập từng
                    Link trong Shop
                  </h2>
                  <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-light-surface-container dark:bg-white/[0.08] text-light-on-surface-variant dark:text-[#B4C7BE]">
                    {filteredLinks.length} link
                  </span>
                </div>
                <div className="relative w-full sm:w-64">
                  <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-light-on-surface-variant dark:text-[#9EB5AA]" />
                  <input
                    type="search"
                    value={linkSearch}
                    onChange={(e) => {
                      setLinkSearch(e.target.value);
                      setLinkPage(1);
                    }}
                    placeholder="Tìm theo tên link, domain, shop..."
                    className="w-full pl-8 pr-3 py-1.5 rounded-full bg-light-surface-container/85 dark:bg-white/[0.06] border border-light-outline-variant/50 dark:border-white/[0.10] text-label-sm text-light-on-surface dark:text-white placeholder:text-light-on-surface-variant/70 focus:outline-none focus:ring-2 focus:ring-[#10B981]/50"
                  />
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-body-sm">
                  <thead>
                    <tr className="border-b border-light-outline-variant/40 dark:border-white/[0.10] text-label-sm text-light-on-surface-variant dark:text-[#9EB5AA]">
                      <th className="py-2.5 pr-4">
                        <button
                          type="button"
                          onClick={() => toggleLinkSort("position")}
                          className="cursor-pointer hover:text-light-on-surface dark:hover:text-white"
                        >
                          Link trong Shop
                          <SortIcon
                            active={linkSortKey === "position"}
                            dir={linkSortDir}
                          />
                        </button>
                      </th>
                      <th className="py-2.5 px-3">Shop</th>
                      <th className="py-2.5 px-3 text-right">
                        <button
                          type="button"
                          onClick={() => toggleLinkSort("copyCount")}
                          className="cursor-pointer hover:text-light-on-surface dark:hover:text-white"
                        >
                          Copy Links
                          <SortIcon
                            active={linkSortKey === "copyCount"}
                            dir={linkSortDir}
                          />
                        </button>
                      </th>
                      <th className="py-2.5 px-3 text-right">
                        <button
                          type="button"
                          onClick={() => toggleLinkSort("uniqueCopiers")}
                          className="cursor-pointer hover:text-light-on-surface dark:hover:text-white"
                        >
                          Unique Copiers
                          <SortIcon
                            active={linkSortKey === "uniqueCopiers"}
                            dir={linkSortDir}
                          />
                        </button>
                      </th>
                      <th className="py-2.5 px-3 text-right">
                        <button
                          type="button"
                          onClick={() => toggleLinkSort("clickCount")}
                          className="cursor-pointer hover:text-light-on-surface dark:hover:text-white"
                        >
                          Click Link
                          <SortIcon
                            active={linkSortKey === "clickCount"}
                            dir={linkSortDir}
                          />
                        </button>
                      </th>
                      <th className="py-2.5 pl-3 text-right">
                        <button
                          type="button"
                          onClick={() =>
                            toggleLinkSort("copyRateOfShopVisitorsPct")
                          }
                          className="cursor-pointer hover:text-light-on-surface dark:hover:text-white"
                        >
                          Tỷ lệ Copy / Khách
                          <SortIcon
                            active={linkSortKey === "copyRateOfShopVisitorsPct"}
                            dir={linkSortDir}
                          />
                        </button>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {pagedLinks.length === 0 ? (
                      <tr>
                        <td
                          colSpan={6}
                          className="py-8 text-center text-light-on-surface-variant dark:text-[#9EB5AA]"
                        >
                          Chưa có lượt nhấn Copy Link hoặc Click Link nào.
                        </td>
                      </tr>
                    ) : (
                      pagedLinks.map((link) => {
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
                                  <span className="inline-flex items-center justify-center w-5 h-5 rounded text-[11px] font-bold bg-[#10B981]/12 text-[#047857] dark:text-[#6EE7B7] shrink-0">
                                    #{link.position}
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
                                  className="h-full rounded-full bg-gradient-to-r from-[#EA580C] via-[#F59E0B] to-[#10B981]"
                                  style={{ width: `${barPct}%` }}
                                />
                              </div>
                            </td>
                            <td className="py-2.5 px-3 font-mono text-xs text-light-on-surface-variant dark:text-[#9EB5AA]">
                              {link.shopDomain}
                            </td>
                            <td className="py-2.5 px-3 text-right tabular-nums font-bold text-[#EA580C] dark:text-[#FB923C]">
                              {fmtNum(link.copyCount)}
                            </td>
                            <td className="py-2.5 px-3 text-right tabular-nums font-semibold text-[#0284C7] dark:text-[#38BDF8]">
                              {fmtNum(link.uniqueCopiers)}
                            </td>
                            <td className="py-2.5 px-3 text-right tabular-nums font-medium text-[#7C3AED] dark:text-[#A78BFA]">
                              {fmtNum(link.clickCount)}
                            </td>
                            <td className="py-2.5 pl-3 text-right tabular-nums">
                              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#10B981]/14 dark:bg-[#10B981]/20 text-[#16A34A] dark:text-[#34D399] font-bold text-xs">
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

              {totalLinkPages > 1 && (
                <div className="flex items-center justify-between pt-2 text-xs text-light-on-surface-variant dark:text-[#9EB5AA]">
                  <span>
                    Trang {linkPage} / {totalLinkPages} ({filteredLinks.length}{" "}
                    link)
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      disabled={linkPage <= 1}
                      onClick={() => setLinkPage((p) => Math.max(1, p - 1))}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-light-surface-container dark:bg-white/[0.08] disabled:opacity-40 cursor-pointer"
                    >
                      <ChevronLeft className="w-3.5 h-3.5" />
                      Trước
                    </button>
                    <button
                      type="button"
                      disabled={linkPage >= totalLinkPages}
                      onClick={() =>
                        setLinkPage((p) => Math.min(totalLinkPages, p + 1))
                      }
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-light-surface-container dark:bg-white/[0.08] disabled:opacity-40 cursor-pointer"
                    >
                      Sau
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}
            </section>

            {/* 4-Card Deep Insights Grid: In-App Browser, Devices, Countries, Engagement */}
            <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* In-App Browser */}
              <article className="liquid-glass-card rounded-2xl p-4 sm:p-5 bg-light-surface-container-lowest/85 dark:bg-[#111B17]/78 border border-light-surface-container-lowest/90 dark:border-white/[0.11] flex flex-col gap-3">
                <div className="flex items-center gap-2">
                  <Smartphone className="w-4 h-4 text-[#7C3AED] dark:text-[#A78BFA]" />
                  <h2 className="font-headline text-title-md text-light-on-surface dark:text-white">
                    In-App Browser (TikTok, FB, IG, Zalo)
                  </h2>
                </div>
                <div className="flex flex-col gap-2">
                  {(data?.browsers ?? []).length === 0 ? (
                    <p className="text-body-sm text-light-on-surface-variant dark:text-[#9EB5AA]">
                      Chưa có dữ liệu trình duyệt.
                    </p>
                  ) : (
                    (data?.browsers ?? []).map((b) => (
                      <div
                        key={b.inAppBrowser}
                        className="flex items-center justify-between gap-2 py-1.5 border-b border-light-outline-variant/25 dark:border-white/[0.06] last:border-0 text-body-sm"
                      >
                        <div className="min-w-0">
                          <div className="font-medium text-light-on-surface dark:text-white truncate">
                            {BROWSER_LABELS[b.inAppBrowser] || b.inAppBrowser}
                          </div>
                          <div className="text-[11px] text-light-on-surface-variant dark:text-[#9EB5AA]">
                            <span className="text-[#2563EB] dark:text-[#60A5FA] font-medium">
                              {fmtNum(b.visits)} views
                            </span>{" "}
                            ·{" "}
                            <span className="text-[#EA580C] dark:text-[#FB923C] font-medium">
                              {fmtNum(b.linkCopies)} copy
                            </span>
                          </div>
                        </div>
                        <span className="shrink-0 px-2.5 py-0.5 rounded-full bg-[#10B981]/14 dark:bg-[#10B981]/20 text-[#16A34A] dark:text-[#34D399] font-bold text-xs tabular-nums">
                          {fmtPct(b.copyRatePct)}
                        </span>
                      </div>
                    ))
                  )}
                </div>
              </article>

              {/* Device Types */}
              <article className="liquid-glass-card rounded-2xl p-4 sm:p-5 bg-light-surface-container-lowest/85 dark:bg-[#111B17]/78 border border-light-surface-container-lowest/90 dark:border-white/[0.11] flex flex-col gap-3">
                <div className="flex items-center gap-2">
                  <Monitor className="w-4 h-4 text-[#0284C7] dark:text-[#38BDF8]" />
                  <h2 className="font-headline text-title-md text-light-on-surface dark:text-white">
                    Thiết bị truy cập (Device Types)
                  </h2>
                </div>
                <div className="flex flex-col gap-3">
                  {(data?.devices ?? []).length === 0 ? (
                    <p className="text-body-sm text-light-on-surface-variant dark:text-[#9EB5AA]">
                      Chưa có dữ liệu thiết bị.
                    </p>
                  ) : (
                    (data?.devices ?? []).map((d) => {
                      const sharePct =
                        totalDeviceVisits > 0
                          ? Math.round((d.visits / totalDeviceVisits) * 1000) /
                            10
                          : 0;
                      const isMobile = d.deviceType === "Mobile";
                      const isTablet = d.deviceType === "Tablet";
                      return (
                        <div key={d.deviceType} className="flex flex-col gap-1">
                          <div className="flex items-center justify-between text-body-sm">
                            <span className="inline-flex items-center gap-2 font-medium text-light-on-surface dark:text-white">
                              {isMobile ? (
                                <Smartphone className="w-3.5 h-3.5 text-[#2563EB]" />
                              ) : isTablet ? (
                                <Tablet className="w-3.5 h-3.5 text-[#7C3AED]" />
                              ) : (
                                <Monitor className="w-3.5 h-3.5 text-[#0891B2]" />
                              )}
                              {d.deviceType}
                            </span>
                            <div className="flex items-center gap-2 text-xs tabular-nums">
                              <span className="font-semibold text-[#2563EB] dark:text-[#60A5FA]">
                                {fmtNum(d.visits)} ({sharePct}%)
                              </span>
                              <span className="px-2 py-0.5 rounded-full bg-[#10B981]/14 text-[#16A34A] dark:text-[#34D399] font-semibold">
                                CVR {fmtPct(d.copyRatePct)}
                              </span>
                            </div>
                          </div>
                          <div className="h-2 w-full rounded-full bg-light-surface-container dark:bg-white/[0.08] overflow-hidden">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-[#2563EB] to-[#06B6D4]"
                              style={{ width: `${sharePct}%` }}
                            />
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              </article>

              {/* Countries */}
              <article className="liquid-glass-card rounded-2xl p-4 sm:p-5 bg-light-surface-container-lowest/85 dark:bg-[#111B17]/78 border border-light-surface-container-lowest/90 dark:border-white/[0.11] flex flex-col gap-3">
                <div className="flex items-center gap-2">
                  <Globe className="w-4 h-4 text-[#0891B2] dark:text-[#22D3EE]" />
                  <h2 className="font-headline text-title-md text-light-on-surface dark:text-white">
                    Quốc gia truy cập (Countries)
                  </h2>
                </div>
                <div className="flex flex-col gap-2">
                  {(data?.countries ?? []).length === 0 ? (
                    <p className="text-body-sm text-light-on-surface-variant dark:text-[#9EB5AA]">
                      Chưa có dữ liệu quốc gia (PostHog GeoIP sẽ tự cập nhật khi
                      có traffic public).
                    </p>
                  ) : (
                    (data?.countries ?? []).map((c) => (
                      <div
                        key={`${c.countryCode}-${c.countryName}`}
                        className="flex items-center justify-between gap-2 py-1.5 border-b border-light-outline-variant/25 dark:border-white/[0.06] last:border-0 text-body-sm"
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="px-1.5 py-0.5 rounded bg-light-surface-container dark:bg-white/[0.08] font-mono text-[10px] font-bold text-light-on-surface-variant dark:text-[#B4C7BE]">
                            {c.countryCode}
                          </span>
                          <span className="font-medium text-light-on-surface dark:text-white truncate">
                            {c.countryName}
                          </span>
                        </div>
                        <div className="flex items-center gap-2.5 shrink-0 tabular-nums text-xs">
                          <span className="font-semibold text-[#2563EB] dark:text-[#60A5FA]">
                            {fmtNum(c.visits)} views
                          </span>
                          <span className="font-semibold text-[#EA580C] dark:text-[#FB923C]">
                            {fmtNum(c.linkCopies)} copy
                          </span>
                          <span className="px-2 py-0.5 rounded-full bg-[#10B981]/14 text-[#16A34A] dark:text-[#34D399] font-semibold">
                            {fmtPct(c.copyRatePct)}
                          </span>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </article>

              {/* Other Engagement & Session Quality */}
              <article className="liquid-glass-card rounded-2xl p-4 sm:p-5 bg-light-surface-container-lowest/85 dark:bg-[#111B17]/78 border border-light-surface-container-lowest/90 dark:border-white/[0.11] flex flex-col gap-3">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#16A34A] dark:text-[#34D399]" />
                  <h2 className="font-headline text-title-md text-light-on-surface dark:text-white">
                    Tương tác khác &amp; Chất lượng phiên
                  </h2>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-body-sm">
                  <div className="p-3 rounded-xl bg-light-surface-container/70 dark:bg-white/[0.05]">
                    <div className="flex items-center gap-1.5 text-[11px] text-light-on-surface-variant dark:text-[#9EB5AA]">
                      <Clock className="w-3.5 h-3.5 text-[#0891B2]" />
                      <span>Thời gian TB</span>
                    </div>
                    <div className="font-headline text-xl font-bold text-[#0891B2] dark:text-[#22D3EE] mt-0.5 tabular-nums">
                      {data?.overview.avgTimeSpentSec ?? 0}s
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-light-surface-container/70 dark:bg-white/[0.05]">
                    <div className="flex items-center gap-1.5 text-[11px] text-light-on-surface-variant dark:text-[#9EB5AA]">
                      <ArrowDownToLine className="w-3.5 h-3.5 text-[#7C3AED]" />
                      <span>Cuộn trang TB</span>
                    </div>
                    <div className="font-headline text-xl font-bold text-[#7C3AED] dark:text-[#A78BFA] mt-0.5 tabular-nums">
                      {fmtPct(data?.overview.avgScrollDepthPct ?? 0)}
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-light-surface-container/70 dark:bg-white/[0.05]">
                    <div className="flex items-center gap-1.5 text-[11px] text-light-on-surface-variant dark:text-[#9EB5AA]">
                      <Share2 className="w-3.5 h-3.5 text-[#2563EB]" />
                      <span>Chia sẻ Shop</span>
                    </div>
                    <div className="font-headline text-xl font-bold text-[#2563EB] dark:text-[#60A5FA] mt-0.5 tabular-nums">
                      {fmtNum(data?.overview.totalShares ?? 0)}
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-light-surface-container/70 dark:bg-white/[0.05]">
                    <div className="flex items-center gap-1.5 text-[11px] text-light-on-surface-variant dark:text-[#9EB5AA]">
                      <QrCode className="w-3.5 h-3.5 text-[#16A34A]" />
                      <span>Mở / Tải QR</span>
                    </div>
                    <div className="font-headline text-xl font-bold text-[#16A34A] dark:text-[#34D399] mt-0.5 tabular-nums">
                      {fmtNum(data?.overview.totalQrOpens ?? 0)} /{" "}
                      {fmtNum(data?.overview.totalQrDownloads ?? 0)}
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-light-surface-container/70 dark:bg-white/[0.05]">
                    <div className="flex items-center gap-1.5 text-[11px] text-light-on-surface-variant dark:text-[#9EB5AA]">
                      <Mail className="w-3.5 h-3.5 text-[#EA580C]" />
                      <span>Liên hệ gửi</span>
                    </div>
                    <div className="font-headline text-xl font-bold text-[#EA580C] dark:text-[#FB923C] mt-0.5 tabular-nums">
                      {fmtNum(data?.overview.totalContactSubmits ?? 0)}
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-light-surface-container/70 dark:bg-white/[0.05]">
                    <div className="flex items-center gap-1.5 text-[11px] text-light-on-surface-variant dark:text-[#9EB5AA]">
                      <AlertOctagon className="w-3.5 h-3.5 text-rose-500" />
                      <span>Lỗi Copy</span>
                    </div>
                    <div
                      className={`font-headline text-xl font-bold mt-0.5 tabular-nums ${
                        (data?.overview.totalCopyFailures ?? 0) > 0
                          ? "text-rose-600 dark:text-rose-400"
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
