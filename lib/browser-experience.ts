import type { DeviceCategory, InAppBrowserType } from "@/lib/analytics";

export type BrowserEnvironmentId =
  | "tiktok"
  | "instagram"
  | "facebook"
  | "messenger"
  | "other_in_app"
  | "chrome"
  | "safari"
  | "desktop"
  | "mobile_browser";

export type BrowserExperienceMode = "copy_first" | "visit_first";

export type BrowserIconVariant = "both" | "chrome" | "safari" | "desktop";

export type MobileOsHint = "ios" | "android" | "other";

export interface BrowserExperienceProfile {
  environment: BrowserEnvironmentId;
  mode: BrowserExperienceMode;
  inAppBrowser: InAppBrowserType;
  deviceCategory: DeviceCategory;
  osHint: MobileOsHint;
  badgeLabel: string;
  guideHeading: string;
  guideSubtitle: string;
  guideActionText: string;
  iconVariant: BrowserIconVariant;
  recommendedExternalBrowser: string;
}

export function detectInAppBrowserFromUa(userAgent: string): InAppBrowserType {
  const ua = userAgent || "";
  if (
    /BytedanceWebview|TikTok|musical_ly|Trill|TTWebView|ByteLocale|Aweme|JsSdk/i.test(
      ua,
    )
  ) {
    return "tiktok";
  }
  if (/Instagram/i.test(ua)) return "instagram";
  if (/Barcelona/i.test(ua)) return "threads";
  if (/Messenger|FB_IAB.*Orca/i.test(ua)) return "messenger";
  if (/FBAN|FBAV|FB_IAB|FBIOS/i.test(ua)) return "facebook";
  if (/Zalo/i.test(ua)) return "zalo";
  if (/\bLine\//i.test(ua)) return "line";
  if (/Twitter|X-Client/i.test(ua)) return "twitter";
  if (/Snapchat/i.test(ua)) return "snapchat";
  if (/MicroMessenger/i.test(ua)) return "wechat";
  if (/; wv\)|\bWebView\b/i.test(ua)) return "other_webview";
  // iOS WKWebView omits "Safari/" from UA while keeping AppleWebKit
  if (
    /iPhone|iPad|iPod/i.test(ua) &&
    /AppleWebKit/i.test(ua) &&
    !/Safari\//i.test(ua) &&
    !/CriOS|FxiOS|EdgiOS|OPiOS/i.test(ua)
  ) {
    return "other_webview";
  }
  return "none";
}

export function detectDeviceCategoryFromUa(
  userAgent: string,
  maxTouchPoints = 0,
): DeviceCategory {
  const ua = userAgent || "";
  if (
    /iPad|Tablet|PlayBook|Silk|(android(?!.*mobile))/i.test(ua) ||
    (/Macintosh/i.test(ua) && maxTouchPoints > 1)
  ) {
    return "tablet";
  }
  if (/Mobi|Android|iPhone|iPod|BlackBerry|IEMobile|Opera Mini/i.test(ua)) {
    return "mobile";
  }
  return "desktop";
}

function detectMobileOsHint(
  userAgent: string,
  maxTouchPoints = 0,
): MobileOsHint {
  const ua = userAgent || "";
  if (
    /iPhone|iPad|iPod/i.test(ua) ||
    (/Macintosh/i.test(ua) && maxTouchPoints > 1)
  ) {
    return "ios";
  }
  if (/Android/i.test(ua)) {
    return "android";
  }
  return "other";
}

function detectNativeBrowser(
  userAgent: string,
): "chrome" | "safari" | "edge" | "firefox" | "samsung" | "other" {
  const ua = userAgent || "";
  if (/Edg|EdgiOS|EdgA/i.test(ua)) return "edge";
  if (/SamsungBrowser/i.test(ua)) return "samsung";
  if (/OPR\/|Opera|OPiOS/i.test(ua)) return "other";
  if (/Firefox|FxiOS/i.test(ua)) return "firefox";
  if (/CriOS|Chrome|Chromium/i.test(ua)) return "chrome";
  if (/Safari/i.test(ua)) return "safari";
  return "other";
}

const GUIDE_HEADING = "🔥 Today's Hottest Deals!";
const GUIDE_SUBTITLE = "Found a deal you love? Here's how to grab it:";
const COPY_FIRST_ACTION_TEXT =
  "Copy Deal Link → Open Chrome or Safari → Paste & Shop!";
const DESKTOP_VISIT_FIRST_ACTION_TEXT =
  "Click Visit store below to open directly, or Copy Deal Link anytime.";
const MOBILE_VISIT_FIRST_ACTION_TEXT =
  "Tap Visit store below to open any deal directly.";

export function resolveBrowserExperience(
  userAgent: string,
  options?: {
    maxTouchPoints?: number;
    viewportWidth?: number;
    previewOverride?: string | null;
  },
): BrowserExperienceProfile {
  const maxTouchPoints = options?.maxTouchPoints ?? 0;
  const viewportWidth = options?.viewportWidth ?? 0;
  const preview = options?.previewOverride?.trim().toLowerCase() || null;

  const osHint: MobileOsHint =
    preview === "safari"
      ? "ios"
      : preview === "chrome"
        ? "android"
        : detectMobileOsHint(userAgent, maxTouchPoints);

  let inAppBrowser = detectInAppBrowserFromUa(userAgent);
  let deviceCategory = detectDeviceCategoryFromUa(userAgent, maxTouchPoints);
  let nativeBrowser = detectNativeBrowser(userAgent);

  // Treat narrow viewports as mobile so responsive copy matches the mobile button layout
  if (viewportWidth > 0 && viewportWidth < 768 && preview !== "desktop") {
    deviceCategory = "mobile";
  }

  if (preview === "tiktok") {
    inAppBrowser = "tiktok";
    deviceCategory = "mobile";
  } else if (preview === "instagram") {
    inAppBrowser = "instagram";
    deviceCategory = "mobile";
  } else if (preview === "facebook") {
    inAppBrowser = "facebook";
    deviceCategory = "mobile";
  } else if (preview === "messenger") {
    inAppBrowser = "messenger";
    deviceCategory = "mobile";
  } else if (preview === "chrome") {
    inAppBrowser = "none";
    deviceCategory = "mobile";
    nativeBrowser = "chrome";
  } else if (preview === "safari") {
    inAppBrowser = "none";
    deviceCategory = "mobile";
    nativeBrowser = "safari";
  } else if (preview === "desktop") {
    inAppBrowser = "none";
    deviceCategory = "desktop";
  }

  // Only TikTok in-app browser requires copy-first ("Copy Deal Link") flow
  if (inAppBrowser === "tiktok") {
    return {
      environment: "tiktok",
      mode: "copy_first",
      inAppBrowser,
      deviceCategory,
      osHint,
      badgeLabel: "TikTok Browser",
      guideHeading: GUIDE_HEADING,
      guideSubtitle: GUIDE_SUBTITLE,
      guideActionText: COPY_FIRST_ACTION_TEXT,
      iconVariant: "both",
      recommendedExternalBrowser: "Chrome or Safari",
    };
  }

  if (deviceCategory === "desktop") {
    const iconVariant: BrowserIconVariant =
      nativeBrowser === "chrome"
        ? "chrome"
        : nativeBrowser === "safari"
          ? "safari"
          : "desktop";
    return {
      environment: "desktop",
      mode: "visit_first",
      inAppBrowser,
      deviceCategory: "desktop",
      osHint: "other",
      badgeLabel: "Direct Access",
      guideHeading: GUIDE_HEADING,
      guideSubtitle: GUIDE_SUBTITLE,
      guideActionText: DESKTOP_VISIT_FIRST_ACTION_TEXT,
      iconVariant,
      recommendedExternalBrowser: "your browser",
    };
  }

  // All non-TikTok mobile/tablet platforms (Safari, Chrome, Instagram, Facebook, etc.) open links directly
  const mobileEnvironment: BrowserEnvironmentId =
    inAppBrowser === "instagram"
      ? "instagram"
      : inAppBrowser === "facebook" || inAppBrowser === "messenger"
        ? inAppBrowser
        : inAppBrowser !== "none"
          ? "other_in_app"
          : nativeBrowser === "chrome"
            ? "chrome"
            : nativeBrowser === "safari"
              ? "safari"
              : "mobile_browser";

  const mobileIconVariant: BrowserIconVariant =
    nativeBrowser === "chrome"
      ? "chrome"
      : nativeBrowser === "safari"
        ? "safari"
        : osHint === "ios"
          ? "safari"
          : osHint === "android"
            ? "chrome"
            : "both";

  return {
    environment: mobileEnvironment,
    mode: "visit_first",
    inAppBrowser,
    deviceCategory,
    osHint,
    badgeLabel: "Direct Access",
    guideHeading: GUIDE_HEADING,
    guideSubtitle: GUIDE_SUBTITLE,
    guideActionText: MOBILE_VISIT_FIRST_ACTION_TEXT,
    iconVariant: mobileIconVariant,
    recommendedExternalBrowser: "your browser",
  };
}

// Default SSR snapshot — defaults to visit_first so non-TikTok visitors see direct-open CTA with zero flash
export const SERVER_BROWSER_EXPERIENCE: BrowserExperienceProfile = {
  environment: "mobile_browser",
  mode: "visit_first",
  inAppBrowser: "none",
  deviceCategory: "mobile",
  osHint: "other",
  badgeLabel: "Direct Access",
  guideHeading: GUIDE_HEADING,
  guideSubtitle: GUIDE_SUBTITLE,
  guideActionText: MOBILE_VISIT_FIRST_ACTION_TEXT,
  iconVariant: "both",
  recommendedExternalBrowser: "your browser",
};

let cachedClientProfile: BrowserExperienceProfile | null = null;
let cachedClientKey = "";

export function getClientBrowserExperience(): BrowserExperienceProfile {
  if (typeof window === "undefined") {
    return SERVER_BROWSER_EXPERIENCE;
  }

  const ua = navigator.userAgent || "";
  const maxTouchPoints = navigator.maxTouchPoints || 0;
  const viewportWidth = window.innerWidth || 0;
  const isNarrowViewport = viewportWidth > 0 && viewportWidth < 768;
  const host = window.location.hostname.toLowerCase();
  const isLocalDev =
    process.env.NODE_ENV !== "production" ||
    host === "localhost" ||
    host === "127.0.0.1";
  const previewOverride = isLocalDev
    ? new URLSearchParams(window.location.search).get("preview_browser")
    : null;

  const key = `${ua}|${maxTouchPoints}|${isNarrowViewport ? "m" : "d"}|${previewOverride || ""}`;
  if (cachedClientProfile && cachedClientKey === key) {
    return cachedClientProfile;
  }

  cachedClientKey = key;
  cachedClientProfile = resolveBrowserExperience(ua, {
    maxTouchPoints,
    viewportWidth,
    previewOverride,
  });
  return cachedClientProfile;
}

export function subscribeBrowserExperience(callback: () => void): () => void {
  if (typeof window === "undefined" || !window.matchMedia) {
    return () => {};
  }
  const mql = window.matchMedia("(max-width: 767px)");
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}
