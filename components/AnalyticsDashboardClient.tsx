"use client";

import {
  ConversionDonutChart,
  ConversionFunnelChart,
  GlassDateRangeDropdown,
  GlassLinkDropdown,
  GlassShopDropdown,
  LinkImpressionPanel,
  PeakHoursChart,
  RetentionCohortPanel,
  ShopEfficiencyBadge,
  SmoothTrendChart,
  TrafficSourceDonut,
  WebVitalsPanel,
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
  ArrowRight,
  ArrowUp,
  ArrowUpDown,
  Award,
  BarChart3,
  Bug,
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
  EyeOff,
  Filter,
  FlaskConical,
  Gauge,
  Globe,
  KeyRound,
  Laptop,
  Layers,
  Link2,
  Loader2,
  Lock,
  Mail,
  MapPin,
  Monitor,
  Moon,
  MousePointerClick,
  PieChart,
  QrCode,
  Radio,
  RefreshCw,
  Repeat,
  Route,
  Search,
  Share2,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Store,
  Sun,
  Tablet,
  Target,
  TrendingUp,
  UserCheck,
  Users,
} from "lucide-react";
import Link from "next/link";
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

type DashboardTab =
  | "overview"
  | "shops_links"
  | "audience"
  | "health"
  | "activity";
type ActivityFilter = "all" | "views" | "engaged" | "actions" | "issues";

const GRANULARITY_OPTIONS: Array<{
  value: AnalyticsGranularity;
  label: string;
}> = [
  { value: "day", label: "Ngày" },
  { value: "week", label: "Tuần" },
  { value: "month", label: "Tháng" },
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

const EVENT_BADGES: Record<
  string,
  { label: string; badgeClass: string; category: ActivityFilter }
> = {
  shop_viewed: {
    label: "Xem Shop",
    badgeClass:
      "bg-[#2563EB]/12 dark:bg-[#3B82F6]/20 text-[#2563EB] dark:text-[#60A5FA]",
    category: "views",
  },
  shop_engaged: {
    label: "Tương tác (Engaged)",
    badgeClass:
      "bg-[#0891B2]/12 dark:bg-[#06B6D4]/20 text-[#0891B2] dark:text-[#22D3EE]",
    category: "engaged",
  },
  store_impression: {
    label: "Hiển thị thẻ",
    badgeClass:
      "bg-[#64748B]/12 dark:bg-[#94A3B8]/20 text-[#475569] dark:text-[#CBD5E1]",
    category: "views",
  },
  store_channel_link_copied: {
    label: "Copy Link",
    badgeClass:
      "bg-[#10B981]/14 dark:bg-[#10B981]/20 text-[#047857] dark:text-[#6EE7B7]",
    category: "actions",
  },
  store_channel_clicked: {
    label: "Click Link",
    badgeClass:
      "bg-[#EA580C]/12 dark:bg-[#F97316]/20 text-[#EA580C] dark:text-[#FB923C]",
    category: "actions",
  },
  profile_shared: {
    label: "Chia sẻ Shop",
    badgeClass:
      "bg-[#7C3AED]/12 dark:bg-[#8B5CF6]/20 text-[#7C3AED] dark:text-[#A78BFA]",
    category: "actions",
  },
  qr_code_opened: {
    label: "Mở mã QR",
    badgeClass:
      "bg-[#16A34A]/12 dark:bg-[#10B981]/20 text-[#16A34A] dark:text-[#34D399]",
    category: "actions",
  },
  qr_code_downloaded: {
    label: "Tải mã QR",
    badgeClass:
      "bg-[#16A34A]/12 dark:bg-[#10B981]/20 text-[#16A34A] dark:text-[#34D399]",
    category: "actions",
  },
  profile_domain_copied: {
    label: "Copy Domain",
    badgeClass:
      "bg-[#0284C7]/12 dark:bg-[#0EA5E9]/20 text-[#0284C7] dark:text-[#38BDF8]",
    category: "actions",
  },
  contact_email_clicked: {
    label: "Mở Email liên hệ",
    badgeClass:
      "bg-[#10B981]/14 dark:bg-[#10B981]/20 text-[#047857] dark:text-[#6EE7B7]",
    category: "actions",
  },
  theme_toggled: {
    label: "Đổi Theme",
    badgeClass:
      "bg-light-surface-container dark:bg-white/[0.10] text-light-on-surface-variant dark:text-[#B4C7BE]",
    category: "engaged",
  },
  store_channel_link_copy_failed: {
    label: "Lỗi Copy Link",
    badgeClass:
      "bg-rose-500/14 dark:bg-rose-500/20 text-rose-600 dark:text-rose-300",
    category: "issues",
  },
  $exception: {
    label: "Exception",
    badgeClass:
      "bg-rose-500/14 dark:bg-rose-500/20 text-rose-600 dark:text-rose-300",
    category: "issues",
  },
  $dead_click: {
    label: "Dead Click",
    badgeClass:
      "bg-amber-500/14 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300",
    category: "issues",
  },
  $rageclick: {
    label: "Rage Click",
    badgeClass:
      "bg-rose-500/14 dark:bg-rose-500/20 text-rose-600 dark:text-rose-300",
    category: "issues",
  },
};

const PAGE_SIZE = 10;

type ShopSortKey =
  | "efficiencyScore"
  | "linkCopies"
  | "visits"
  | "uniqueVisitors"
  | "engagedRatePct"
  | "linkClicks"
  | "copyRatePct";
type LinkSortKey =
  | "impressions"
  | "copyCount"
  | "uniqueCopiers"
  | "clickCount"
  | "viewToCopyRatePct"
  | "viewToClickRatePct"
  | "scrollReachPct"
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

const SESSION_KEY_STORAGE = "mintify-analytics-key";
const sessionKeyListeners = new Set<() => void>();

function subscribeSessionKey(callback: () => void) {
  sessionKeyListeners.add(callback);
  return () => {
    sessionKeyListeners.delete(callback);
  };
}

function getSessionKeySnapshot(): string {
  try {
    return (sessionStorage.getItem(SESSION_KEY_STORAGE) || "").trim();
  } catch {
    return "";
  }
}

function getSessionKeyServerSnapshot(): string {
  return "";
}

function writeSessionKey(value: string | null) {
  try {
    if (value) {
      sessionStorage.setItem(SESSION_KEY_STORAGE, value);
    } else {
      sessionStorage.removeItem(SESSION_KEY_STORAGE);
    }
  } catch {
    // Ignore storage errors
  }
  for (const listener of sessionKeyListeners) {
    listener();
  }
}

function fmtDuration(sec: number): string {
  if (!Number.isFinite(sec) || sec <= 0) return "0s";
  if (sec < 60) return `${Math.round(sec)}s`;
  const m = Math.floor(sec / 60);
  const s = Math.round(sec % 60);
  return s > 0 ? `${m}p ${s}s` : `${m}p`;
}

function fmtVnTimestamp(iso: string): string {
  if (!iso) return "--";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return new Intl.DateTimeFormat("vi-VN", {
    timeZone: "Asia/Ho_Chi_Minh",
    day: "2-digit",
    month: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(d);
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

function escapeCsvCell(value: string | number | null | undefined): string {
  if (typeof value === "number") {
    return Number.isFinite(value) ? String(value) : "";
  }
  let s = String(value ?? "");
  // Neutralize spreadsheet formula injection (=, +, -, @, tab, CR) on untrusted string fields
  if (/^\s*[=+\-@\t\r]/.test(s)) {
    s = `'${s}`;
  }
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
  lines.push(`Bounce Rate (%),${data.overview.bounceRatePct}`);
  lines.push(`Avg Session Duration (s),${data.overview.avgSessionDurationSec}`);
  lines.push(`Engaged Visitors,${data.overview.uniqueEngagedVisitors}`);
  lines.push(`Engaged Rate (%),${data.overview.engagedVisitorRate}`);
  lines.push(`Total Copy Links,${data.overview.totalLinkCopies}`);
  lines.push(`Unique Copiers,${data.overview.uniqueLinkCopiers}`);
  lines.push(`Conversion Rate (%),${data.overview.copyLinkVisitorRate}`);
  lines.push(`Direct Link Clicks,${data.overview.totalLinkClicks}`);
  lines.push(`Total Link Impressions,${data.overview.totalLinkImpressions}`);
  lines.push(`View-to-Copy Rate (%),${data.overview.viewToCopyRatePct ?? ""}`);
  lines.push(
    `View-to-Click Rate (%),${data.overview.viewToClickRatePct ?? ""}`,
  );
  lines.push(`Exceptions,${data.overview.totalExceptions}`);
  lines.push(`Dead Clicks,${data.overview.totalDeadClicks}`);
  lines.push(`LCP p75 (ms),${data.webVitals.lcp.p75 ?? ""}`);
  lines.push(`FCP p75 (ms),${data.webVitals.fcp.p75 ?? ""}`);
  lines.push(`INP p75 (ms),${data.webVitals.inp.p75 ?? ""}`);
  lines.push(`CLS p75,${data.webVitals.cls.p75 ?? ""}`);
  lines.push("");
  lines.push(
    "KENH TRAFFIC (CHANNELS),Sessions,Bounces,Bounce Rate (%),Avg Duration (s),Pageviews",
  );
  for (const c of data.channels) {
    lines.push(
      [
        c.channel,
        c.sessions,
        c.bounces,
        c.bounceRatePct,
        c.avgDurationSec,
        c.pageviews,
      ]
        .map(escapeCsvCell)
        .join(","),
    );
  }
  lines.push("");
  lines.push(
    "BANG XEP HANG SHOP,Domain,Efficiency Score,Raw Score,Confidence,Views,Visitors,Engaged (%),Sessions,Copy Links,Unique Copiers,Copy Rate (%),Click Links,Click Rate (%),Avg Dwell (s)",
  );
  for (const s of data.shops) {
    lines.push(
      [
        s.shopName,
        s.shopDomain,
        s.efficiencyScore,
        s.efficiency.rawScore,
        s.efficiency.confidence,
        s.visits,
        s.uniqueVisitors,
        s.engagedRatePct,
        s.sessions,
        s.linkCopies,
        s.uniqueCopiers,
        s.copyRatePct,
        s.linkClicks,
        s.clickRatePct,
        s.avgTimeSpentSec,
      ]
        .map(escapeCsvCell)
        .join(","),
    );
  }
  lines.push("");
  lines.push(
    "CHI TIET TUNG LINK,Shop,Link Domain,URL,Category,Vi tri,Impressions,Unique Impressions,Scroll Reach (%),Copy Links,Unique Copiers,Click Links,View-to-Copy (%),View-to-Click (%),Ty le Copy / Khach (%),Avg Time to Copy (s)",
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
        l.impressions,
        l.uniqueImpressions,
        l.scrollReachPct ?? "",
        l.copyCount,
        l.uniqueCopiers,
        l.clickCount,
        l.viewToCopyRatePct ?? "",
        l.viewToClickRatePct ?? "",
        l.copyRateOfShopVisitorsPct,
        l.avgTimeToCopySec,
      ]
        .map(escapeCsvCell)
        .join(","),
    );
  }
  lines.push("");
  lines.push("THANH PHO / TINH,Quoc gia,Views,Visitors,Copy Links,CVR (%)");
  for (const city of data.cities) {
    lines.push(
      [
        city.cityName,
        city.countryName,
        city.visits,
        city.uniqueVisitors,
        city.linkCopies,
        city.copyRatePct,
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
  a.download = `biostore-analytics-${data.dateRange.startDate}_to_${data.dateRange.endDate}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

type AuthState = "locked" | "verifying" | "authenticated";

export interface AnalyticsDashboardClientProps {
  initialRequiresAuth?: boolean;
  authMisconfigured?: boolean;
}

export function AnalyticsDashboardClient({
  initialRequiresAuth = false,
  authMisconfigured = false,
}: AnalyticsDashboardClientProps) {
  const isDark = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getThemeServerSnapshot,
  );

  const [activeTab, setActiveTab] = useState<DashboardTab>("overview");
  const [geoMode, setGeoMode] = useState<"countries" | "cities">("cities");
  const [techMode, setTechMode] = useState<"browsers" | "os">("browsers");
  const [activityFilter, setActivityFilter] = useState<ActivityFilter>("all");

  const [granularity, setGranularity] = useState<AnalyticsGranularity>("day");
  const [preset, setPreset] = useState<AnalyticsDatePreset>("this_month");
  const [customFrom, setCustomFrom] = useState("");
  const [customTo, setCustomTo] = useState("");
  const [selectedShop, setSelectedShop] = useState<string>("all");
  const [selectedLink, setSelectedLink] = useState<string>("all");
  const [excludeDev, setExcludeDev] = useState<boolean>(true);

  const [linkSearch, setLinkSearch] = useState("");
  const [shopSortKey, setShopSortKey] =
    useState<ShopSortKey>("efficiencyScore");
  const [shopSortDir, setShopSortDir] = useState<"asc" | "desc">("desc");
  const [shopPage, setShopPage] = useState(1);

  const [linkSortKey, setLinkSortKey] = useState<LinkSortKey>("copyCount");
  const [linkSortDir, setLinkSortDir] = useState<"asc" | "desc">("desc");
  const [linkPage, setLinkPage] = useState(1);

  const savedSessionKey = useSyncExternalStore(
    subscribeSessionKey,
    getSessionKeySnapshot,
    getSessionKeyServerSnapshot,
  );

  const [requiresAuth, setRequiresAuth] = useState<boolean>(
    initialRequiresAuth || authMisconfigured,
  );
  const [authState, setAuthState] = useState<AuthState>(
    initialRequiresAuth || authMisconfigured ? "locked" : "authenticated",
  );
  const [accessKey, setAccessKey] = useState("");
  const [showAccessKey, setShowAccessKey] = useState(false);
  const [submittedKey, setSubmittedKey] = useState<string | null>(null);
  const [refreshTick, setRefreshTick] = useState(0);
  const [forceFresh, setForceFresh] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const manualAuthAttemptRef = useRef(false);
  const isAuthenticatedRef = useRef(!initialRequiresAuth && !authMisconfigured);

  const effectiveKey = (submittedKey ?? savedSessionKey).trim();

  const [data, setData] = useState<AnalyticsDashboardResponse | null>(null);
  const [loading, setLoading] = useState(
    !initialRequiresAuth && !authMisconfigured,
  );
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
    if (authMisconfigured) return;
    if (requiresAuth && !effectiveKey) return;

    let active = true;
    const controller = new AbortController();

    const run = async () => {
      const keyToUse = effectiveKey;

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
      if (selectedLink && selectedLink !== "all") {
        params.set("link", selectedLink);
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
          writeSessionKey(null);
          isAuthenticatedRef.current = false;
          setRequiresAuth(true);
          setAuthState("locked");
          setSubmittedKey(null);
          setData(null);
          setAuthError(
            manualAuthAttemptRef.current
              ? "Mã truy cập không đúng. Vui lòng thử lại."
              : null,
          );
          manualAuthAttemptRef.current = false;
          setError(null);
          setLoading(false);
          return;
        }

        if (!res.ok) {
          const errMsg =
            body.error || `Không thể tải dữ liệu (HTTP ${res.status})`;
          if (!isAuthenticatedRef.current) {
            if (res.status === 429 || res.status === 503) {
              writeSessionKey(null);
            }
            setAuthState("locked");
            setSubmittedKey("");
            setAuthError(errMsg);
            manualAuthAttemptRef.current = false;
          } else {
            setError(errMsg);
          }
          setLoading(false);
          return;
        }

        if (keyToUse) {
          writeSessionKey(keyToUse);
        }
        manualAuthAttemptRef.current = false;
        isAuthenticatedRef.current = true;
        setAuthState("authenticated");
        setAuthError(null);
        setError(null);
        setData(body as AnalyticsDashboardResponse);
        setLoading(false);
      } catch (err) {
        if (!active) return;
        if (err instanceof Error && err.name === "AbortError") return;
        if (!isAuthenticatedRef.current) {
          setAuthState("locked");
          setSubmittedKey("");
          setAuthError("Lỗi kết nối máy chủ. Vui lòng thử lại.");
          manualAuthAttemptRef.current = false;
        } else {
          setError("Lỗi kết nối khi gọi /api/analytics.");
        }
        setLoading(false);
      }
    };

    void run();
    return () => {
      active = false;
      controller.abort();
    };
  }, [
    authMisconfigured,
    requiresAuth,
    effectiveKey,
    preset,
    granularity,
    customFrom,
    customTo,
    selectedShop,
    selectedLink,
    excludeDev,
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
    if (authMisconfigured) return;
    const cleaned = accessKey.trim();
    if (!cleaned) {
      setAuthError("Vui lòng nhập mã truy cập.");
      return;
    }
    manualAuthAttemptRef.current = true;
    setAuthError(null);
    setAuthState("verifying");
    setLoading(true);
    setForceFresh(false);
    setSubmittedKey(cleaned);
    setRefreshTick((t) => t + 1);
  };

  const handleLockDashboard = () => {
    writeSessionKey(null);
    isAuthenticatedRef.current = false;
    manualAuthAttemptRef.current = false;
    setSubmittedKey(null);
    setAccessKey("");
    setShowAccessKey(false);
    setAuthError(null);
    setError(null);
    setData(null);
    setLoading(false);
    setAuthState("locked");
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
    list.sort((a: ShopStatRow, b: ShopStatRow) => {
      const diff = (a[shopSortKey] - b[shopSortKey]) * mult;
      if (diff !== 0) return diff;
      // Tie-breaker: higher proven visitor volume first
      return b.uniqueVisitors - a.uniqueVisitors;
    });
    return list;
  }, [data, shopSortKey, shopSortDir]);

  const topEfficientShop = useMemo(() => {
    const list = data?.shops ?? [];
    if (list.length === 0) return null;
    const reliable = list.filter((s) => s.efficiency.confidence !== "low");
    const pool = reliable.length > 0 ? reliable : list;
    return pool.reduce((best, cur) => {
      if (cur.efficiencyScore !== best.efficiencyScore) {
        return cur.efficiencyScore > best.efficiencyScore ? cur : best;
      }
      return cur.uniqueVisitors > best.uniqueVisitors ? cur : best;
    }, pool[0]);
  }, [data]);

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
    matched.sort((a: LinkStatRow, b: LinkStatRow) => {
      const valA = a[linkSortKey];
      const valB = b[linkSortKey];
      if (valA === null && valB === null) return b.copyCount - a.copyCount;
      if (valA === null) return 1;
      if (valB === null) return -1;
      const diff = (valA - valB) * mult;
      if (diff !== 0) return diff;
      return b.copyCount - a.copyCount;
    });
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

  const totalIssuesCount =
    (data?.overview.totalExceptions ?? 0) +
    (data?.overview.totalDeadClicks ?? 0) +
    (data?.overview.totalRageClicks ?? 0) +
    (data?.overview.totalCopyFailures ?? 0);

  const filteredLiveEvents = useMemo(() => {
    const list = data?.liveEvents ?? [];
    if (activityFilter === "all") return list;
    return list.filter((ev) => {
      const meta = EVENT_BADGES[ev.event];
      return meta?.category === activityFilter;
    });
  }, [data, activityFilter]);

  const isFirstLoad = loading && !data;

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

  const handleSelectPreset = (
    nextPreset: Exclude<AnalyticsDatePreset, "custom">,
  ) => {
    setLoading(true);
    setForceFresh(false);
    setPreset(nextPreset);
    if (
      nextPreset === "today" ||
      nextPreset === "yesterday" ||
      nextPreset === "7d" ||
      nextPreset === "this_week"
    ) {
      setGranularity("day");
    } else if (
      (nextPreset === "30d" || nextPreset === "this_month") &&
      granularity === "month"
    ) {
      setGranularity("day");
    } else if (nextPreset === "12m" && granularity === "day") {
      setGranularity("month");
    }
  };

  const lcpP75 = data?.webVitals.lcp.p75 ?? null;
  const lcpBadge =
    lcpP75 === null
      ? {
          text: "--",
          color: "text-light-on-surface-variant dark:text-[#9EB5AA]",
        }
      : lcpP75 <= 2500
        ? {
            text: `${(lcpP75 / 1000).toFixed(2)}s`,
            color: "text-[#16A34A] dark:text-[#34D399]",
          }
        : lcpP75 <= 4000
          ? {
              text: `${(lcpP75 / 1000).toFixed(2)}s`,
              color: "text-[#D97706] dark:text-[#FBBF24]",
            }
          : {
              text: `${(lcpP75 / 1000).toFixed(2)}s`,
              color: "text-rose-600 dark:text-rose-400",
            };

  const tabs: Array<{
    id: DashboardTab;
    label: string;
    icon: React.ReactNode;
    badge?: string | number;
    badgeTone?: "default" | "alert" | "live";
  }> = [
    {
      id: "overview",
      label: "Tổng quan",
      icon: <BarChart3 className="w-3.5 h-3.5" />,
    },
    {
      id: "shops_links",
      label: "Shop & Links",
      icon: <Store className="w-3.5 h-3.5" />,
      badge: data ? `${data.shops.length}/${data.links.length}` : undefined,
    },
    {
      id: "audience",
      label: "Traffic & Khán giả",
      icon: <Globe className="w-3.5 h-3.5" />,
      badge: data?.channels.length ? data.channels.length : undefined,
    },
    {
      id: "health",
      label: "Hiệu năng & Lỗi",
      icon: <Gauge className="w-3.5 h-3.5" />,
      badge: totalIssuesCount > 0 ? totalIssuesCount : undefined,
      badgeTone: totalIssuesCount > 0 ? "alert" : "default",
    },
    {
      id: "activity",
      label: "Hoạt động",
      icon: <Radio className="w-3.5 h-3.5" />,
      badge: data?.liveEvents.length || undefined,
      badgeTone: (data?.realtime.active30m ?? 0) > 0 ? "live" : "default",
    },
  ];

  const posthogBase = data?.posthogAppUrl || "https://us.posthog.com";
  const isAuthenticated = authState === "authenticated";
  const isVerifyingAuth =
    authState === "verifying" ||
    (authState === "locked" && !authMisconfigured && Boolean(effectiveKey));
  const isRefreshing = loading && Boolean(data);

  if (!isAuthenticated) {
    return (
      <div className="relative min-h-[100dvh] w-full flex flex-col items-center justify-center px-4 sm:px-6 py-8 pb-[max(2.5rem,env(safe-area-inset-bottom))] overflow-x-hidden">
        {/* Ambient Liquid Glass Background */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 bg-[#EFF7F1] dark:bg-[#070D0B]"
        >
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_#9FFDD3_0%,_#E5F4EC_45%,_#F6FBF5_100%)] dark:bg-[radial-gradient(ellipse_at_top_left,_#0A3B2C_0%,_#091411_48%,_#050A08_100%)]" />
          <div className="hidden dark:block absolute -top-24 -left-24 w-[440px] h-[440px] rounded-full bg-[#10B981]/18 blur-[125px]" />
          <div className="hidden dark:block absolute top-1/3 -right-28 w-[400px] h-[400px] rounded-full bg-[#3B82F6]/14 blur-[125px]" />
          <div className="hidden dark:block absolute -bottom-28 left-1/4 w-[380px] h-[380px] rounded-full bg-[#047857]/20 blur-[120px]" />
        </div>

        {/* Centered Liquid Glass Auth Shell (aligned with Home Gateway) */}
        <main className="relative z-10 w-full max-w-[460px] flex flex-col gap-5">
          {/* Compact Top Utility Row: Back + Theme Toggle */}
          <div className="flex items-center justify-between gap-2 px-0.5">
            <Link
              href="/"
              aria-label="Quay lại trang chủ"
              className="liquid-glass-pill inline-flex items-center gap-1.5 px-3 h-9 rounded-full bg-light-surface-container-lowest/55 dark:bg-[#111B17]/55 border border-light-surface-container-lowest/70 dark:border-white/[0.09] text-label-sm text-light-on-surface-variant/75 dark:text-[#A4B9AE]/75 hover:text-light-on-surface dark:hover:text-[#F2F8F5] hover:bg-light-surface-container-lowest/80 dark:hover:bg-[#182621]/80 active:scale-95 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary touch-manipulation whitespace-nowrap"
            >
              <ArrowLeft className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Quay lại</span>
            </Link>

            <button
              type="button"
              onClick={handleToggleTheme}
              title={
                isDark
                  ? "Chuyển sang giao diện sáng"
                  : "Chuyển sang giao diện tối"
              }
              aria-label={
                isDark
                  ? "Chuyển sang giao diện sáng"
                  : "Chuyển sang giao diện tối"
              }
              aria-pressed={isDark}
              className="liquid-glass-pill inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container-lowest/55 dark:bg-[#111B17]/55 border border-light-surface-container-lowest/70 dark:border-white/[0.09] text-light-on-surface-variant/75 dark:text-[#A4B9AE]/75 hover:text-light-on-surface dark:hover:text-[#F2F8F5] hover:bg-light-surface-container-lowest/80 dark:hover:bg-[#182621]/80 active:scale-95 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary touch-manipulation cursor-pointer"
            >
              {isDark ? (
                <Sun className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Moon className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
          </div>

          <section
            aria-labelledby="analytics-auth-heading"
            className="liquid-glass-card w-full p-6 sm:p-8 rounded-3xl bg-light-surface-container-lowest/90 dark:bg-[#0E1815]/88 border border-light-surface-container-lowest dark:border-white/[0.14] shadow-xl flex flex-col gap-6"
          >
            {/* Centered Identity */}
            <div className="flex flex-col items-center text-center gap-3.5 pt-1">
              <div className="relative flex items-center justify-center">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 scale-125 rounded-full bg-[#10B981]/25 dark:bg-[#34D399]/22 blur-xl pointer-events-none"
                />
                <div className="relative w-14 h-14 rounded-2xl bg-gradient-to-br from-[#059669] to-[#047857] dark:from-[#10B981] dark:to-[#059669] flex items-center justify-center text-white dark:text-[#042419] shadow-md ring-1 ring-white/40 dark:ring-white/20">
                  <ShieldCheck className="w-7 h-7" aria-hidden="true" />
                </div>
              </div>

              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-light-surface-container/85 dark:bg-white/[0.06] border border-light-outline-variant/45 dark:border-white/[0.10] text-light-on-surface-variant dark:text-[#A8BEB3] text-[11px] font-medium">
                <BarChart3
                  className="w-3.5 h-3.5 text-[#059669] dark:text-[#34D399] shrink-0"
                  aria-hidden="true"
                />
                <span>Bio Analytics</span>
              </div>

              <div className="flex flex-col gap-1.5 max-w-85">
                <h1
                  id="analytics-auth-heading"
                  className="font-headline text-[24px] leading-7.5 sm:text-[26px] sm:leading-[32px] font-bold tracking-[-0.3px] text-light-on-surface dark:text-[#F2F8F5]"
                >
                  Xác thực Dashboard
                </h1>
                <p className="font-body text-body-md text-light-on-surface-variant dark:text-[#9FB6AA] leading-relaxed text-pretty">
                  Nhập mã truy cập quản trị để xem thống kê traffic, chuyển đổi
                  và hiệu năng.
                </p>
              </div>
            </div>

            {authMisconfigured ? (
              <div
                role="alert"
                className="flex items-start gap-2.5 rounded-2xl bg-amber-50/90 dark:bg-amber-950/35 border border-amber-300/70 dark:border-amber-500/30 p-4 text-body-sm text-amber-800 dark:text-amber-200"
              >
                <AlertTriangle
                  className="w-4 h-4 shrink-0 mt-0.5 text-amber-600 dark:text-amber-400"
                  aria-hidden="true"
                />
                <span>
                  Biến môi trường <code>ANALYTICS_ACCESS_KEY</code> chưa được
                  cấu hình trên production nên trang thống kê đang được khóa an
                  toàn.
                </span>
              </div>
            ) : (
              <form
                onSubmit={handleAuthSubmit}
                className="flex flex-col gap-2.5"
                noValidate
              >
                <div className="flex items-center justify-between px-0.5">
                  <label
                    htmlFor="analytics-access-key-input"
                    className="text-label-sm font-semibold text-light-on-surface dark:text-[#D9E8E0]"
                  >
                    Mã truy cập
                  </label>
                  <span className="text-[11px] text-light-on-surface-variant/75 dark:text-[#86A094]">
                    Lưu theo phiên trình duyệt
                  </span>
                </div>

                {/* Inline Input + Button on the Same Row */}
                <div className="flex items-center gap-2.5">
                  <div className="relative flex-1 min-w-0">
                    <KeyRound
                      className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-light-outline dark:text-dark-outline"
                      aria-hidden="true"
                    />
                    <input
                      id="analytics-access-key-input"
                      type={showAccessKey ? "text" : "password"}
                      autoFocus
                      autoComplete="current-password"
                      disabled={isVerifyingAuth}
                      value={accessKey}
                      onChange={(e) => {
                        setAccessKey(e.target.value);
                        if (authError) setAuthError(null);
                      }}
                      placeholder="Nhập mã truy cập..."
                      className="w-full pl-10 pr-10 py-3 min-h-[48px] rounded-2xl bg-light-surface-container-low/90 dark:bg-[#15221E] border border-light-outline-variant/70 dark:border-white/[0.13] text-body-md text-light-on-surface dark:text-[#F2F8F5] placeholder:text-light-outline/80 dark:placeholder:text-[#7A9287] focus:outline-none focus:border-[#10B981]/70 focus:ring-4 focus:ring-[#10B981]/15 transition-all disabled:opacity-60"
                    />
                    <button
                      type="button"
                      onClick={() => setShowAccessKey((prev) => !prev)}
                      disabled={isVerifyingAuth}
                      aria-label={
                        showAccessKey ? "Ẩn mã truy cập" : "Hiện mã truy cập"
                      }
                      title={
                        showAccessKey ? "Ẩn mã truy cập" : "Hiện mã truy cập"
                      }
                      className="absolute right-2 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-8 h-8 rounded-xl text-light-outline dark:text-[#86A094] hover:text-light-on-surface dark:hover:text-[#E5F2EC] hover:bg-light-surface-container/80 dark:hover:bg-white/[0.06] transition-colors cursor-pointer disabled:opacity-50"
                    >
                      {showAccessKey ? (
                        <EyeOff className="w-4 h-4" aria-hidden="true" />
                      ) : (
                        <Eye className="w-4 h-4" aria-hidden="true" />
                      )}
                    </button>
                  </div>

                  <button
                    type="submit"
                    disabled={isVerifyingAuth}
                    className="shrink-0 inline-flex items-center justify-center gap-1.5 px-5 min-h-[48px] rounded-2xl bg-light-primary dark:bg-[#10B981] text-light-on-primary dark:text-[#042419] font-semibold hover:opacity-92 active:scale-[0.98] shadow-sm transition-all text-label-lg whitespace-nowrap touch-manipulation cursor-pointer disabled:opacity-60"
                  >
                    {isVerifyingAuth ? (
                      <>
                        <Loader2
                          className="w-4 h-4 animate-spin"
                          aria-hidden="true"
                        />
                        <span>Đang mở…</span>
                      </>
                    ) : (
                      <>
                        <span>Mở khóa</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </>
                    )}
                  </button>
                </div>

                {authError && (
                  <div
                    role="alert"
                    className="mt-0.5 flex items-start gap-2 rounded-xl bg-light-error/10 dark:bg-dark-error/12 border border-light-error/25 dark:border-dark-error/25 px-3.5 py-2.5 text-body-sm text-light-error dark:text-dark-error"
                  >
                    <AlertTriangle
                      className="w-4 h-4 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{authError}</span>
                  </div>
                )}
              </form>
            )}
          </section>
        </main>
      </div>
    );
  }

  return (
    <div className="relative min-h-[100dvh] w-full px-4 sm:px-6 py-5 sm:py-6 overflow-x-hidden">
      {/* Ambient Liquid Glass Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-[#EFF7F1] dark:bg-[#070D0B]"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_#9FFDD3_0%,_#E5F4EC_45%,_#F6FBF5_100%)] dark:bg-[radial-gradient(ellipse_at_top_left,_#0A3B2C_0%,_#091411_48%,_#050A08_100%)]" />
        <div className="hidden dark:block absolute -top-24 -left-24 w-[440px] h-[440px] rounded-full bg-[#10B981]/18 blur-[125px]" />
        <div className="hidden dark:block absolute top-1/3 -right-28 w-[400px] h-[400px] rounded-full bg-[#3B82F6]/14 blur-[125px]" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto flex flex-col gap-4 sm:gap-5">
        {/* Unified Top Header + Divider + Segmented Tabs & Selectors */}
        <header className="relative z-30 liquid-glass-card rounded-3xl p-4 sm:p-5 bg-light-surface-container-lowest/85 dark:bg-[#111B17]/82 border border-light-surface-container-lowest/90 dark:border-white/[0.12] flex flex-col gap-3.5">
          {/* Top Row: Brand, Status & Compact Action Controls */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <Link
                href="/"
                className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container/90 dark:bg-white/[0.07] border border-light-outline-variant/35 dark:border-white/[0.08] text-light-on-surface-variant dark:text-[#B4C7BE] hover:text-light-on-surface dark:hover:text-white hover:bg-light-surface-container-high dark:hover:bg-white/[0.12] active:scale-95 transition-all shrink-0"
                aria-label="Quay lại trang chủ"
                title="Quay lại trang chủ"
              >
                <ArrowLeft className="w-4 h-4" />
              </Link>

              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#059669] to-[#047857] dark:from-[#10B981] dark:to-[#059669] flex items-center justify-center text-white dark:text-[#042419] shadow-xs shrink-0">
                <BarChart3 className="w-5 h-5" />
              </div>

              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="font-headline text-xl sm:text-[22px] leading-tight font-bold tracking-tight text-light-on-surface dark:text-[#F2F8F5]">
                    Bio Analytics
                  </h1>
                  {data?.configured && (
                    <span
                      className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#2563EB]/12 dark:bg-[#3B82F6]/18 text-[#2563EB] dark:text-[#60A5FA]"
                      title={`5 phút qua: ${data.realtime.active5m} · 30 phút qua: ${data.realtime.active30m} · 24 giờ qua: ${data.realtime.active24h}`}
                    >
                      <span
                        className={`w-2 h-2 rounded-full ${
                          data.realtime.active30m > 0
                            ? "bg-[#10B981] animate-pulse"
                            : "bg-[#60A5FA]/70"
                        }`}
                      />
                      {data.realtime.active30m > 0
                        ? `${data.realtime.active30m} online (30p)`
                        : `${fmtNum(data.realtime.active24h)} khách / 24h`}
                    </span>
                  )}
                  {isRefreshing && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-[#10B981]/12 dark:bg-[#10B981]/18 text-[#047857] dark:text-[#6EE7B7]">
                      <Loader2 className="w-3 h-3 animate-spin" />
                      Đang cập nhật…
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 mt-0.5 text-xs text-light-on-surface-variant dark:text-[#9EB5AA]">
                  {data?.dateRange ? (
                    <span className="inline-flex items-center gap-1 font-mono">
                      <CalendarRange className="w-3.5 h-3.5 opacity-70" />
                      {data.dateRange.startDate} → {data.dateRange.endDate}
                    </span>
                  ) : (
                    <span>Traffic, Chuyển đổi &amp; Web Vitals</span>
                  )}
                  <span aria-hidden="true" className="opacity-40">
                    ·
                  </span>
                  <span className="inline-flex items-center gap-1 font-medium text-[#047857] dark:text-[#6EE7B7]">
                    <Clock className="w-3 h-3" />
                    GMT+7
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <button
                type="button"
                onClick={handleToggleTheme}
                title={
                  isDark
                    ? "Chuyển sang giao diện sáng"
                    : "Chuyển sang giao diện tối"
                }
                aria-label={
                  isDark
                    ? "Chuyển sang giao diện sáng"
                    : "Chuyển sang giao diện tối"
                }
                className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container/90 dark:bg-white/[0.07] border border-light-outline-variant/35 dark:border-white/[0.08] text-light-on-surface-variant dark:text-[#B4C7BE] hover:text-light-on-surface dark:hover:text-white hover:bg-light-surface-container-high dark:hover:bg-white/[0.12] active:scale-95 transition-all cursor-pointer"
              >
                {isDark ? (
                  <Sun className="w-4 h-4" />
                ) : (
                  <Moon className="w-4 h-4" />
                )}
              </button>

              <button
                type="button"
                onClick={() => {
                  setLoading(true);
                  setForceFresh(false);
                  setExcludeDev((prev) => !prev);
                }}
                title={
                  excludeDev
                    ? "Đang lọc: Chỉ Production (nhấn để gồm cả Localhost)"
                    : "Đang gồm Localhost (nhấn để chỉ xem Production)"
                }
                aria-label={
                  excludeDev
                    ? "Chỉ Production — nhấn để gồm Localhost"
                    : "Gồm Localhost — nhấn để chỉ xem Production"
                }
                className={`inline-flex items-center justify-center w-9 h-9 rounded-full active:scale-95 transition-all cursor-pointer border ${
                  excludeDev
                    ? "bg-light-surface-container/90 dark:bg-white/[0.07] border-light-outline-variant/35 dark:border-white/[0.08] text-light-on-surface-variant dark:text-[#B4C7BE] hover:text-light-on-surface dark:hover:text-white hover:bg-light-surface-container-high dark:hover:bg-white/[0.12]"
                    : "bg-amber-500/15 dark:bg-amber-500/20 border-amber-500/35 text-amber-700 dark:text-amber-300"
                }`}
              >
                <FlaskConical className="w-4 h-4" />
              </button>

              {data?.posthogAppUrl && (
                <a
                  href={data.posthogAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Mở PostHog"
                  aria-label="Mở PostHog"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container/90 dark:bg-white/[0.07] border border-light-outline-variant/35 dark:border-white/[0.08] text-light-on-surface-variant dark:text-[#B4C7BE] hover:text-light-on-surface dark:hover:text-white hover:bg-light-surface-container-high dark:hover:bg-white/[0.12] active:scale-95 transition-all"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}

              {data?.configured && (
                <button
                  type="button"
                  onClick={() => downloadAnalyticsCsv(data)}
                  title="Tải xuống báo cáo CSV"
                  aria-label="Tải xuống báo cáo CSV"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container/90 dark:bg-white/[0.07] border border-light-outline-variant/35 dark:border-white/[0.08] text-light-on-surface-variant dark:text-[#B4C7BE] hover:text-light-on-surface dark:hover:text-white hover:bg-light-surface-container-high dark:hover:bg-white/[0.12] active:scale-95 transition-all cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                </button>
              )}

              <button
                type="button"
                onClick={handleRefresh}
                disabled={loading}
                title="Làm mới dữ liệu"
                aria-label="Làm mới dữ liệu"
                className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container/90 dark:bg-white/[0.07] border border-light-outline-variant/35 dark:border-white/[0.08] text-light-on-surface-variant dark:text-[#B4C7BE] hover:text-light-on-surface dark:hover:text-white hover:bg-light-surface-container-high dark:hover:bg-white/[0.12] active:scale-95 transition-all cursor-pointer disabled:opacity-60"
              >
                <RefreshCw
                  className={`w-4 h-4 ${loading ? "animate-spin" : ""}`}
                />
              </button>

              {requiresAuth && (
                <button
                  type="button"
                  onClick={handleLockDashboard}
                  title="Khóa Dashboard"
                  aria-label="Khóa Dashboard"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container/90 dark:bg-white/[0.07] border border-light-outline-variant/35 dark:border-white/[0.08] text-light-on-surface-variant dark:text-[#B4C7BE] hover:text-rose-600 dark:hover:text-rose-300 hover:border-rose-500/35 hover:bg-rose-500/10 active:scale-95 transition-all cursor-pointer"
                >
                  <Lock className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Divider + Segmented Tabs + Time Select & Shop Select */}
          <div className="pt-3 border-t border-light-outline-variant/25 dark:border-white/[0.08] flex flex-wrap items-center justify-between gap-2.5">
            {/* Segmented Pill Tab Control (exact h-10 matching select buttons) */}
            <div
              role="tablist"
              aria-label="Mục thống kê"
              className="inline-flex items-center gap-0.5 h-10 p-1 rounded-full bg-light-surface-container/85 dark:bg-white/[0.06] border border-light-outline-variant/25 dark:border-white/[0.06] overflow-x-auto no-scrollbar max-w-full"
            >
              {tabs.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab.id)}
                    className={`shrink-0 inline-flex items-center gap-1.5 h-8 px-3 rounded-full text-label-sm whitespace-nowrap transition-all cursor-pointer ${
                      isActive
                        ? "bg-white dark:bg-white/[0.16] text-[#047857] dark:text-[#6EE7B7] font-semibold shadow-xs"
                        : "text-light-on-surface-variant dark:text-[#9EB5AA] hover:text-light-on-surface dark:hover:text-white"
                    }`}
                  >
                    {tab.icon}
                    <span>{tab.label}</span>
                    {tab.badge !== undefined && (
                      <span
                        className={`inline-flex items-center justify-center h-4 px-1.5 rounded-full text-[10px] leading-none font-bold tabular-nums ${
                          tab.badgeTone === "alert"
                            ? "bg-rose-500/15 text-rose-600 dark:text-rose-300"
                            : tab.badgeTone === "live"
                              ? "bg-[#10B981]/18 text-[#047857] dark:text-[#6EE7B7]"
                              : isActive
                                ? "bg-[#10B981]/14 dark:bg-[#10B981]/22 text-[#047857] dark:text-[#6EE7B7]"
                                : "bg-light-surface-container-high/80 dark:bg-white/[0.09] text-light-on-surface-variant dark:text-[#B4C7BE]"
                        }`}
                      >
                        {tab.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Right Selectors: Time Range Select + Shop Select + Link Select */}
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <GlassDateRangeDropdown
                preset={preset}
                fromDate={customFrom || data?.dateRange.startDate || ""}
                toDate={customTo || data?.dateRange.endDate || ""}
                onSelectPreset={handleSelectPreset}
                onApplyCustom={(from, to) => {
                  setLoading(true);
                  setForceFresh(false);
                  setCustomFrom(from);
                  setCustomTo(to);
                  setPreset("custom");
                }}
              />

              <GlassShopDropdown
                shops={data?.availableShops ?? []}
                selectedShop={selectedShop}
                onChange={(next) => {
                  setLoading(true);
                  setForceFresh(false);
                  setShopPage(1);
                  setLinkPage(1);
                  setSelectedShop(next);
                  setSelectedLink("all");
                }}
              />

              <GlassLinkDropdown
                links={data?.availableLinks ?? []}
                selectedLink={selectedLink}
                onChange={(next) => {
                  setLoading(true);
                  setForceFresh(false);
                  setLinkPage(1);
                  setSelectedLink(next);
                }}
              />
            </div>
          </div>
        </header>

        <div
          className={`flex flex-col gap-4 transition-opacity duration-200 ${
            isRefreshing ? "opacity-70" : "opacity-100"
          }`}
        >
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

          {/* ============================================================== */}
          {/* TAB 1: TỔNG QUAN (OVERVIEW)                                    */}
          {/* ============================================================== */}
          {activeTab === "overview" && (
            <div className="flex flex-col gap-4">
              {/* 8 KPI Cards (PostHog Web Analytics + Bio Store Conversion) */}
              <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                {isFirstLoad ? (
                  Array.from({ length: 8 }).map((_, idx) => (
                    <div
                      key={idx}
                      className="liquid-glass-card rounded-2xl p-4 bg-light-surface-container-lowest/75 dark:bg-[#111B17]/70 border border-light-surface-container-lowest/85 dark:border-white/[0.10] h-32 animate-pulse"
                    />
                  ))
                ) : (
                  <>
                    {/* 1. Unique Visitors */}
                    <article className="liquid-glass-card rounded-2xl p-4 bg-light-surface-container-lowest/85 dark:bg-[#111B17]/78 border border-light-surface-container-lowest/90 dark:border-white/[0.11] hover:border-[#2563EB]/35 dark:hover:border-[#60A5FA]/35 transition-colors flex flex-col justify-between gap-2.5">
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
                          Quay lại:{" "}
                          <strong className="text-light-on-surface dark:text-white">
                            {fmtPct(data?.retention.returningRatePct ?? 0)}
                          </strong>
                        </span>
                      </div>
                    </article>

                    {/* 2. Page Views */}
                    <article className="liquid-glass-card rounded-2xl p-4 bg-light-surface-container-lowest/85 dark:bg-[#111B17]/78 border border-light-surface-container-lowest/90 dark:border-white/[0.11] hover:border-[#7C3AED]/35 dark:hover:border-[#A78BFA]/35 transition-colors flex flex-col justify-between gap-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-label-sm font-medium text-light-on-surface-variant dark:text-[#A4B9AE]">
                          Page Views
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
                          $pageview:{" "}
                          {fmtNum(data?.overview.totalWebPageviews ?? 0)}
                        </span>
                      </div>
                    </article>

                    {/* 3. Sessions & Bounce Rate */}
                    <article className="liquid-glass-card rounded-2xl p-4 bg-light-surface-container-lowest/85 dark:bg-[#111B17]/78 border border-light-surface-container-lowest/90 dark:border-white/[0.11] hover:border-[#0891B2]/35 dark:hover:border-[#22D3EE]/35 transition-colors flex flex-col justify-between gap-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-label-sm font-medium text-light-on-surface-variant dark:text-[#A4B9AE]">
                          Sessions &amp; Bounce
                        </span>
                        <span className="w-8 h-8 rounded-xl bg-[#0891B2]/12 dark:bg-[#06B6D4]/20 flex items-center justify-center text-[#0891B2] dark:text-[#22D3EE]">
                          <Activity className="w-4 h-4" />
                        </span>
                      </div>
                      <div className="flex items-baseline gap-2">
                        <p className="font-headline text-3xl font-bold text-[#0891B2] dark:text-[#22D3EE] tabular-nums tracking-tight">
                          {fmtNum(data?.overview.totalSessions ?? 0)}
                        </p>
                        <span className="text-xs font-semibold text-amber-600 dark:text-amber-300 tabular-nums">
                          {fmtPct(data?.overview.bounceRatePct ?? 0)} bounce
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-2 text-xs text-light-on-surface-variant dark:text-[#9EB5AA]">
                        <DeltaBadge value={data?.deltas.sessionsPct} />
                        <span>
                          TB{" "}
                          {fmtDuration(
                            data?.overview.avgSessionDurationSec ?? 0,
                          )}
                        </span>
                      </div>
                    </article>

                    {/* 4. Engaged Visitors */}
                    <article className="liquid-glass-card rounded-2xl p-4 bg-light-surface-container-lowest/85 dark:bg-[#111B17]/78 border border-light-surface-container-lowest/90 dark:border-white/[0.11] hover:border-[#0284C7]/35 dark:hover:border-[#38BDF8]/35 transition-colors flex flex-col justify-between gap-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-label-sm font-medium text-light-on-surface-variant dark:text-[#A4B9AE]">
                          Khách Engaged
                        </span>
                        <span className="w-8 h-8 rounded-xl bg-[#0284C7]/12 dark:bg-[#0EA5E9]/20 flex items-center justify-center text-[#0284C7] dark:text-[#38BDF8]">
                          <Sparkles className="w-4 h-4" />
                        </span>
                      </div>
                      <div className="flex items-baseline gap-2">
                        <p className="font-headline text-3xl font-bold text-[#0284C7] dark:text-[#38BDF8] tabular-nums tracking-tight">
                          {fmtNum(data?.overview.uniqueEngagedVisitors ?? 0)}
                        </p>
                        <span className="text-xs font-bold text-[#047857] dark:text-[#6EE7B7] tabular-nums">
                          {fmtPct(data?.overview.engagedVisitorRate ?? 0)}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-2 text-xs text-light-on-surface-variant dark:text-[#9EB5AA]">
                        <DeltaBadge
                          value={data?.deltas.engagedRateDiffPts}
                          suffix="đ%"
                        />
                        <span>
                          Cuộn TB{" "}
                          {fmtPct(data?.overview.avgScrollDepthPct ?? 0)}
                        </span>
                      </div>
                    </article>

                    {/* 5. Total Copy Links */}
                    <article className="liquid-glass-card rounded-2xl p-4 bg-light-surface-container-lowest/85 dark:bg-[#111B17]/78 border border-light-surface-container-lowest/90 dark:border-white/[0.11] hover:border-[#EA580C]/35 dark:hover:border-[#FB923C]/35 transition-colors flex flex-col justify-between gap-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-label-sm font-medium text-light-on-surface-variant dark:text-[#A4B9AE]">
                          Copy Links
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
                          Click:{" "}
                          <strong className="text-[#D97706] dark:text-[#FBBF24]">
                            {fmtNum(data?.overview.totalLinkClicks ?? 0)}
                          </strong>
                        </span>
                      </div>
                    </article>

                    {/* 6. Unique Copiers */}
                    <article className="liquid-glass-card rounded-2xl p-4 bg-light-surface-container-lowest/85 dark:bg-[#111B17]/78 border border-light-surface-container-lowest/90 dark:border-white/[0.11] hover:border-[#0284C7]/35 dark:hover:border-[#38BDF8]/35 transition-colors flex flex-col justify-between gap-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-label-sm font-medium text-light-on-surface-variant dark:text-[#A4B9AE]">
                          Unique Copiers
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
                          Mọi hành động:{" "}
                          {fmtNum(data?.overview.uniqueAnyLinkActors ?? 0)}
                        </span>
                      </div>
                    </article>

                    {/* 7. Conversion Rate */}
                    <article className="liquid-glass-card rounded-2xl p-4 bg-gradient-to-br from-[#10B981]/[0.12] via-[#10B981]/[0.06] to-light-surface-container-lowest/85 dark:from-[#10B981]/[0.18] dark:via-[#10B981]/[0.09] dark:to-[#111B17]/82 border border-[#10B981]/35 dark:border-[#34D399]/35 hover:border-[#10B981]/55 dark:hover:border-[#34D399]/55 transition-colors flex flex-col justify-between gap-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-label-sm font-semibold text-[#047857] dark:text-[#6EE7B7]">
                          Copy Conversion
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
                          Link Action:{" "}
                          <strong className="text-[#047857] dark:text-[#6EE7B7]">
                            {fmtPct(data?.overview.anyLinkActionRate ?? 0)}
                          </strong>
                        </span>
                      </div>
                    </article>

                    {/* 8. Web Vitals & Health Quick Card */}
                    <button
                      type="button"
                      onClick={() => setActiveTab("health")}
                      className="group text-left liquid-glass-card rounded-2xl p-4 bg-light-surface-container-lowest/85 dark:bg-[#111B17]/78 border border-light-surface-container-lowest/90 dark:border-white/[0.11] hover:border-[#10B981]/45 transition-colors flex flex-col justify-between gap-2.5 cursor-pointer"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-label-sm font-medium text-light-on-surface-variant dark:text-[#A4B9AE]">
                          Web Vitals &amp; Lỗi
                        </span>
                        <span className="w-8 h-8 rounded-xl bg-amber-500/12 dark:bg-amber-500/20 flex items-center justify-center text-amber-600 dark:text-amber-300">
                          <Gauge className="w-4 h-4" />
                        </span>
                      </div>
                      <div className="flex items-baseline gap-2">
                        <span
                          className={`font-headline text-3xl font-bold tabular-nums tracking-tight ${lcpBadge.color}`}
                        >
                          {lcpBadge.text}
                        </span>
                        <span className="text-xs font-semibold text-light-on-surface-variant dark:text-[#9EB5AA]">
                          LCP p75
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-2 text-xs text-light-on-surface-variant dark:text-[#9EB5AA]">
                        <span
                          className={
                            totalIssuesCount > 0
                              ? "text-rose-600 dark:text-rose-300 font-semibold"
                              : "text-[#047857] dark:text-[#6EE7B7] font-semibold"
                          }
                        >
                          {totalIssuesCount > 0
                            ? `${totalIssuesCount} lỗi / friction`
                            : "0 lỗi ghi nhận"}
                        </span>
                        <span className="inline-flex items-center gap-0.5 text-[#10B981] font-medium group-hover:translate-x-0.5 transition-transform">
                          Chi tiết <ArrowRight className="w-3 h-3" />
                        </span>
                      </div>
                    </button>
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
                        Xu hướng Visitors, Page Views, Engaged, Copy Links và
                        Conversion Rate theo{" "}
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

              {/* Conversion Funnel + Visitor Conversion Donut */}
              <section className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <article className="liquid-glass-card rounded-2xl p-4 sm:p-5 bg-light-surface-container-lowest/85 dark:bg-[#111B17]/78 border border-light-surface-container-lowest/90 dark:border-white/[0.11] flex flex-col gap-3">
                  <div className="flex items-start gap-2.5">
                    <span className="mt-0.5 w-8 h-8 rounded-xl bg-[#0891B2]/14 dark:bg-[#06B6D4]/20 flex items-center justify-center text-[#0891B2] dark:text-[#22D3EE] shrink-0">
                      <Filter className="w-4 h-4" />
                    </span>
                    <div>
                      <h2 className="font-headline text-headline-md text-light-on-surface dark:text-white">
                        Phễu chuyển đổi hành vi (Conversion Funnel)
                      </h2>
                      <p className="text-body-sm text-light-on-surface-variant dark:text-[#9EB5AA]">
                        Theo dõi khách đi qua từng bước: Truy cập → Tương tác →
                        Click/Copy Link
                      </p>
                    </div>
                  </div>
                  <ConversionFunnelChart
                    uniqueVisitors={data?.overview.effectiveUniqueVisitors ?? 0}
                    uniqueEngaged={data?.overview.uniqueEngagedVisitors ?? 0}
                    uniqueAnyLinkActors={
                      data?.overview.uniqueAnyLinkActors ?? 0
                    }
                    uniqueCopiers={data?.overview.uniqueLinkCopiers ?? 0}
                    uniqueClickers={data?.overview.uniqueLinkClickers ?? 0}
                    engagedDwellCount={data?.overview.engagedDwellCount ?? 0}
                    engagedScrollCount={data?.overview.engagedScrollCount ?? 0}
                  />
                </article>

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
                        Tỷ lệ khách duy nhất đã nhấn Copy Link trên tổng số
                        Unique Visitors cùng kỳ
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
              </section>

              {/* Peak Hours 24h + Retention Cohort Matrix */}
              <section className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <article className="liquid-glass-card rounded-2xl p-4 sm:p-5 bg-light-surface-container-lowest/85 dark:bg-[#111B17]/78 border border-light-surface-container-lowest/90 dark:border-white/[0.11] flex flex-col gap-3">
                  <div className="flex items-start gap-2.5">
                    <span className="mt-0.5 w-8 h-8 rounded-xl bg-[#7C3AED]/12 dark:bg-[#8B5CF6]/20 flex items-center justify-center text-[#7C3AED] dark:text-[#A78BFA] shrink-0">
                      <Clock className="w-4 h-4" />
                    </span>
                    <div>
                      <h2 className="font-headline text-headline-md text-light-on-surface dark:text-white">
                        Khung giờ cao điểm (Peak Hours · GMT+7)
                      </h2>
                      <p className="text-body-sm text-light-on-surface-variant dark:text-[#9EB5AA]">
                        Phân bổ lượt xem theo 24 giờ trong ngày (màu cam: có
                        lượt Copy/Click)
                      </p>
                    </div>
                  </div>
                  <PeakHoursChart data={data?.hourlyPattern ?? []} />
                </article>

                <article className="liquid-glass-card rounded-2xl p-4 sm:p-5 bg-light-surface-container-lowest/85 dark:bg-[#111B17]/78 border border-light-surface-container-lowest/90 dark:border-white/[0.11] flex flex-col gap-3">
                  <div className="flex items-start gap-2.5">
                    <span className="mt-0.5 w-8 h-8 rounded-xl bg-[#10B981]/14 dark:bg-[#10B981]/20 flex items-center justify-center text-[#16A34A] dark:text-[#34D399] shrink-0">
                      <Repeat className="w-4 h-4" />
                    </span>
                    <div>
                      <h2 className="font-headline text-headline-md text-light-on-surface dark:text-white">
                        Khách quay lại &amp; Retention Cohort
                      </h2>
                      <p className="text-body-sm text-light-on-surface-variant dark:text-[#9EB5AA]">
                        Tỷ lệ khách quay lại nhiều phiên và ma trận giữ chân
                        theo ngày (D0 → D7)
                      </p>
                    </div>
                  </div>
                  <RetentionCohortPanel
                    retention={
                      data?.retention ?? {
                        newVisitors: 0,
                        returningVisitors: 0,
                        returningRatePct: 0,
                        cohorts: [],
                      }
                    }
                  />
                </article>
              </section>
            </div>
          )}

          {/* ============================================================== */}
          {/* TAB 2: SHOP & LINKS + ENTRY/EXIT PATHS                         */}
          {/* ============================================================== */}
          {activeTab === "shops_links" && (
            <div className="flex flex-col gap-4">
              {/* Per-Shop Ranking Table */}
              <section className="liquid-glass-card rounded-2xl p-4 sm:p-5 bg-light-surface-container-lowest/85 dark:bg-[#111B17]/78 border border-light-surface-container-lowest/90 dark:border-white/[0.11] flex flex-col gap-3">
                <div className="flex flex-wrap items-start justify-between gap-2.5">
                  <div className="flex flex-col gap-0.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <Store className="w-4 h-4 text-[#10B981]" />
                      <h2 className="font-headline text-headline-md text-light-on-surface dark:text-white">
                        Bảng xếp hạng Shop
                      </h2>
                      <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-light-surface-container dark:bg-white/[0.08] text-light-on-surface-variant dark:text-[#B4C7BE]">
                        {sortedShops.length} shop
                      </span>
                      {topEfficientShop && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#10B981]/12 dark:bg-[#10B981]/20 text-[#047857] dark:text-[#6EE7B7]">
                          <Award className="w-3 h-3" />
                          Top hiệu quả: {topEfficientShop.shopName} (
                          {topEfficientShop.efficiencyScore}/100)
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-light-on-surface-variant dark:text-[#9EB5AA]">
                      Điểm hiệu quả (0–100) kết hợp Copy Rate (55đ), Engaged
                      (25đ), Click Rate (20đ) và làm mịn Bayesian chống nhiễu
                      mẫu nhỏ — di chuột vào điểm để xem chi tiết
                    </p>
                  </div>
                  {selectedShop !== "all" && (
                    <button
                      type="button"
                      onClick={() => {
                        setLoading(true);
                        setSelectedShop("all");
                        setSelectedLink("all");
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
                            onClick={() => toggleShopSort("efficiencyScore")}
                            className="cursor-pointer hover:text-light-on-surface dark:hover:text-white whitespace-nowrap"
                          >
                            Hiệu quả
                            <SortIcon
                              active={shopSortKey === "efficiencyScore"}
                              dir={shopSortDir}
                            />
                          </button>
                        </th>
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
                            onClick={() => toggleShopSort("engagedRatePct")}
                            className="cursor-pointer hover:text-light-on-surface dark:hover:text-white"
                          >
                            Engaged
                            <SortIcon
                              active={shopSortKey === "engagedRatePct"}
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
                        <th className="py-2.5 pl-3 text-right">Dwell / QR</th>
                      </tr>
                    </thead>
                    <tbody>
                      {pagedShops.length === 0 ? (
                        <tr>
                          <td
                            colSpan={9}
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
                                setSelectedLink("all");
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
                              <td className="py-2.5 px-3 text-right align-middle">
                                <ShopEfficiencyBadge shop={shop} />
                              </td>
                              <td className="py-2.5 px-3 text-right tabular-nums font-semibold text-[#7C3AED] dark:text-[#A78BFA]">
                                {fmtNum(shop.visits)}
                              </td>
                              <td className="py-2.5 px-3 text-right tabular-nums font-semibold text-[#2563EB] dark:text-[#60A5FA]">
                                {fmtNum(shop.uniqueVisitors)}
                              </td>
                              <td className="py-2.5 px-3 text-right tabular-nums text-xs">
                                <span className="px-2 py-0.5 rounded-full bg-[#0891B2]/12 dark:bg-[#06B6D4]/20 text-[#0891B2] dark:text-[#22D3EE] font-semibold">
                                  {fmtPct(shop.engagedRatePct)}
                                </span>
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
                              <td className="py-2.5 pl-3 text-right tabular-nums text-xs text-light-on-surface-variant dark:text-[#9EB5AA]">
                                {fmtDuration(shop.avgTimeSpentSec)} ·{" "}
                                {fmtNum(shop.qrOpens)} QR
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

              {/* Link Impression Analytics (View-to-Copy, View-to-Click, Position Effectiveness & Scroll Reach) */}
              <section className="liquid-glass-card rounded-2xl p-4 sm:p-5 bg-light-surface-container-lowest/85 dark:bg-[#111B17]/78 border border-light-surface-container-lowest/90 dark:border-white/[0.11] flex flex-col gap-3">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="flex items-start gap-2.5">
                    <span className="mt-0.5 w-8 h-8 rounded-xl bg-[#10B981]/14 dark:bg-[#10B981]/20 flex items-center justify-center text-[#047857] dark:text-[#34D399] shrink-0">
                      <Eye className="w-4 h-4" />
                    </span>
                    <div>
                      <h2 className="font-headline text-headline-md text-light-on-surface dark:text-white">
                        Link Impression Analytics (Hiển thị &amp; Hiệu quả vị
                        trí)
                      </h2>
                      <p className="text-body-sm text-light-on-surface-variant dark:text-[#9EB5AA]">
                        Đo lượt thẻ cửa hàng thực sự xuất hiện trong viewport
                        (≥50% trong 600ms) để tính View-to-Copy, View-to-Click
                        và tỷ lệ khách cuộn tới từng vị trí
                      </p>
                    </div>
                  </div>
                </div>
                <LinkImpressionPanel
                  links={data?.links ?? []}
                  positionStats={data?.positionStats ?? []}
                  totalImpressions={data?.overview.totalLinkImpressions ?? 0}
                  viewToCopyRatePct={data?.overview.viewToCopyRatePct ?? null}
                  viewToClickRatePct={data?.overview.viewToClickRatePct ?? null}
                />
              </section>

              {/* Per-Link Performance Table */}
              <section className="liquid-glass-card rounded-2xl p-4 sm:p-5 bg-light-surface-container-lowest/85 dark:bg-[#111B17]/78 border border-light-surface-container-lowest/90 dark:border-white/[0.11] flex flex-col gap-3">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <Link2 className="w-4 h-4 text-[#EA580C] dark:text-[#FB923C]" />
                    <h2 className="font-headline text-headline-md text-light-on-surface dark:text-white">
                      Hiệu suất từng Link trong Shop
                    </h2>
                    <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-light-surface-container dark:bg-white/[0.08] text-light-on-surface-variant dark:text-[#B4C7BE]">
                      {filteredLinks.length} link
                    </span>
                    {selectedLink !== "all" && (
                      <button
                        type="button"
                        onClick={() => {
                          setLoading(true);
                          setForceFresh(false);
                          setLinkPage(1);
                          setSelectedLink("all");
                        }}
                        className="text-label-sm font-semibold text-[#10B981] hover:underline cursor-pointer"
                      >
                        Bỏ lọc · Xem tất cả link
                      </button>
                    )}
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
                            className="cursor-pointer hover:text-light-on-surface dark:hover:text-white whitespace-nowrap"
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
                            onClick={() => toggleLinkSort("impressions")}
                            className="cursor-pointer hover:text-light-on-surface dark:hover:text-white whitespace-nowrap"
                          >
                            Impressions
                            <SortIcon
                              active={linkSortKey === "impressions"}
                              dir={linkSortDir}
                            />
                          </button>
                        </th>
                        <th className="py-2.5 px-3 text-right">
                          <button
                            type="button"
                            onClick={() => toggleLinkSort("copyCount")}
                            className="cursor-pointer hover:text-light-on-surface dark:hover:text-white whitespace-nowrap"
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
                            onClick={() => toggleLinkSort("clickCount")}
                            className="cursor-pointer hover:text-light-on-surface dark:hover:text-white whitespace-nowrap"
                          >
                            Click Link
                            <SortIcon
                              active={linkSortKey === "clickCount"}
                              dir={linkSortDir}
                            />
                          </button>
                        </th>
                        <th className="py-2.5 px-3 text-right">
                          <button
                            type="button"
                            onClick={() => toggleLinkSort("viewToCopyRatePct")}
                            className="cursor-pointer hover:text-light-on-surface dark:hover:text-white whitespace-nowrap"
                          >
                            View → Copy
                            <SortIcon
                              active={linkSortKey === "viewToCopyRatePct"}
                              dir={linkSortDir}
                            />
                          </button>
                        </th>
                        <th className="py-2.5 px-3 text-right">
                          <button
                            type="button"
                            onClick={() => toggleLinkSort("viewToClickRatePct")}
                            className="cursor-pointer hover:text-light-on-surface dark:hover:text-white whitespace-nowrap"
                          >
                            View → Click
                            <SortIcon
                              active={linkSortKey === "viewToClickRatePct"}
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
                            className="cursor-pointer hover:text-light-on-surface dark:hover:text-white whitespace-nowrap"
                          >
                            Copy / Khách
                            <SortIcon
                              active={
                                linkSortKey === "copyRateOfShopVisitorsPct"
                              }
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
                            colSpan={8}
                            className="py-8 text-center text-light-on-surface-variant dark:text-[#9EB5AA]"
                          >
                            Chưa có dữ liệu hiển thị, Copy Link hoặc Click Link
                            nào.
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
                                      {link.avgTimeToCopySec > 0 && (
                                        <span className="ml-2 text-light-on-surface-variant dark:text-[#9EB5AA]">
                                          · TB{" "}
                                          {fmtDuration(link.avgTimeToCopySec)}{" "}
                                          để copy
                                        </span>
                                      )}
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
                              <td className="py-2.5 px-3 text-right tabular-nums">
                                {link.impressions > 0 ? (
                                  <div>
                                    <div className="font-semibold text-[#2563EB] dark:text-[#60A5FA]">
                                      {fmtNum(link.impressions)}
                                    </div>
                                    {link.scrollReachPct !== null && (
                                      <div className="text-[10px] text-[#0891B2] dark:text-[#22D3EE]">
                                        {fmtPct(link.scrollReachPct)} cuộn tới
                                      </div>
                                    )}
                                  </div>
                                ) : (
                                  <span className="text-xs text-light-on-surface-variant/60 dark:text-[#9EB5AA]/50">
                                    --
                                  </span>
                                )}
                              </td>
                              <td className="py-2.5 px-3 text-right tabular-nums">
                                <div className="font-bold text-[#EA580C] dark:text-[#FB923C]">
                                  {fmtNum(link.copyCount)}
                                </div>
                                {link.uniqueCopiers > 0 && (
                                  <div className="text-[10px] text-[#0284C7] dark:text-[#38BDF8]">
                                    {fmtNum(link.uniqueCopiers)} khách
                                  </div>
                                )}
                              </td>
                              <td className="py-2.5 px-3 text-right tabular-nums font-medium text-[#7C3AED] dark:text-[#A78BFA]">
                                {fmtNum(link.clickCount)}
                              </td>
                              <td className="py-2.5 px-3 text-right tabular-nums">
                                {link.viewToCopyRatePct !== null ? (
                                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#10B981]/14 dark:bg-[#10B981]/20 text-[#16A34A] dark:text-[#34D399] font-bold text-xs">
                                    {fmtPct(link.viewToCopyRatePct)}
                                  </span>
                                ) : (
                                  <span className="text-xs text-light-on-surface-variant/60 dark:text-[#9EB5AA]/50">
                                    --
                                  </span>
                                )}
                              </td>
                              <td className="py-2.5 px-3 text-right tabular-nums">
                                {link.viewToClickRatePct !== null ? (
                                  <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-[#7C3AED]/12 dark:bg-[#8B5CF6]/20 text-[#7C3AED] dark:text-[#A78BFA] font-semibold text-xs">
                                    {fmtPct(link.viewToClickRatePct)}
                                  </span>
                                ) : (
                                  <span className="text-xs text-light-on-surface-variant/60 dark:text-[#9EB5AA]/50">
                                    --
                                  </span>
                                )}
                              </td>
                              <td className="py-2.5 pl-3 text-right tabular-nums">
                                <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-light-surface-container dark:bg-white/[0.08] text-light-on-surface dark:text-[#D5E6DE] font-semibold text-xs">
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
                      Trang {linkPage} / {totalLinkPages} (
                      {filteredLinks.length} link)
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

              {/* PostHog Entry & Exit Paths Table */}
              <section className="liquid-glass-card rounded-2xl p-4 sm:p-5 bg-light-surface-container-lowest/85 dark:bg-[#111B17]/78 border border-light-surface-container-lowest/90 dark:border-white/[0.11] flex flex-col gap-3">
                <div className="flex items-start gap-2.5">
                  <span className="mt-0.5 w-8 h-8 rounded-xl bg-[#7C3AED]/12 dark:bg-[#8B5CF6]/20 flex items-center justify-center text-[#7C3AED] dark:text-[#A78BFA] shrink-0">
                    <Route className="w-4 h-4" />
                  </span>
                  <div>
                    <h2 className="font-headline text-headline-md text-light-on-surface dark:text-white">
                      Đường dẫn vào &amp; thoát trang (Entry → Exit Paths)
                    </h2>
                    <p className="text-body-sm text-light-on-surface-variant dark:text-[#9EB5AA]">
                      Dữ liệu phiên từ PostHog Web Analytics: trang đầu tiên,
                      trang cuối cùng, thời lượng và Bounce Rate
                    </p>
                  </div>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-body-sm">
                    <thead>
                      <tr className="border-b border-light-outline-variant/40 dark:border-white/[0.10] text-label-sm text-light-on-surface-variant dark:text-[#9EB5AA]">
                        <th className="py-2 pr-3">Entry Path → Exit Path</th>
                        <th className="py-2 px-3 text-right">Sessions</th>
                        <th className="py-2 px-3 text-right">Pageviews</th>
                        <th className="py-2 px-3 text-right">Bounce Rate</th>
                        <th className="py-2 pl-3 text-right">Thời lượng TB</th>
                      </tr>
                    </thead>
                    <tbody>
                      {(data?.pagePaths ?? []).length === 0 ? (
                        <tr>
                          <td
                            colSpan={5}
                            className="py-6 text-center text-light-on-surface-variant dark:text-[#9EB5AA]"
                          >
                            Chưa có dữ liệu đường dẫn phiên.
                          </td>
                        </tr>
                      ) : (
                        (data?.pagePaths ?? []).map((p) => (
                          <tr
                            key={`${p.entryPath}::${p.exitPath}`}
                            className="border-b border-light-outline-variant/25 dark:border-white/[0.06] last:border-0"
                          >
                            <td className="py-2 pr-3 font-mono text-xs text-light-on-surface dark:text-white">
                              <span>{p.entryPath}</span>
                              {p.exitPath !== p.entryPath && (
                                <span className="text-[#10B981] font-semibold">
                                  {" "}
                                  → {p.exitPath}
                                </span>
                              )}
                            </td>
                            <td className="py-2 px-3 text-right tabular-nums font-semibold text-[#2563EB] dark:text-[#60A5FA]">
                              {fmtNum(p.sessions)}
                            </td>
                            <td className="py-2 px-3 text-right tabular-nums text-light-on-surface-variant dark:text-[#B4C7BE]">
                              {fmtNum(p.pageviews)}
                            </td>
                            <td className="py-2 px-3 text-right tabular-nums">
                              <span
                                className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
                                  p.bounceRatePct >= 65
                                    ? "bg-rose-500/12 text-rose-600 dark:text-rose-300"
                                    : p.bounceRatePct >= 40
                                      ? "bg-amber-500/12 text-amber-700 dark:text-amber-300"
                                      : "bg-[#10B981]/14 text-[#047857] dark:text-[#6EE7B7]"
                                }`}
                              >
                                {fmtPct(p.bounceRatePct)}
                              </span>
                            </td>
                            <td className="py-2 pl-3 text-right tabular-nums font-medium text-[#0891B2] dark:text-[#22D3EE]">
                              {fmtDuration(p.avgDurationSec)}
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </section>
            </div>
          )}

          {/* ============================================================== */}
          {/* TAB 3: TRAFFIC & KHÁN GIẢ (AUDIENCE)                           */}
          {/* ============================================================== */}
          {activeTab === "audience" && (
            <div className="flex flex-col gap-4">
              {/* Acquisition Channels + Referrer/UTM Donut */}
              <section className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <article className="liquid-glass-card rounded-2xl p-4 sm:p-5 bg-light-surface-container-lowest/85 dark:bg-[#111B17]/78 border border-light-surface-container-lowest/90 dark:border-white/[0.11] flex flex-col gap-3">
                  <div className="flex items-start gap-2.5">
                    <span className="mt-0.5 w-8 h-8 rounded-xl bg-[#0891B2]/12 dark:bg-[#06B6D4]/20 flex items-center justify-center text-[#0891B2] dark:text-[#22D3EE] shrink-0">
                      <Activity className="w-4 h-4" />
                    </span>
                    <div>
                      <h2 className="font-headline text-headline-md text-light-on-surface dark:text-white">
                        Kênh thu hút (PostHog Channels)
                      </h2>
                      <p className="text-body-sm text-light-on-surface-variant dark:text-[#9EB5AA]">
                        Phân loại tự động Direct, Organic Social, Referral kèm
                        Bounce Rate &amp; thời lượng phiên
                      </p>
                    </div>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-body-sm">
                      <thead>
                        <tr className="border-b border-light-outline-variant/40 dark:border-white/[0.10] text-label-sm text-light-on-surface-variant dark:text-[#9EB5AA]">
                          <th className="py-2 pr-3">Kênh</th>
                          <th className="py-2 px-2 text-right">Sessions</th>
                          <th className="py-2 px-2 text-right">Bounce</th>
                          <th className="py-2 pl-2 text-right">TB Phiên</th>
                        </tr>
                      </thead>
                      <tbody>
                        {(data?.channels ?? []).length === 0 ? (
                          <tr>
                            <td
                              colSpan={4}
                              className="py-6 text-center text-light-on-surface-variant dark:text-[#9EB5AA]"
                            >
                              Chưa có dữ liệu kênh phiên.
                            </td>
                          </tr>
                        ) : (
                          (data?.channels ?? []).map((ch) => (
                            <tr
                              key={ch.channel}
                              className="border-b border-light-outline-variant/25 dark:border-white/[0.06] last:border-0"
                            >
                              <td className="py-2.5 pr-3 font-semibold text-light-on-surface dark:text-white">
                                {ch.channel}
                              </td>
                              <td className="py-2.5 px-2 text-right tabular-nums font-semibold text-[#2563EB] dark:text-[#60A5FA]">
                                {fmtNum(ch.sessions)}
                              </td>
                              <td className="py-2.5 px-2 text-right tabular-nums text-xs">
                                <span className="px-2 py-0.5 rounded-full bg-light-surface-container dark:bg-white/[0.08] text-light-on-surface dark:text-[#D5E6DE] font-semibold">
                                  {fmtPct(ch.bounceRatePct)}
                                </span>
                              </td>
                              <td className="py-2.5 pl-2 text-right tabular-nums text-[#0891B2] dark:text-[#22D3EE] font-medium">
                                {fmtDuration(ch.avgDurationSec)}
                              </td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>
                </article>

                <article className="liquid-glass-card rounded-2xl p-4 sm:p-5 bg-light-surface-container-lowest/85 dark:bg-[#111B17]/78 border border-light-surface-container-lowest/90 dark:border-white/[0.11] flex flex-col gap-3">
                  <div className="flex items-start gap-2.5">
                    <span className="mt-0.5 w-8 h-8 rounded-xl bg-[#3B82F6]/12 dark:bg-[#3B82F6]/20 flex items-center justify-center text-[#2563EB] dark:text-[#60A5FA] shrink-0">
                      <Compass className="w-4 h-4" />
                    </span>
                    <div>
                      <h2 className="font-headline text-headline-md text-light-on-surface dark:text-white">
                        Nguồn Referrer / UTM chi tiết
                      </h2>
                      <p className="text-body-sm text-light-on-surface-variant dark:text-[#9EB5AA]">
                        Tỷ trọng lượt truy cập theo domain giới thiệu (Telegram,
                        Facebook, Direct, UTM...)
                      </p>
                    </div>
                  </div>
                  <TrafficSourceDonut referrers={data?.referrers ?? []} />
                </article>
              </section>

              {/* Geography (Countries + Cities Toggle) & Browsers/OS Toggle */}
              <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Geography: Cities vs Countries */}
                <article className="liquid-glass-card rounded-2xl p-4 sm:p-5 bg-light-surface-container-lowest/85 dark:bg-[#111B17]/78 border border-light-surface-container-lowest/90 dark:border-white/[0.11] flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-[#0891B2] dark:text-[#22D3EE]" />
                      <h2 className="font-headline text-title-md text-light-on-surface dark:text-white">
                        Địa lý (GeoIP)
                      </h2>
                    </div>
                    <div className="inline-flex items-center gap-1 p-0.5 rounded-full bg-light-surface-container/85 dark:bg-white/[0.06] text-xs">
                      <button
                        type="button"
                        onClick={() => setGeoMode("cities")}
                        className={`px-2.5 py-1 rounded-full cursor-pointer transition-all ${
                          geoMode === "cities"
                            ? "bg-white dark:bg-white/[0.16] text-[#047857] dark:text-[#6EE7B7] font-semibold"
                            : "text-light-on-surface-variant dark:text-[#9EB5AA]"
                        }`}
                      >
                        Tỉnh / TP ({data?.cities.length ?? 0})
                      </button>
                      <button
                        type="button"
                        onClick={() => setGeoMode("countries")}
                        className={`px-2.5 py-1 rounded-full cursor-pointer transition-all ${
                          geoMode === "countries"
                            ? "bg-white dark:bg-white/[0.16] text-[#047857] dark:text-[#6EE7B7] font-semibold"
                            : "text-light-on-surface-variant dark:text-[#9EB5AA]"
                        }`}
                      >
                        Quốc gia ({data?.countries.length ?? 0})
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5 max-h-80 overflow-y-auto pr-1">
                    {geoMode === "cities" ? (
                      (data?.cities ?? []).length === 0 ? (
                        <p className="text-body-sm text-light-on-surface-variant dark:text-[#9EB5AA]">
                          Chưa có dữ liệu tỉnh/thành phố.
                        </p>
                      ) : (
                        (data?.cities ?? []).map((city) => (
                          <div
                            key={`${city.countryCode}-${city.regionName}-${city.cityName}`}
                            className="flex items-center justify-between gap-2 py-1.5 border-b border-light-outline-variant/25 dark:border-white/[0.06] last:border-0 text-body-sm"
                          >
                            <div className="flex items-center gap-2 min-w-0">
                              <span className="px-1.5 py-0.5 rounded bg-light-surface-container dark:bg-white/[0.08] font-mono text-[10px] font-bold text-light-on-surface-variant dark:text-[#B4C7BE] shrink-0">
                                {city.countryCode}
                              </span>
                              <div className="min-w-0">
                                <div className="font-medium text-light-on-surface dark:text-white truncate">
                                  {city.cityName}
                                </div>
                                <div className="text-[11px] text-light-on-surface-variant dark:text-[#9EB5AA] truncate">
                                  {city.countryName}
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center gap-2 shrink-0 tabular-nums text-xs">
                              <span className="font-semibold text-[#2563EB] dark:text-[#60A5FA]">
                                {fmtNum(city.visits)} views
                              </span>
                              <span className="text-light-on-surface-variant dark:text-[#9EB5AA]">
                                ({fmtNum(city.uniqueVisitors)} u)
                              </span>
                            </div>
                          </div>
                        ))
                      )
                    ) : (data?.countries ?? []).length === 0 ? (
                      <p className="text-body-sm text-light-on-surface-variant dark:text-[#9EB5AA]">
                        Chưa có dữ liệu quốc gia.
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

                {/* Web Browsers ($browser) & Operating Systems ($os) */}
                <article className="liquid-glass-card rounded-2xl p-4 sm:p-5 bg-light-surface-container-lowest/85 dark:bg-[#111B17]/78 border border-light-surface-container-lowest/90 dark:border-white/[0.11] flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Laptop className="w-4 h-4 text-[#7C3AED] dark:text-[#A78BFA]" />
                      <h2 className="font-headline text-title-md text-light-on-surface dark:text-white">
                        Trình duyệt &amp; Hệ điều hành
                      </h2>
                    </div>
                    <div className="inline-flex items-center gap-1 p-0.5 rounded-full bg-light-surface-container/85 dark:bg-white/[0.06] text-xs">
                      <button
                        type="button"
                        onClick={() => setTechMode("browsers")}
                        className={`px-2.5 py-1 rounded-full cursor-pointer transition-all ${
                          techMode === "browsers"
                            ? "bg-white dark:bg-white/[0.16] text-[#047857] dark:text-[#6EE7B7] font-semibold"
                            : "text-light-on-surface-variant dark:text-[#9EB5AA]"
                        }`}
                      >
                        Trình duyệt
                      </button>
                      <button
                        type="button"
                        onClick={() => setTechMode("os")}
                        className={`px-2.5 py-1 rounded-full cursor-pointer transition-all ${
                          techMode === "os"
                            ? "bg-white dark:bg-white/[0.16] text-[#047857] dark:text-[#6EE7B7] font-semibold"
                            : "text-light-on-surface-variant dark:text-[#9EB5AA]"
                        }`}
                      >
                        Hệ điều hành
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2 max-h-80 overflow-y-auto pr-1">
                    {(() => {
                      const list =
                        techMode === "browsers"
                          ? (data?.webBrowsers ?? [])
                          : (data?.operatingSystems ?? []);
                      const totalTech = list.reduce((s, x) => s + x.visits, 0);
                      if (list.length === 0) {
                        return (
                          <p className="text-body-sm text-light-on-surface-variant dark:text-[#9EB5AA]">
                            Chưa có dữ liệu.
                          </p>
                        );
                      }
                      return list.map((item) => {
                        const share =
                          totalTech > 0
                            ? Math.round((item.visits / totalTech) * 1000) / 10
                            : 0;
                        return (
                          <div key={item.name} className="flex flex-col gap-1">
                            <div className="flex items-center justify-between text-body-sm">
                              <span className="font-medium text-light-on-surface dark:text-white truncate">
                                {item.name}
                              </span>
                              <div className="flex items-center gap-2 text-xs tabular-nums shrink-0">
                                <span className="font-semibold text-[#2563EB] dark:text-[#60A5FA]">
                                  {fmtNum(item.visits)} ({share}%)
                                </span>
                                <span className="px-2 py-0.5 rounded-full bg-[#10B981]/14 text-[#16A34A] dark:text-[#34D399] font-semibold">
                                  CVR {fmtPct(item.copyRatePct)}
                                </span>
                              </div>
                            </div>
                            <div className="h-1.5 w-full rounded-full bg-light-surface-container dark:bg-white/[0.08] overflow-hidden">
                              <div
                                className="h-full rounded-full bg-gradient-to-r from-[#7C3AED] to-[#3B82F6]"
                                style={{ width: `${share}%` }}
                              />
                            </div>
                          </div>
                        );
                      });
                    })()}
                  </div>
                </article>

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
                            ? Math.round(
                                (d.visits / totalDeviceVisits) * 1000,
                              ) / 10
                            : 0;
                        const isMobile = d.deviceType === "Mobile";
                        const isTablet = d.deviceType === "Tablet";
                        return (
                          <div
                            key={d.deviceType}
                            className="flex flex-col gap-1"
                          >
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
              </section>
            </div>
          )}

          {/* ============================================================== */}
          {/* TAB 4: HIỆU NĂNG & LỖI (WEB VITALS, ERRORS, FRICTION, QUALITY) */}
          {/* ============================================================== */}
          {activeTab === "health" && (
            <div className="flex flex-col gap-4">
              {/* Core Web Vitals */}
              <section className="liquid-glass-card rounded-2xl p-4 sm:p-5 bg-light-surface-container-lowest/85 dark:bg-[#111B17]/78 border border-light-surface-container-lowest/90 dark:border-white/[0.11] flex flex-col gap-3">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="flex items-start gap-2.5">
                    <span className="mt-0.5 w-8 h-8 rounded-xl bg-[#10B981]/14 dark:bg-[#10B981]/20 flex items-center justify-center text-[#16A34A] dark:text-[#34D399] shrink-0">
                      <Gauge className="w-4 h-4" />
                    </span>
                    <div>
                      <h2 className="font-headline text-headline-md text-light-on-surface dark:text-white">
                        Core Web Vitals (PostHog Real User Monitoring)
                      </h2>
                      <p className="text-body-sm text-light-on-surface-variant dark:text-[#9EB5AA]">
                        Đo tốc độ tải trang thực tế trên thiết bị khách (p75 ·{" "}
                        {fmtNum(data?.webVitals.samples ?? 0)} mẫu đo)
                      </p>
                    </div>
                  </div>
                  <a
                    href={`${posthogBase}/web/vitals`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#10B981] hover:underline"
                  >
                    Mở trên PostHog <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
                <WebVitalsPanel
                  webVitals={
                    data?.webVitals ?? {
                      samples: 0,
                      lcp: {
                        p75: null,
                        good: 0,
                        needsImprovement: 0,
                        poor: 0,
                      },
                      fcp: {
                        p75: null,
                        good: 0,
                        needsImprovement: 0,
                        poor: 0,
                      },
                      inp: {
                        p75: null,
                        good: 0,
                        needsImprovement: 0,
                        poor: 0,
                      },
                      cls: {
                        p75: null,
                        good: 0,
                        needsImprovement: 0,
                        poor: 0,
                      },
                      byPath: [],
                    }
                  }
                />
              </section>

              {/* Error Tracking ($exception) & UX Friction ($dead_click / $rageclick) */}
              <section className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <article className="liquid-glass-card rounded-2xl p-4 sm:p-5 bg-light-surface-container-lowest/85 dark:bg-[#111B17]/78 border border-light-surface-container-lowest/90 dark:border-white/[0.11] flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Bug className="w-4 h-4 text-rose-500" />
                      <h2 className="font-headline text-title-md text-light-on-surface dark:text-white">
                        Lỗi Client ($exception)
                      </h2>
                      <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-rose-500/12 text-rose-600 dark:text-rose-300 tabular-nums">
                        {fmtNum(data?.overview.totalExceptions ?? 0)}
                      </span>
                    </div>
                    <a
                      href={`${posthogBase}/error_tracking`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#10B981] hover:underline"
                    >
                      Error Tracking <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>

                  {(data?.exceptions ?? []).length === 0 ? (
                    <div className="py-6 flex flex-col items-center justify-center gap-1.5 text-center text-body-sm text-[#047857] dark:text-[#6EE7B7]">
                      <CheckCircle2 className="w-6 h-6" />
                      <p>
                        Không ghi nhận ngoại lệ JavaScript nào trong kỳ này.
                      </p>
                    </div>
                  ) : (
                    <div className="flex flex-col gap-2">
                      {(data?.exceptions ?? []).map((ex, idx) => (
                        <div
                          key={`${ex.type}-${ex.path}-${idx}`}
                          className="p-3 rounded-xl bg-rose-500/[0.06] dark:bg-rose-500/[0.10] border border-rose-500/20 flex flex-col gap-1"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-mono text-xs font-bold text-rose-600 dark:text-rose-300">
                              {ex.type}
                            </span>
                            <span className="px-2 py-0.5 rounded-full bg-rose-500/15 text-rose-600 dark:text-rose-300 text-[11px] font-bold tabular-nums">
                              {fmtNum(ex.count)}x
                            </span>
                          </div>
                          <p className="text-xs text-light-on-surface dark:text-[#E5F2EC] break-words">
                            {ex.message}
                          </p>
                          <div className="flex flex-wrap items-center gap-2 text-[11px] text-light-on-surface-variant dark:text-[#9EB5AA]">
                            <span className="font-mono">{ex.path}</span>
                            <span>·</span>
                            <span>
                              {ex.browser} / {ex.os}
                            </span>
                            <span>·</span>
                            <span>{fmtVnTimestamp(ex.lastSeen)}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </article>

                <article className="liquid-glass-card rounded-2xl p-4 sm:p-5 bg-light-surface-container-lowest/85 dark:bg-[#111B17]/78 border border-light-surface-container-lowest/90 dark:border-white/[0.11] flex flex-col gap-3">
                  <div className="flex items-center gap-2">
                    <MousePointerClick className="w-4 h-4 text-amber-500" />
                    <h2 className="font-headline text-title-md text-light-on-surface dark:text-white">
                      Điểm nghẽn UX (Dead Clicks &amp; Rage Clicks)
                    </h2>
                    <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-amber-500/14 text-amber-700 dark:text-amber-300 tabular-nums">
                      {fmtNum(
                        (data?.overview.totalDeadClicks ?? 0) +
                          (data?.overview.totalRageClicks ?? 0),
                      )}
                    </span>
                  </div>

                  {(data?.friction ?? []).length === 0 ? (
                    <div className="py-6 flex flex-col items-center justify-center gap-1.5 text-center text-body-sm text-[#047857] dark:text-[#6EE7B7]">
                      <CheckCircle2 className="w-6 h-6" />
                      <p>Không ghi nhận Dead Click hay Rage Click nào.</p>
                    </div>
                  ) : (
                    <div className="flex flex-col gap-2">
                      {(data?.friction ?? []).map((fr, idx) => (
                        <div
                          key={`${fr.event}-${fr.path}-${idx}`}
                          className="p-3 rounded-xl bg-amber-500/[0.06] dark:bg-amber-500/[0.10] border border-amber-500/20 flex items-center justify-between gap-2"
                        >
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/18 text-amber-700 dark:text-amber-300">
                                {fr.event === "$rageclick"
                                  ? "Rage Click"
                                  : "Dead Click"}
                              </span>
                              <span className="font-mono text-xs text-light-on-surface dark:text-white truncate">
                                {fr.path}
                              </span>
                            </div>
                            <div className="text-xs text-light-on-surface-variant dark:text-[#9EB5AA] mt-1 truncate">
                              Phần tử: {fr.elementText} ·{" "}
                              {fmtVnTimestamp(fr.lastSeen)}
                            </div>
                          </div>
                          <span className="shrink-0 font-headline text-base font-bold text-amber-600 dark:text-amber-300 tabular-nums">
                            {fmtNum(fr.count)}x
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </article>
              </section>

              {/* Session Quality, Theme Preference, Copy Method & Other Engagement */}
              <section className="liquid-glass-card rounded-2xl p-4 sm:p-5 bg-light-surface-container-lowest/85 dark:bg-[#111B17]/78 border border-light-surface-container-lowest/90 dark:border-white/[0.11] flex flex-col gap-3">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#16A34A] dark:text-[#34D399]" />
                  <h2 className="font-headline text-title-md text-light-on-surface dark:text-white">
                    Chất lượng phiên, Giao diện &amp; Tương tác phụ
                  </h2>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-body-sm">
                  <div className="p-3 rounded-xl bg-light-surface-container/70 dark:bg-white/[0.05]">
                    <div className="flex items-center gap-1.5 text-[11px] text-light-on-surface-variant dark:text-[#9EB5AA]">
                      <Clock className="w-3.5 h-3.5 text-[#0891B2]" />
                      <span>Dwell TB / Median</span>
                    </div>
                    <div className="font-headline text-xl font-bold text-[#0891B2] dark:text-[#22D3EE] mt-0.5 tabular-nums">
                      {fmtDuration(data?.overview.avgSessionDurationSec ?? 0)}{" "}
                      <span className="text-xs font-normal text-light-on-surface-variant dark:text-[#9EB5AA]">
                        /{" "}
                        {fmtDuration(
                          data?.overview.medianSessionDurationSec ?? 0,
                        )}
                      </span>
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
                      <Sun className="w-3.5 h-3.5 text-amber-500" />
                      <span>Theme (Sáng / Tối)</span>
                    </div>
                    <div className="font-headline text-xl font-bold text-light-on-surface dark:text-white mt-0.5 tabular-nums">
                      {fmtNum(data?.overview.themeLightVisitors ?? 0)} /{" "}
                      {fmtNum(data?.overview.themeDarkVisitors ?? 0)}
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-light-surface-container/70 dark:bg-white/[0.05]">
                    <div className="flex items-center gap-1.5 text-[11px] text-light-on-surface-variant dark:text-[#9EB5AA]">
                      <Copy className="w-3.5 h-3.5 text-[#EA580C]" />
                      <span>API / Fallback Copy</span>
                    </div>
                    <div className="font-headline text-xl font-bold text-[#EA580C] dark:text-[#FB923C] mt-0.5 tabular-nums">
                      {fmtNum(data?.overview.copyClipboardApiCount ?? 0)} /{" "}
                      {fmtNum(data?.overview.copyExecCommandCount ?? 0)}
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-light-surface-container/70 dark:bg-white/[0.05]">
                    <div className="flex items-center gap-1.5 text-[11px] text-light-on-surface-variant dark:text-[#9EB5AA]">
                      <Share2 className="w-3.5 h-3.5 text-[#2563EB]" />
                      <span>Chia sẻ / Copy Domain</span>
                    </div>
                    <div className="font-headline text-xl font-bold text-[#2563EB] dark:text-[#60A5FA] mt-0.5 tabular-nums">
                      {fmtNum(data?.overview.totalShares ?? 0)} /{" "}
                      {fmtNum(data?.overview.totalDomainCopies ?? 0)}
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
                      <span>Click Email liên hệ</span>
                    </div>
                    <div className="font-headline text-xl font-bold text-[#EA580C] dark:text-[#FB923C] mt-0.5 tabular-nums">
                      {fmtNum(data?.overview.totalContactClicks ?? 0)}
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-light-surface-container/70 dark:bg-white/[0.05]">
                    <div className="flex items-center gap-1.5 text-[11px] text-light-on-surface-variant dark:text-[#9EB5AA]">
                      <AlertOctagon className="w-3.5 h-3.5 text-rose-500" />
                      <span>Lỗi Copy Link</span>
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
              </section>
            </div>
          )}

          {/* ============================================================== */}
          {/* TAB 5: HOẠT ĐỘNG GẦN ĐÂY (LIVE EVENTS & POSTHOG SHORTCUTS)    */}
          {/* ============================================================== */}
          {activeTab === "activity" && (
            <div className="flex flex-col gap-4">
              {/* PostHog Quick Deep-Links */}
              <section className="liquid-glass-card rounded-2xl p-4 bg-light-surface-container-lowest/85 dark:bg-[#111B17]/78 border border-light-surface-container-lowest/90 dark:border-white/[0.11] flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-body-sm">
                  <ShieldAlert className="w-4 h-4 text-[#10B981]" />
                  <span className="font-medium text-light-on-surface dark:text-white">
                    Mở nhanh các trang chuyên sâu trên PostHog:
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  {[
                    { label: "Web Analytics", path: "/web" },
                    { label: "Dashboards", path: "/dashboard" },
                    { label: "Activity", path: "/activity/explore" },
                    { label: "Session Replay", path: "/replay/home" },
                    { label: "Error Tracking", path: "/error_tracking" },
                  ].map((shortcut) => (
                    <a
                      key={shortcut.path}
                      href={`${posthogBase}${shortcut.path}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-light-surface-container dark:bg-white/[0.08] text-light-on-surface dark:text-[#E5F2EC] hover:border-[#10B981]/50 border border-transparent transition-colors font-medium"
                    >
                      <span>{shortcut.label}</span>
                      <ExternalLink className="w-3 h-3 opacity-70" />
                    </a>
                  ))}
                </div>
              </section>

              {/* Recent Activity Stream */}
              <section className="liquid-glass-card rounded-2xl p-4 sm:p-5 bg-light-surface-container-lowest/85 dark:bg-[#111B17]/78 border border-light-surface-container-lowest/90 dark:border-white/[0.11] flex flex-col gap-3">
                <div className="flex flex-wrap items-center justify-between gap-2.5">
                  <div className="flex items-center gap-2">
                    <Radio className="w-4 h-4 text-[#10B981]" />
                    <h2 className="font-headline text-headline-md text-light-on-surface dark:text-white">
                      Dòng sự kiện gần nhất (Activity Stream)
                    </h2>
                    <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-light-surface-container dark:bg-white/[0.08] text-light-on-surface-variant dark:text-[#B4C7BE]">
                      {filteredLiveEvents.length} sự kiện
                    </span>
                  </div>

                  <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-full bg-light-surface-container/85 dark:bg-white/[0.06] text-xs">
                    {(
                      [
                        { id: "all", label: "Tất cả" },
                        { id: "views", label: "Xem Shop" },
                        { id: "engaged", label: "Tương tác" },
                        { id: "actions", label: "Copy / Click" },
                        { id: "issues", label: "Lỗi / UX" },
                      ] as const
                    ).map((f) => (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => setActivityFilter(f.id)}
                        className={`px-2.5 py-1 rounded-full cursor-pointer transition-all ${
                          activityFilter === f.id
                            ? "bg-white dark:bg-white/[0.16] text-[#047857] dark:text-[#6EE7B7] font-semibold"
                            : "text-light-on-surface-variant dark:text-[#9EB5AA]"
                        }`}
                      >
                        {f.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-body-sm">
                    <thead>
                      <tr className="border-b border-light-outline-variant/40 dark:border-white/[0.10] text-label-sm text-light-on-surface-variant dark:text-[#9EB5AA]">
                        <th className="py-2 pr-3">Thời gian (GMT+7)</th>
                        <th className="py-2 px-3">Sự kiện</th>
                        <th className="py-2 px-3">Shop / Đường dẫn / Link</th>
                        <th className="py-2 px-3">Vị trí</th>
                        <th className="py-2 pl-3 text-right">Thiết bị</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredLiveEvents.length === 0 ? (
                        <tr>
                          <td
                            colSpan={5}
                            className="py-8 text-center text-light-on-surface-variant dark:text-[#9EB5AA]"
                          >
                            Không có sự kiện nào khớp bộ lọc trong khoảng thời
                            gian này.
                          </td>
                        </tr>
                      ) : (
                        filteredLiveEvents.map((ev, idx) => {
                          const badge = EVENT_BADGES[ev.event] || {
                            label: ev.event,
                            badgeClass:
                              "bg-light-surface-container dark:bg-white/[0.08] text-light-on-surface-variant dark:text-[#B4C7BE]",
                            category: "all" as ActivityFilter,
                          };
                          return (
                            <tr
                              key={`${ev.timestamp}-${ev.event}-${idx}`}
                              className="border-b border-light-outline-variant/25 dark:border-white/[0.06] last:border-0"
                            >
                              <td className="py-2 pr-3 font-mono text-xs text-light-on-surface-variant dark:text-[#9EB5AA] whitespace-nowrap">
                                {fmtVnTimestamp(ev.timestamp)}
                              </td>
                              <td className="py-2 px-3 whitespace-nowrap">
                                <span
                                  className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold ${badge.badgeClass}`}
                                >
                                  {badge.label}
                                </span>
                              </td>
                              <td className="py-2 px-3 min-w-[200px]">
                                <div className="font-mono text-xs text-light-on-surface dark:text-white truncate">
                                  {ev.shopDomain || ev.path}
                                  {ev.path && ev.shopDomain && (
                                    <span className="text-light-on-surface-variant dark:text-[#9EB5AA] ml-1.5">
                                      ({ev.path})
                                    </span>
                                  )}
                                </div>
                                {ev.linkTitle && (
                                  <div className="text-[11px] text-[#047857] dark:text-[#6EE7B7] truncate">
                                    Link: {ev.linkTitle}
                                  </div>
                                )}
                              </td>
                              <td className="py-2 px-3 text-xs text-light-on-surface dark:text-[#D5E6DE] whitespace-nowrap">
                                {ev.location}
                              </td>
                              <td className="py-2 pl-3 text-right text-xs text-light-on-surface-variant dark:text-[#9EB5AA] whitespace-nowrap">
                                {ev.device} · {ev.browser}
                                {ev.inAppBrowser !== "none" && (
                                  <span className="ml-1 text-[#7C3AED] dark:text-[#A78BFA] font-medium">
                                    ({ev.inAppBrowser})
                                  </span>
                                )}
                              </td>
                            </tr>
                          );
                        })
                      )}
                    </tbody>
                  </table>
                </div>
              </section>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
