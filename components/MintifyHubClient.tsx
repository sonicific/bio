"use client";

import { LiquidGlassHeader } from "@/components/LiquidGlassHeader";
import { ShoppingGuideCard } from "@/components/ShoppingGuideCard";
import {
  ANALYTICS_EVENTS,
  buildShopContext,
  copyTextToClipboard,
  registerShopSessionContext,
  trackLinkClicked,
  trackLinkCopied,
  trackLinkCopyFailed,
  trackLinkImpression,
  trackShopEngaged,
  trackShopEvent,
  trackShopSessionSummary,
  trackShopViewed,
} from "@/lib/analytics";
import {
  SERVER_BROWSER_EXPERIENCE,
  getClientBrowserExperience,
  subscribeBrowserExperience,
} from "@/lib/browser-experience";
import { CONTACT_EMAIL, ChannelLinkItem, ShopData } from "@/lib/mintify-data";
import { ArrowDown, ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import dynamic from "next/dynamic";
import Image from "next/image";
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

const QrCodeModal = dynamic(
  () => import("@/components/QrCodeModal").then((m) => m.QrCodeModal),
  { ssr: false },
);

const EXPLORE_HEADING_CHARS = Array.from("Explore Our Stores");
const IMPRESSION_VISIBILITY_THRESHOLD = 0.5;
const IMPRESSION_MIN_DWELL_MS = 600;

let lastTrackedShopVisit: { key: string; at: number } | null = null;

// Only proxy local `/...` images through Next.js Image Optimizer; remote `lh3.googleusercontent.com`
// URLs reject server-side proxy fetches with HTTP 403 and must load directly with no-referrer.
function isNextImageOptimizable(url: string): boolean {
  return Boolean(url) && url.startsWith("/");
}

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

const ORDINAL_BADGE_THEMES = [
  {
    box: "bg-[#10B981]/[0.10] dark:bg-[#10B981]/[0.18] border-[#10B981]/35 dark:border-[#34D399]/40 group-hover:border-[#059669]/65 dark:group-hover:border-[#34D399]/70",
    text: "text-[#047857] dark:text-[#6EE7B7]",
  },
  {
    box: "bg-[#0EA5E9]/[0.10] dark:bg-[#0EA5E9]/[0.18] border-[#0EA5E9]/35 dark:border-[#38BDF8]/40 group-hover:border-[#0284C7]/65 dark:group-hover:border-[#38BDF8]/70",
    text: "text-[#0369A1] dark:text-[#7DD3FC]",
  },
  {
    box: "bg-[#F43F5E]/[0.10] dark:bg-[#F43F5E]/[0.18] border-[#F43F5E]/35 dark:border-[#FB7185]/40 group-hover:border-[#E11D48]/65 dark:group-hover:border-[#FB7185]/70",
    text: "text-[#BE123C] dark:text-[#FDA4AF]",
  },
  {
    box: "bg-[#F59E0B]/[0.11] dark:bg-[#F59E0B]/[0.18] border-[#F59E0B]/40 dark:border-[#FBBF24]/40 group-hover:border-[#D97706]/70 dark:group-hover:border-[#FBBF24]/70",
    text: "text-[#B45309] dark:text-[#FCD34D]",
  },
  {
    box: "bg-[#8B5CF6]/[0.10] dark:bg-[#8B5CF6]/[0.18] border-[#8B5CF6]/35 dark:border-[#A78BFA]/40 group-hover:border-[#7C3AED]/65 dark:group-hover:border-[#A78BFA]/70",
    text: "text-[#6D28D9] dark:text-[#C4B5FD]",
  },
  {
    box: "bg-[#EC4899]/[0.10] dark:bg-[#EC4899]/[0.18] border-[#EC4899]/35 dark:border-[#F472B6]/40 group-hover:border-[#DB2777]/65 dark:group-hover:border-[#F472B6]/70",
    text: "text-[#BE185D] dark:text-[#F9A8D4]",
  },
  {
    box: "bg-[#06B6D4]/[0.10] dark:bg-[#06B6D4]/[0.18] border-[#06B6D4]/35 dark:border-[#22D3EE]/40 group-hover:border-[#0891B2]/65 dark:group-hover:border-[#22D3EE]/70",
    text: "text-[#0E7490] dark:text-[#67E8F9]",
  },
  {
    box: "bg-[#EA580C]/[0.10] dark:bg-[#F97316]/[0.18] border-[#EA580C]/35 dark:border-[#FB923C]/40 group-hover:border-[#C2410C]/65 dark:group-hover:border-[#FB923C]/70",
    text: "text-[#C2410C] dark:text-[#FDBA74]",
  },
  {
    box: "bg-[#4F46E5]/[0.10] dark:bg-[#6366F1]/[0.18] border-[#6366F1]/35 dark:border-[#818CF8]/40 group-hover:border-[#4338CA]/65 dark:group-hover:border-[#818CF8]/70",
    text: "text-[#4338CA] dark:text-[#A5B4FC]",
  },
  {
    box: "bg-[#14B8A6]/[0.10] dark:bg-[#14B8A6]/[0.18] border-[#14B8A6]/35 dark:border-[#2DD4BF]/40 group-hover:border-[#0D9488]/65 dark:group-hover:border-[#2DD4BF]/70",
    text: "text-[#0F766E] dark:text-[#5EEAD4]",
  },
  {
    box: "bg-[#D946EF]/[0.10] dark:bg-[#D946EF]/[0.18] border-[#D946EF]/35 dark:border-[#E879F9]/40 group-hover:border-[#C026D3]/65 dark:group-hover:border-[#E879F9]/70",
    text: "text-[#A21CAF] dark:text-[#F0ABFC]",
  },
  {
    box: "bg-[#65A30D]/[0.10] dark:bg-[#84CC16]/[0.18] border-[#65A30D]/35 dark:border-[#A3E635]/40 group-hover:border-[#4D7C0F]/65 dark:group-hover:border-[#A3E635]/70",
    text: "text-[#4D7C0F] dark:text-[#BEF264]",
  },
] as const;

function getOrdinalBadgeTheme(seed: string, index: number) {
  let hash = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    hash ^= seed.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  // Use a coprime step (5) with palette length (12) so consecutive items always get distinct colors
  const paletteIndex =
    (Math.abs(hash) + index * 5) % ORDINAL_BADGE_THEMES.length;
  return ORDINAL_BADGE_THEMES[paletteIndex];
}

interface MintifyHubClientProps {
  shopData: ShopData;
}

export function MintifyHubClient({ shopData }: MintifyHubClientProps) {
  const { profile, channels } = shopData;

  const isDark = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getThemeServerSnapshot,
  );
  const browserExp = useSyncExternalStore(
    subscribeBrowserExperience,
    getClientBrowserExperience,
    () => SERVER_BROWSER_EXPERIENCE,
  );
  const isVisitFirst = browserExp.mode === "visit_first";
  const [qrOpen, setQrOpen] = useState(false);
  const [justShared, setJustShared] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [bgLoaded, setBgLoaded] = useState(false);
  const [bgError, setBgError] = useState(false);
  const [avatarError, setAvatarError] = useState(false);

  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const shareTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const shopCtx = useMemo(() => buildShopContext(shopData), [shopData]);
  const visitStartRef = useRef<number>(0);
  const copiesInVisitRef = useRef(0);
  const clicksInVisitRef = useRef(0);
  const impressionsInVisitRef = useRef(0);
  const engagedRef = useRef(false);
  const maxScrollDepthRef = useRef(0);
  const summarySentRef = useRef(false);
  const cardNodesRef = useRef<Map<string, HTMLLIElement>>(new Map());

  const getElapsedMs = () =>
    visitStartRef.current > 0
      ? Math.max(0, Date.now() - visitStartRef.current)
      : 0;

  const markEngaged = (trigger: "dwell_5s" | "scroll" | "interaction") => {
    if (engagedRef.current) return;
    engagedRef.current = true;
    trackShopEngaged(shopCtx, trigger, getElapsedMs());
  };

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      if (shareTimerRef.current) clearTimeout(shareTimerRef.current);
    };
  }, []);

  useEffect(() => {
    visitStartRef.current = Date.now();
    copiesInVisitRef.current = 0;
    clicksInVisitRef.current = 0;
    impressionsInVisitRef.current = 0;
    engagedRef.current = false;
    maxScrollDepthRef.current = 0;
    summarySentRef.current = false;

    registerShopSessionContext(shopCtx);

    const pathname =
      typeof window !== "undefined" ? window.location.pathname : "/";
    const visitKey = `${shopCtx.shop_id}::${pathname}`;
    const now = Date.now();
    if (
      !lastTrackedShopVisit ||
      lastTrackedShopVisit.key !== visitKey ||
      now - lastTrackedShopVisit.at > 2000
    ) {
      lastTrackedShopVisit = { key: visitKey, at: now };
      const initialTheme = document.documentElement.classList.contains("dark")
        ? "dark"
        : "light";
      trackShopViewed(shopCtx, initialTheme);
    }

    const dwellTimer = setTimeout(() => {
      if (document.visibilityState === "visible") {
        markEngaged("dwell_5s");
      }
    }, 5000);

    const handleScroll = () => {
      const docEl = document.documentElement;
      const scrollable = Math.max(1, docEl.scrollHeight - window.innerHeight);
      const pct = Math.min(
        100,
        Math.max(0, Math.round((window.scrollY / scrollable) * 100)),
      );
      if (pct > maxScrollDepthRef.current) {
        maxScrollDepthRef.current = pct;
      }
      if (pct >= 35) {
        markEngaged("scroll");
      }
    };

    const sendSummaryOnce = () => {
      if (summarySentRef.current) return;
      summarySentRef.current = true;
      const timeSpentSeconds = Math.max(
        0,
        Math.round((Date.now() - visitStartRef.current) / 1000),
      );
      trackShopSessionSummary(shopCtx, {
        timeSpentSeconds,
        linksCopiedCount: copiesInVisitRef.current,
        linksClickedCount: clicksInVisitRef.current,
        cardsImpressedCount: impressionsInVisitRef.current,
        didCopyLink: copiesInVisitRef.current > 0,
        didClickLink: clicksInVisitRef.current > 0,
        didInteract:
          engagedRef.current ||
          copiesInVisitRef.current > 0 ||
          clicksInVisitRef.current > 0,
        maxScrollDepthPct: maxScrollDepthRef.current,
      });
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === "hidden") {
        sendSummaryOnce();
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("pagehide", sendSummaryOnce);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      clearTimeout(dwellTimer);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("pagehide", sendSummaryOnce);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shopCtx]);

  // Track real viewport impressions per store card via a single shared IntersectionObserver
  // (requires >= 50% card visibility for at least 600ms, deduplicated once per card per visit).
  useEffect(() => {
    if (typeof window === "undefined" || typeof IntersectionObserver === "undefined") {
      return;
    }
    if (channels.length === 0) return;

    const channelMap = new Map<string, { channel: ChannelLinkItem; position: number }>();
    channels.forEach((channel, idx) => {
      channelMap.set(channel.id, { channel, position: idx + 1 });
    });

    const impressedIds = new Set<string>();
    const currentlyVisible = new Map<string, number>();
    const pendingTimers = new Map<string, ReturnType<typeof setTimeout>>();

    const clearPendingTimer = (channelId: string) => {
      const timer = pendingTimers.get(channelId);
      if (timer) {
        clearTimeout(timer);
        pendingTimers.delete(channelId);
      }
    };

    const scheduleImpression = (channelId: string) => {
      if (
        impressedIds.has(channelId) ||
        pendingTimers.has(channelId) ||
        document.visibilityState !== "visible"
      ) {
        return;
      }
      const meta = channelMap.get(channelId);
      if (!meta) return;

      const timer = setTimeout(() => {
        pendingTimers.delete(channelId);
        if (
          impressedIds.has(channelId) ||
          document.visibilityState !== "visible" ||
          !currentlyVisible.has(channelId)
        ) {
          return;
        }
        impressedIds.add(channelId);
        impressionsInVisitRef.current += 1;
        const visibleRatio =
          currentlyVisible.get(channelId) ?? IMPRESSION_VISIBILITY_THRESHOLD;
        trackLinkImpression(shopCtx, meta.channel, meta.position, {
          visibleRatio,
          dwellMs: IMPRESSION_MIN_DWELL_MS,
          timeSinceVisitMs: getElapsedMs(),
          impressionsInVisit: impressionsInVisitRef.current,
        });

        const node = cardNodesRef.current.get(channelId);
        if (node) {
          observer.unobserve(node);
        }
      }, IMPRESSION_MIN_DWELL_MS);

      pendingTimers.set(channelId, timer);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const channelId = entry.target.getAttribute("data-channel-id");
          if (!channelId || impressedIds.has(channelId)) continue;

          const isSufficientlyVisible =
            entry.isIntersecting &&
            entry.intersectionRatio >= IMPRESSION_VISIBILITY_THRESHOLD;

          if (isSufficientlyVisible) {
            currentlyVisible.set(channelId, entry.intersectionRatio);
            scheduleImpression(channelId);
          } else {
            currentlyVisible.delete(channelId);
            clearPendingTimer(channelId);
          }
        }
      },
      { threshold: [0, IMPRESSION_VISIBILITY_THRESHOLD] },
    );

    const handleVisibilityChange = () => {
      if (document.visibilityState !== "visible") {
        for (const timer of pendingTimers.values()) {
          clearTimeout(timer);
        }
        pendingTimers.clear();
      } else {
        for (const channelId of currentlyVisible.keys()) {
          scheduleImpression(channelId);
        }
      }
    };

    for (const channel of channels) {
      const node = cardNodesRef.current.get(channel.id);
      if (node) {
        observer.observe(node);
      }
    }

    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      for (const timer of pendingTimers.values()) {
        clearTimeout(timer);
      }
      pendingTimers.clear();
      currentlyVisible.clear();
      observer.disconnect();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [shopCtx, channels]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToastMessage(null);
    }, 2400);
  };

  const handleToggleTheme = () => {
    const nextDark = !isDark;
    document.documentElement.classList.toggle("dark", nextDark);
    markEngaged("interaction");
    trackShopEvent(ANALYTICS_EVENTS.THEME_TOGGLED, shopCtx, {
      theme: nextDark ? "dark" : "light",
    });
    try {
      localStorage.setItem("yourlink-theme", nextDark ? "dark" : "light");
    } catch {
      // Ignore storage errors in restricted contexts
    }
  };

  const handleShare = async () => {
    markEngaged("interaction");
    const shareUrl =
      typeof window !== "undefined" && window.location.hostname !== "localhost"
        ? window.location.href
        : profile.fullUrl;

    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: profile.name,
          text: `${profile.name} — ${profile.tagline}`,
          url: shareUrl,
        });
        trackShopEvent(ANALYTICS_EVENTS.PROFILE_SHARED, shopCtx, {
          method: "native_share",
          share_url: shareUrl,
        });
        setJustShared(true);
        if (shareTimerRef.current) clearTimeout(shareTimerRef.current);
        shareTimerRef.current = setTimeout(() => setJustShared(false), 1600);
        return;
      } catch {
        // Fallback to clipboard when native share sheet is dismissed
      }
    }

    const copyRes = await copyTextToClipboard(shareUrl);
    if (copyRes.ok) {
      trackShopEvent(ANALYTICS_EVENTS.PROFILE_SHARED, shopCtx, {
        method: "clipboard",
        copy_method: copyRes.method,
        share_url: shareUrl,
      });
      setJustShared(true);
      showToast("Profile link copied to clipboard");
      if (shareTimerRef.current) clearTimeout(shareTimerRef.current);
      shareTimerRef.current = setTimeout(() => setJustShared(false), 1600);
    } else {
      trackShopEvent(ANALYTICS_EVENTS.PROFILE_SHARED, shopCtx, {
        method: "fallback_toast",
        share_url: shareUrl,
      });
      showToast(`Share URL: ${profile.fullUrl}`);
    }
  };

  const handleCopyDomain = async () => {
    markEngaged("interaction");
    const copyRes = await copyTextToClipboard(profile.fullUrl);
    trackShopEvent(ANALYTICS_EVENTS.PROFILE_DOMAIN_COPIED, shopCtx, {
      domain: profile.domain,
      copy_method: copyRes.method,
      copy_success: copyRes.ok,
    });
    if (copyRes.ok) {
      showToast(`Copied ${profile.fullUrl}`);
    } else {
      showToast(profile.fullUrl);
    }
  };

  const handleCopyChannelUrl = async (
    channel: ChannelLinkItem,
    position: number,
  ) => {
    markEngaged("interaction");
    const textToCopy = channel.href.startsWith("mailto:")
      ? channel.href.slice(7)
      : channel.href;
    const label = channel.displayDomain || channel.title;
    const copyRes = await copyTextToClipboard(textToCopy);

    if (copyRes.ok) {
      copiesInVisitRef.current += 1;
      trackLinkCopied(shopCtx, channel, position, {
        copyMethod: copyRes.method,
        timeToActionMs: getElapsedMs(),
        isFirstCopyInVisit: copiesInVisitRef.current === 1,
        copiesInVisit: copiesInVisitRef.current,
      });
      setCopiedId(channel.id);
      showToast(
        isVisitFirst
          ? `Copied ${label} to clipboard`
          : `Copied ${label} — paste in ${browserExp.recommendedExternalBrowser}`,
      );
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopiedId(null), 1800);
    } else {
      trackLinkCopyFailed(shopCtx, channel, position);
      showToast(textToCopy);
    }
  };

  const initials = profile.name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || "")
    .join("");

  const canOptimizeWallpaper = isNextImageOptimizable(profile.wallpaperUrl);
  const canOptimizeAvatar = isNextImageOptimizable(profile.avatarUrl);

  return (
    <div className="relative min-h-[100dvh] w-full flex flex-col items-center px-4 sm:px-5 pt-4 pb-[max(2rem,env(safe-area-inset-bottom))] overflow-x-hidden">
      {/* Strictly Viewport-Fixed Liquid Glass Ambient Background Stack with instant fallback color */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#E5F4EC] dark:bg-[#070D0B]"
      >
        {/* Solid + Gradient Fallback Layer rendered immediately before wallpaper finishes loading */}
        <div className="absolute inset-0 bg-[#E5F4EC] dark:bg-[#070D0B]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_#9FFDD3_0%,_#E5F4EC_45%,_#F6FBF5_100%)] dark:bg-[radial-gradient(ellipse_at_top_left,_#0A3B2C_0%,_#091411_48%,_#050A08_100%)]" />

        {!bgError && profile.wallpaperUrl && (
          <Image
            src={profile.wallpaperUrl}
            alt=""
            fill
            loading="lazy"
            fetchPriority="low"
            unoptimized={!canOptimizeWallpaper}
            sizes="100vw"
            referrerPolicy="no-referrer"
            onLoad={() => setBgLoaded(true)}
            onError={() => setBgError(true)}
            aria-hidden="true"
            className={`select-none object-cover transition-opacity duration-500 ease-out dark:saturate-125 ${
              bgLoaded ? "opacity-85 dark:opacity-35" : "opacity-0"
            }`}
          />
        )}

        {/* Soft Obsidian-Emerald Aurora Pools for rich Dark Mode glass refraction */}
        <div className="hidden dark:block absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full bg-[#10B981]/20 blur-[110px]" />
        <div className="hidden dark:block absolute top-1/3 -right-28 w-[380px] h-[380px] rounded-full bg-[#0EA5E9]/14 blur-[120px]" />
        <div className="hidden dark:block absolute -bottom-28 left-1/4 w-[400px] h-[400px] rounded-full bg-[#047857]/22 blur-[120px]" />

        <div className="absolute inset-0 bg-light-surface/30 dark:bg-[#070D0B]/58" />
      </div>

      {/* Mobile-First Centered Liquid Glass Shell */}
      <div className="relative z-10 w-full max-w-[460px] flex-1 flex flex-col gap-4 sm:gap-5">
        <LiquidGlassHeader
          domain={profile.domain}
          isDark={isDark}
          onToggleTheme={handleToggleTheme}
          onOpenQr={() => {
            markEngaged("interaction");
            trackShopEvent(ANALYTICS_EVENTS.QR_OPENED, shopCtx);
            setQrOpen(true);
          }}
          onShare={handleShare}
          onCopyDomain={handleCopyDomain}
          justShared={justShared}
        />

        <main className="flex-1 flex flex-col gap-4">
          {/* Profile Identity Card — immediately visible in SSR for fast FCP/LCP */}
          <section aria-labelledby="profile-heading">
            <div className="liquid-glass-card w-full p-4 rounded-lg bg-light-surface-container-lowest/75 dark:bg-[#111B17]/70 border border-light-surface-container-lowest/85 dark:border-white/[0.11] flex items-center gap-4">
              <div className="liquid-glass-pill shrink-0 w-[67px] h-[67px] sm:w-[75px] sm:h-[75px] rounded-full p-[3px] bg-white/95 dark:bg-white/90 border border-white dark:border-white/95 flex items-center justify-center overflow-hidden transition-transform duration-200 ease-out hover:scale-[1.04]">
                {!avatarError ? (
                  <Image
                    src={profile.avatarUrl}
                    alt={`${profile.name} official logo`}
                    width={75}
                    height={75}
                    sizes="75px"
                    priority
                    fetchPriority="high"
                    unoptimized={!canOptimizeAvatar}
                    referrerPolicy="no-referrer"
                    onError={() => setAvatarError(true)}
                    className="w-full h-full rounded-full object-cover"
                  />
                ) : (
                  <span className="font-headline text-headline-md text-light-primary dark:text-dark-primary">
                    {initials || "MS"}
                  </span>
                )}
              </div>

              <div className="min-w-0 flex-1 flex flex-col items-start gap-1 text-left">
                <a
                  href={profile.fullUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => {
                    markEngaged("interaction");
                    trackShopEvent(
                      ANALYTICS_EVENTS.PROFILE_HEADER_CLICKED,
                      shopCtx,
                      { destination_url: profile.fullUrl },
                    );
                  }}
                  className="group inline-flex items-center max-w-full hover:opacity-85 transition-opacity duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary rounded-sm"
                >
                  <h1
                    id="profile-heading"
                    className="font-headline text-display-md-mobile sm:text-display-md text-shadow-shop bg-gradient-to-r from-light-primary via-light-primary-container to-accent dark:from-[#ECFFF7] dark:via-[#86E6BF] dark:to-[#34D399] bg-clip-text text-transparent truncate"
                  >
                    {profile.name}
                  </h1>
                </a>
                <p className="font-body text-body-md text-light-on-surface-variant dark:text-[#A8BEB3] text-pretty">
                  {profile.tagline}
                </p>
              </div>
            </div>
          </section>

          {/* Adaptive Smart Browser Shopping Guide Card */}
          <ShoppingGuideCard experience={browserExp} />

          {/* Store Web Links Stack from Sheet */}
          <section
            aria-labelledby="store-links-heading"
            className="flex flex-col gap-3"
          >
            <div className="flex items-center justify-center py-0.5">
              <h2
                id="store-links-heading"
                className="inline-flex items-center font-headline text-lg leading-5 font-semibold tracking-[0.02em] text-light-primary dark:text-[#86E6BF] text-shadow-title select-none"
              >
                <span className="sr-only">Explore Our Stores</span>
                <span
                  aria-hidden="true"
                  className="animate-explore-pulse inline-flex items-center"
                >
                  {EXPLORE_HEADING_CHARS.map((char, charIdx) =>
                    char === " " ? (
                      <span
                        key={`space-${charIdx}`}
                        className="inline-block w-[0.32em]"
                      />
                    ) : (
                      <span
                        key={`${char}-${charIdx}`}
                        style={{ animationDelay: `${charIdx * 45}ms` }}
                        className="animate-explore-char inline-block"
                      >
                        {char}
                      </span>
                    ),
                  )}
                  <span
                    style={{ animationDelay: `${18 * 45}ms` }}
                    className="animate-explore-arrow inline-flex items-center ml-1.5"
                  >
                    <ArrowDown
                      className="w-3.5 h-3.5 text-accent"
                      strokeWidth={2.4}
                    />
                  </span>
                </span>
              </h2>
            </div>

            <ul className="flex flex-col gap-3">
              {channels.map((channel, index) => {
                const isCopied = copiedId === channel.id;
                const badgeTheme = getOrdinalBadgeTheme(
                  profile.domain || profile.name,
                  index,
                );

                return (
                  <li
                    key={channel.id}
                    data-channel-id={channel.id}
                    ref={(el) => {
                      if (el) {
                        cardNodesRef.current.set(channel.id, el);
                      } else {
                        cardNodesRef.current.delete(channel.id);
                      }
                    }}
                  >
                    <article className="relative liquid-glass-card group w-full p-3.5 rounded-lg bg-light-surface-container-lowest/75 dark:bg-[#111B17]/68 border border-light-surface-container-lowest/85 dark:border-white/[0.11] hover:bg-light-surface-container-lowest/92 dark:hover:bg-[#172620]/84 dark:hover:border-white/[0.18] hover:-translate-y-[2px] transition-all duration-200 ease-out flex flex-col gap-2.5 touch-manipulation">
                      {/* Top Row: Ordinal Badge + Title/Domain + Top-Aligned Copy link Button */}
                      <div className="flex items-start gap-3">
                        <div
                          aria-hidden="true"
                          className={`shrink-0 w-10 h-10 rounded-md border flex items-center justify-center transition-all duration-200 ease-out group-hover:scale-105 ${badgeTheme.box}`}
                        >
                          <span
                            className={`font-headline text-[15px] leading-none font-bold tabular-nums text-shadow-title ${badgeTheme.text}`}
                          >
                            {index + 1}
                          </span>
                        </div>

                        <div className="min-w-0 flex-1 text-left">
                          <h3 className="font-body text-title-md text-shadow-title text-light-on-surface dark:text-[#F2F8F5] truncate">
                            {channel.actionType === "contact" ? (
                              <a
                                href={
                                  channel.href.startsWith("mailto:")
                                    ? channel.href
                                    : `mailto:${CONTACT_EMAIL}`
                                }
                                onClick={() => {
                                  markEngaged("interaction");
                                  trackShopEvent(
                                    ANALYTICS_EVENTS.CONTACT_CLICKED,
                                    shopCtx,
                                    {
                                      channel_id: channel.id,
                                      link_position: index + 1,
                                    },
                                  );
                                }}
                                className="block max-w-full truncate after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary rounded-sm"
                              >
                                {channel.title}
                              </a>
                            ) : (
                              <a
                                href={channel.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => {
                                  markEngaged("interaction");
                                  clicksInVisitRef.current += 1;
                                  trackLinkClicked(
                                    shopCtx,
                                    channel,
                                    index + 1,
                                    {
                                      timeToActionMs: getElapsedMs(),
                                      isFirstClickInVisit:
                                        clicksInVisitRef.current === 1,
                                      clicksInVisit: clicksInVisitRef.current,
                                    },
                                  );
                                }}
                                className="block max-w-full truncate after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary rounded-sm"
                              >
                                {channel.title}
                              </a>
                            )}
                          </h3>
                          {channel.displayDomain && (
                            <p className="font-body text-[12px] font-medium leading-4 text-light-primary/85 dark:text-[#7BD8B1]/90 truncate mt-0.5">
                              {channel.displayDomain}
                            </p>
                          )}
                        </div>

                        {/* Adaptive Primary CTA: Visit Store on Chrome/Safari/Desktop vs Copy Link on In-App Browsers */}
                        {isVisitFirst ? (
                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              type="button"
                              onClick={() =>
                                handleCopyChannelUrl(channel, index + 1)
                              }
                              aria-label={`Copy link for ${channel.title}`}
                              title={`Copy ${channel.displayDomain || channel.href}`}
                              className={`relative z-10 inline-flex items-center justify-center w-8 h-8 rounded-full border transition-all duration-150 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary touch-manipulation cursor-pointer ${
                                isCopied
                                  ? "bg-[#10B981]/15 dark:bg-[#10B981]/22 border-[#10B981]/45 text-light-primary dark:text-[#7BD8B1]"
                                  : "bg-light-surface-container/75 dark:bg-white/[0.06] border-light-outline-variant/45 dark:border-white/[0.10] text-light-on-surface-variant dark:text-[#B4C7BE] hover:bg-light-surface-container dark:hover:bg-white/[0.12] hover:text-light-on-surface dark:hover:text-[#F2F8F5]"
                              }`}
                            >
                              {isCopied ? (
                                <Check
                                  className="w-3.5 h-3.5 text-accent"
                                  aria-hidden="true"
                                />
                              ) : (
                                <Copy
                                  className="w-3.5 h-3.5"
                                  aria-hidden="true"
                                />
                              )}
                            </button>

                            <span
                              aria-hidden="true"
                              className="pointer-events-none inline-flex items-center justify-center gap-1 px-2.5 min-h-[32px] rounded-full border text-label-sm font-semibold whitespace-nowrap bg-[#10B981]/14 dark:bg-[#10B981]/20 border-[#10B981]/40 dark:border-[#34D399]/35 text-[#047857] dark:text-[#6EE7B7] group-hover:bg-[#10B981]/22 dark:group-hover:bg-[#10B981]/30 transition-colors duration-150"
                            >
                              {channel.actionType === "contact" ? (
                                <>
                                  <Mail className="w-3.5 h-3.5" />
                                  <span>Contact</span>
                                </>
                              ) : (
                                <>
                                  <span>Visit store</span>
                                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                                </>
                              )}
                            </span>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() =>
                              handleCopyChannelUrl(channel, index + 1)
                            }
                            aria-label={`Copy link for ${channel.title}`}
                            title={`Copy ${channel.displayDomain || channel.href}`}
                            className={`relative z-10 shrink-0 inline-flex items-center justify-center gap-1.5 px-2.5 min-h-[32px] rounded-full border text-label-sm transition-all duration-150 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary touch-manipulation cursor-pointer whitespace-nowrap ${
                              isCopied
                                ? "bg-[#10B981]/20 dark:bg-[#10B981]/28 border-[#10B981]/55 text-[#047857] dark:text-[#6EE7B7] font-semibold"
                                : "bg-[#10B981]/12 dark:bg-[#10B981]/18 border-[#10B981]/38 dark:border-[#34D399]/35 text-[#047857] dark:text-[#6EE7B7] font-semibold hover:bg-[#10B981]/20 dark:hover:bg-[#10B981]/26"
                            }`}
                          >
                            {isCopied ? (
                              <>
                                <Check
                                  className="w-3.5 h-3.5 text-accent"
                                  aria-hidden="true"
                                />
                                <span>Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy
                                  className="w-3.5 h-3.5"
                                  aria-hidden="true"
                                />
                                <span>Copy link</span>
                              </>
                            )}
                          </button>
                        )}
                      </div>

                      {/* Full-Width Link Description */}
                      <p className="w-full font-body text-body-sm text-light-on-surface-variant dark:text-[#9EB5AA] break-words text-pretty leading-relaxed text-left">
                        {channel.subtitle}
                      </p>
                    </article>
                  </li>
                );
              })}
            </ul>
          </section>
        </main>
      </div>

      {/* Accessible Live Toast Notification */}
      <div
        role="status"
        aria-live="polite"
        className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 pointer-events-none px-4"
      >
        {toastMessage && (
          <div
            key={toastMessage}
            className="animate-toast-in liquid-glass-pill px-4 py-2.5 rounded-full bg-light-on-surface text-light-surface dark:bg-[#172620] dark:text-[#F2F8F5] dark:border dark:border-white/15 text-label-sm shadow-lg whitespace-nowrap"
          >
            {toastMessage}
          </div>
        )}
      </div>

      {/* Lazy-Loaded Mobile-First Bottom Sheet Modal */}
      {qrOpen && (
        <QrCodeModal
          open={qrOpen}
          shopName={profile.name}
          shopDomain={profile.domain}
          shopUrl={profile.fullUrl}
          shopContext={shopCtx}
          onClose={() => setQrOpen(false)}
          onNotify={showToast}
        />
      )}
    </div>
  );
}
