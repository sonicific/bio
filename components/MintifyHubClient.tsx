"use client";

import { LiquidGlassHeader } from "@/components/LiquidGlassHeader";
import { ShopShowcaseHub } from "@/components/ShopShowcaseHub";
import { ShoppingGuideCard } from "@/components/ShoppingGuideCard";
import {
  ThemeBackdropDecorations,
  ThemeCardCornerDecor,
  ThemeHeroDecorations,
} from "@/components/ThemeDecorations";
import { useIsMobile } from "@/hooks/use-mobile";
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
import {
  CONTACT_EMAIL,
  ChannelLinkItem,
  ShopData,
  buildContactMailHref,
} from "@/lib/mintify-data";
import {
  GLOBAL_COLOR_MODE_STORAGE_KEY,
  type ThemeTemplateId,
  getThemeColorModeStorageKey,
  getThemeColorModeSupport,
  getThemeOrdinalBadge,
  getThemeTemplateConfig,
  isThemeModeToggleable,
  parseThemeTemplateKey,
  resolveThemeTemplateId,
} from "@/lib/theme-templates";
import { ArrowDown, ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  type CSSProperties,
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

function resolveStoredGlobalDarkMode(): boolean {
  try {
    const saved = localStorage.getItem(GLOBAL_COLOR_MODE_STORAGE_KEY);
    if (saved === "dark") return true;
    if (saved === "light") return false;
  } catch {
    // Ignore storage errors in restricted contexts
  }
  return Boolean(
    window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: dark)").matches,
  );
}

function resolveDesiredDarkModeForTheme(
  themeId: ThemeTemplateId,
  preferredMode: "system" | "light" | "dark",
): boolean {
  const modeSupport = getThemeColorModeSupport(themeId);
  if (modeSupport === "dark") return true;
  if (modeSupport === "light") return false;

  if (themeId === "default" || preferredMode === "system") {
    return resolveStoredGlobalDarkMode();
  }
  try {
    const saved = localStorage.getItem(getThemeColorModeStorageKey(themeId));
    if (saved === "dark") return true;
    if (saved === "light") return false;
  } catch {
    // Ignore storage errors in restricted contexts
  }
  return preferredMode === "dark";
}

function getThemeServerSnapshot() {
  return false;
}

function subscribePreviewTheme(callback: () => void) {
  window.addEventListener("popstate", callback);
  return () => window.removeEventListener("popstate", callback);
}

function getPreviewThemeSnapshot(): ThemeTemplateId | null {
  if (typeof window === "undefined") return null;
  return parseThemeTemplateKey(
    new URLSearchParams(window.location.search).get("theme"),
  );
}

function getPreviewThemeServerSnapshot(): ThemeTemplateId | null {
  return null;
}

interface MintifyHubClientProps {
  shopData: ShopData;
}

export function MintifyHubClient({ shopData }: MintifyHubClientProps) {
  const { profile, channels } = shopData;
  const pathname = usePathname();
  const currentPageHref = pathname || "/";
  const getCurrentPageUrl = () =>
    typeof window !== "undefined" ? window.location.href : profile.fullUrl;

  const isDark = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getThemeServerSnapshot,
  );
  const isMobile = useIsMobile();
  const browserExp = useSyncExternalStore(
    subscribeBrowserExperience,
    getClientBrowserExperience,
    () => SERVER_BROWSER_EXPERIENCE,
  );
  const previewThemeOverride = useSyncExternalStore(
    subscribePreviewTheme,
    getPreviewThemeSnapshot,
    getPreviewThemeServerSnapshot,
  );
  const isVisitFirst = browserExp.mode === "visit_first";
  const [qrOpen, setQrOpen] = useState(false);
  const [justShared, setJustShared] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [bgLoaded, setBgLoaded] = useState(false);
  const [bgError, setBgError] = useState(false);
  const [avatarError, setAvatarError] = useState(false);

  // Primary production theme key comes from Google Sheet Row 1 Col 4 via `profile.theme`;
  // optional `?theme=<key>` query param allows instant live preview without editing the sheet.
  const activeThemeId: ThemeTemplateId =
    previewThemeOverride ?? resolveThemeTemplateId(profile.theme);
  // Use the Showcase Hub layout across all theme templates on Facebook & other non-TikTok apps/browsers;
  // keep the existing copy-first layout unchanged for TikTok in-app browser.
  const useShowcaseHub = browserExp.environment !== "tiktok";
  const themeConfig = useMemo(
    () => getThemeTemplateConfig(activeThemeId),
    [activeThemeId],
  );
  const modeSupport = getThemeColorModeSupport(activeThemeId);
  const canToggleColorMode = isThemeModeToggleable(activeThemeId);

  // Apply each theme's configured color mode (locked dark/light or harmonious default when "both"),
  // and restore global preference when navigating away from the shop page.
  useEffect(() => {
    const desiredDark = resolveDesiredDarkModeForTheme(
      activeThemeId,
      themeConfig.preferredMode,
    );
    document.documentElement.classList.toggle("dark", desiredDark);

    return () => {
      if (activeThemeId !== "default" || modeSupport !== "both") {
        document.documentElement.classList.toggle(
          "dark",
          resolveStoredGlobalDarkMode(),
        );
      }
    };
  }, [activeThemeId, modeSupport, themeConfig.preferredMode]);

  // Sync theme attribute and browser chrome theme-color for scrollbars & iOS safe-area overscroll
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.shopTheme = activeThemeId;

    const desiredColor = isDark
      ? themeConfig.themeColorDark
      : themeConfig.themeColorLight;
    let meta = document.querySelector<HTMLMetaElement>(
      'meta[name="theme-color"][data-dynamic-shop-theme="1"]',
    );
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "theme-color";
      meta.setAttribute("data-dynamic-shop-theme", "1");
      document.head.appendChild(meta);
    }
    meta.content = desiredColor;

    return () => {
      delete root.dataset.shopTheme;
      meta?.remove();
    };
  }, [
    activeThemeId,
    isDark,
    themeConfig.themeColorDark,
    themeConfig.themeColorLight,
  ]);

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
    if (
      typeof window === "undefined" ||
      typeof IntersectionObserver === "undefined"
    ) {
      return;
    }
    if (channels.length === 0) return;

    const channelMap = new Map<
      string,
      { channel: ChannelLinkItem; position: number }
    >();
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
  }, [shopCtx, channels, useShowcaseHub]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToastMessage(null);
    }, 2400);
  };

  const handleToggleTheme = () => {
    if (!canToggleColorMode) return;
    const nextDark = !isDark;
    document.documentElement.classList.toggle("dark", nextDark);
    markEngaged("interaction");
    trackShopEvent(ANALYTICS_EVENTS.THEME_TOGGLED, shopCtx, {
      theme: nextDark ? "dark" : "light",
      shop_theme: activeThemeId,
    });
    try {
      localStorage.setItem(
        getThemeColorModeStorageKey(activeThemeId),
        nextDark ? "dark" : "light",
      );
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
      showToast(`Share URL: ${shareUrl}`);
    }
  };

  const handleCopyDomain = async () => {
    markEngaged("interaction");
    const copyUrl = getCurrentPageUrl();
    const copyRes = await copyTextToClipboard(copyUrl);
    trackShopEvent(ANALYTICS_EVENTS.PROFILE_DOMAIN_COPIED, shopCtx, {
      domain: profile.domain,
      copy_method: copyRes.method,
      copy_success: copyRes.ok,
    });
    if (copyRes.ok) {
      showToast(`Copied ${copyUrl}`);
    } else {
      showToast(copyUrl);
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

  if (useShowcaseHub) {
    return (
      <ShopShowcaseHub
        activeThemeId={activeThemeId}
        themeConfig={themeConfig}
        profile={profile}
        brandHref={currentPageHref}
        channels={channels}
        isMobile={isMobile}
        cardNodesRef={cardNodesRef}
        onHeaderClick={() => {
          markEngaged("interaction");
          trackShopEvent(ANALYTICS_EVENTS.PROFILE_HEADER_CLICKED, shopCtx, {
            destination_url: getCurrentPageUrl(),
          });
        }}
        onChannelClick={(channel, position) => {
          markEngaged("interaction");
          clicksInVisitRef.current += 1;
          trackLinkClicked(shopCtx, channel, position, {
            timeToActionMs: getElapsedMs(),
            isFirstClickInVisit: clicksInVisitRef.current === 1,
            clicksInVisit: clicksInVisitRef.current,
          });
        }}
        onContactClick={(channel, position) => {
          markEngaged("interaction");
          trackShopEvent(ANALYTICS_EVENTS.CONTACT_CLICKED, shopCtx, {
            channel_id: channel.id,
            link_position: position,
          });
        }}
      />
    );
  }

  return (
    <div
      data-shop-theme={activeThemeId}
      className="relative min-h-[100dvh] w-full flex flex-col items-center px-4 sm:px-5 pt-4 pb-[max(2rem,env(safe-area-inset-bottom))] overflow-x-hidden"
    >
      {/* Strictly Viewport-Fixed Ambient Background Stack with instant fallback color */}
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-0 z-0 overflow-hidden ${themeConfig.backdrop.base}`}
      >
        {/* Solid + Gradient Fallback Layer rendered immediately */}
        <div className={`absolute inset-0 ${themeConfig.backdrop.base}`} />
        <div className={`absolute inset-0 ${themeConfig.backdrop.gradient}`} />

        {themeConfig.showWallpaper && !bgError && profile.wallpaperUrl && (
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

        <ThemeBackdropDecorations theme={activeThemeId} />

        <div className={`absolute inset-0 ${themeConfig.backdrop.scrim}`} />
      </div>

      {/* Optional Full-Width Seasonal Top Header Band (e.g. Patriotic Navy bar for 4th of July) */}
      {themeConfig.backdrop.topBand && (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute top-0 inset-x-0 h-[66px] z-[1] ${themeConfig.backdrop.topBand}`}
        />
      )}

      {/* Mobile-First Centered Shell */}
      <div className="relative z-10 w-full max-w-[460px] flex-1 flex flex-col gap-4 sm:gap-5">
        <LiquidGlassHeader
          domain={profile.domain}
          isDark={isDark}
          showThemeToggle={canToggleColorMode}
          onToggleTheme={handleToggleTheme}
          onOpenQr={() => {
            markEngaged("interaction");
            trackShopEvent(ANALYTICS_EVENTS.QR_OPENED, shopCtx);
            setQrOpen(true);
          }}
          onShare={handleShare}
          onCopyDomain={handleCopyDomain}
          justShared={justShared}
          themeConfig={themeConfig}
        />

        <main className="flex-1 flex flex-col gap-4">
          {/* Profile Identity Card — immediately visible in SSR for fast FCP/LCP */}
          <section
            aria-labelledby="profile-heading"
            className={
              themeConfig.hero.eyebrowLabel ? "relative mt-2" : "relative"
            }
          >
            {themeConfig.hero.eyebrowLabel && (
              <div className="pointer-events-none absolute -top-3 left-1/2 -translate-x-1/2 z-20">
                <span
                  className={`inline-flex items-center px-3 py-0.5 rounded-full border text-[10px] leading-4 font-bold tracking-[0.08em] uppercase whitespace-nowrap ${themeConfig.hero.eyebrowClass || ""}`}
                >
                  {themeConfig.hero.eyebrowLabel}
                </span>
              </div>
            )}

            <div
              className={`theme-hero-card relative overflow-hidden liquid-glass-card w-full p-4 rounded-lg border flex items-center gap-4 ${themeConfig.hero.card} ${
                themeConfig.hero.eyebrowLabel ? "pt-5" : ""
              }`}
            >
              <div
                aria-hidden="true"
                className="theme-hero-decor pointer-events-none select-none absolute inset-0 overflow-hidden rounded-[inherit]"
              >
                <ThemeHeroDecorations theme={activeThemeId} />
              </div>

              <div
                className={`relative z-10 liquid-glass-pill shrink-0 w-[67px] h-[67px] sm:w-[75px] sm:h-[75px] rounded-full p-[3px] border flex items-center justify-center overflow-hidden transition-transform duration-200 ease-out hover:scale-[1.04] ${themeConfig.hero.avatarRing}`}
              >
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
                  <span
                    className={`font-headline text-headline-md ${themeConfig.hero.avatarFallbackText}`}
                  >
                    {initials || "MS"}
                  </span>
                )}
              </div>

              <div className="relative z-10 min-w-0 flex-1 flex flex-col items-start gap-1 text-left">
                <a
                  href={currentPageHref}
                  onClick={() => {
                    markEngaged("interaction");
                    trackShopEvent(
                      ANALYTICS_EVENTS.PROFILE_HEADER_CLICKED,
                      shopCtx,
                      { destination_url: getCurrentPageUrl() },
                    );
                  }}
                  className={`group inline-flex items-center max-w-full hover:opacity-85 transition-opacity duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 rounded-sm ${themeConfig.storeCard.focusRing}`}
                >
                  <h1
                    id="profile-heading"
                    className={`font-headline text-display-md-mobile sm:text-display-md truncate ${themeConfig.hero.title}`}
                  >
                    {profile.name}
                  </h1>
                </a>
                <p
                  className={`font-body text-body-md text-pretty ${themeConfig.hero.tagline}`}
                >
                  {profile.tagline}
                </p>
              </div>
            </div>
          </section>

          {/* Adaptive Smart Browser Shopping Guide Card */}
          <ShoppingGuideCard
            experience={browserExp}
            themeConfig={themeConfig}
            customHeading={profile.guideTitle}
          />

          {/* Store Web Links Stack from Sheet */}
          <section
            aria-labelledby="store-links-heading"
            className="flex flex-col gap-3"
          >
            <div className="flex items-center justify-center py-0.5">
              <h2
                id="store-links-heading"
                className={`inline-flex items-center font-headline text-lg leading-5 font-semibold tracking-[0.02em] text-shadow-title select-none ${themeConfig.sectionHeading.text}`}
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
                      className={`w-3.5 h-3.5 ${themeConfig.sectionHeading.arrow}`}
                      strokeWidth={2.4}
                    />
                  </span>
                </span>
              </h2>
            </div>

            <ul className="flex flex-col gap-3">
              {channels.map((channel, index) => {
                const isCopied = copiedId === channel.id;
                const badgeTheme = getThemeOrdinalBadge(
                  themeConfig,
                  profile.domain || profile.name,
                  index,
                );
                const cardSurface =
                  themeConfig.storeCard.surfaces[
                    index % themeConfig.storeCard.surfaces.length
                  ];
                const visitBtnClass =
                  themeConfig.storeCard.visitBtns[
                    index % themeConfig.storeCard.visitBtns.length
                  ];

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
                    <article
                      className={`relative overflow-hidden liquid-glass-card group w-full p-3.5 rounded-lg border hover:-translate-y-[2px] transition-all duration-200 ease-out flex flex-col gap-2.5 touch-manipulation ${cardSurface}`}
                    >
                      <ThemeCardCornerDecor
                        theme={activeThemeId}
                        index={index}
                      />

                      {/* Top Row: Ordinal Badge + Title/Domain + Centered Copy Deal Link CTA */}
                      <div className="flex items-center gap-3">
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
                          <h3
                            className={`font-body text-title-md text-shadow-title truncate ${themeConfig.storeCard.title}`}
                          >
                            {channel.actionType === "contact" ? (
                              <a
                                href={buildContactMailHref({
                                  isMobile,
                                  email: channel.href.startsWith("mailto:")
                                    ? channel.href
                                    : CONTACT_EMAIL,
                                  shopName: profile.name,
                                })}
                                target={isMobile ? undefined : "_blank"}
                                rel={
                                  isMobile ? undefined : "noopener noreferrer"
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
                                className={`block max-w-full truncate after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:ring-2 rounded-sm ${themeConfig.storeCard.focusRing}`}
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
                                className={`block max-w-full truncate after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:ring-2 rounded-sm ${themeConfig.storeCard.focusRing}`}
                              >
                                {channel.title}
                              </a>
                            )}
                          </h3>
                          {channel.displayDomain && (
                            <p
                              className={`font-body text-[12px] font-medium leading-4 truncate mt-0.5 ${themeConfig.storeCard.domain}`}
                            >
                              {channel.displayDomain}
                            </p>
                          )}
                        </div>

                        {/* TikTok copy-first: primary "Copy Deal Link" CTA.
                            Other platforms: direct-open "Visit store" CTA on all viewports + desktop secondary "Copy Deal Link". */}
                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() =>
                              handleCopyChannelUrl(channel, index + 1)
                            }
                            aria-label={`Copy deal link for ${channel.title}`}
                            title={`Copy ${channel.displayDomain || channel.href}`}
                            className={`relative z-10 shrink-0 items-center justify-center gap-1.5 rounded-full border transition-all duration-150 active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 touch-manipulation cursor-pointer whitespace-nowrap ${themeConfig.storeCard.focusRing} ${
                              isVisitFirst
                                ? "hidden md:inline-flex px-2.5 min-h-[32px] text-label-sm"
                                : "inline-flex copy-cta-primary px-3 sm:px-3.5 min-h-[36px] text-[12px] sm:text-[12.5px] leading-4 tracking-[0.01em] font-semibold hover:-translate-y-[0.5px]"
                            } ${
                              isCopied
                                ? themeConfig.storeCard.copyBtnCopied
                                : isVisitFirst
                                  ? themeConfig.storeCard.copyBtnVisitFirst
                                  : themeConfig.storeCard.copyBtnDefault
                            }`}
                          >
                            {isCopied ? (
                              <>
                                <Check
                                  className={`w-3.5 h-3.5 shrink-0 ${themeConfig.storeCard.copyIconCopied}`}
                                  strokeWidth={2.4}
                                  aria-hidden="true"
                                />
                                <span>Copied!</span>
                              </>
                            ) : (
                              <>
                                <Copy
                                  className="w-3.5 h-3.5 shrink-0"
                                  strokeWidth={isVisitFirst ? 2 : 2.3}
                                  aria-hidden="true"
                                />
                                <span>Copy Deal Link</span>
                              </>
                            )}
                          </button>

                          {isVisitFirst && (
                            <span
                              aria-hidden="true"
                              className={`copy-cta-primary inline-flex pointer-events-none items-center justify-center gap-1.5 md:gap-1 px-3.5 md:px-2.5 min-h-[36px] md:min-h-[32px] rounded-full border text-[12.5px] md:text-label-sm leading-4 tracking-[0.01em] font-semibold whitespace-nowrap transition-all duration-150 group-active:scale-[0.96] ${visitBtnClass}`}
                            >
                              {channel.actionType === "contact" ? (
                                <>
                                  <Mail className="w-3.5 h-3.5 shrink-0" />
                                  <span>Contact</span>
                                </>
                              ) : (
                                <>
                                  <span>Visit store</span>
                                  <ArrowUpRight className="w-3.5 h-3.5 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                                </>
                              )}
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Full-Width Link Description (supports Google Sheets Col 2 rich formatting) */}
                      <p
                        className={`w-full font-body text-body-sm break-words text-pretty leading-relaxed text-left ${
                          channel.subtitleRich ? "whitespace-pre-line" : ""
                        } ${themeConfig.storeCard.subtitle}`}
                      >
                        {channel.subtitleRich && channel.subtitleRich.length > 0
                          ? channel.subtitleRich.map((seg, segIdx) => {
                              const hasFormatting = Boolean(
                                seg.color ||
                                  seg.bold ||
                                  seg.italic ||
                                  seg.underline ||
                                  seg.strikethrough,
                              );
                              if (!hasFormatting) {
                                return <span key={segIdx}>{seg.text}</span>;
                              }

                              const inlineStyle: CSSProperties & {
                                "--rt-light"?: string;
                                "--rt-dark"?: string;
                              } = {};
                              if (seg.color) {
                                inlineStyle["--rt-light"] = seg.color;
                                inlineStyle["--rt-dark"] =
                                  seg.darkColor || seg.color;
                              }
                              if (seg.underline && seg.strikethrough) {
                                inlineStyle.textDecorationLine =
                                  "underline line-through";
                              }

                              const classNames = [
                                seg.color ? "sheet-rich-color" : "",
                                seg.bold ? "font-bold" : "",
                                seg.italic ? "italic" : "",
                                seg.underline && !seg.strikethrough
                                  ? "underline underline-offset-2"
                                  : "",
                                seg.strikethrough && !seg.underline
                                  ? "line-through"
                                  : "",
                                seg.underline && seg.strikethrough
                                  ? "underline-offset-2"
                                  : "",
                              ]
                                .filter(Boolean)
                                .join(" ");

                              return (
                                <span
                                  key={segIdx}
                                  style={
                                    Object.keys(inlineStyle).length > 0
                                      ? inlineStyle
                                      : undefined
                                  }
                                  className={classNames || undefined}
                                >
                                  {seg.text}
                                </span>
                              );
                            })
                          : channel.subtitle}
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
            className={`animate-toast-in liquid-glass-pill px-4 py-2.5 rounded-full text-label-sm shadow-lg whitespace-nowrap ${themeConfig.toast.pill}`}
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
          themeConfig={themeConfig}
        />
      )}
    </div>
  );
}
