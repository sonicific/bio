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
  if (/BytedanceWebview|TikTok|musical_ly|Trill/i.test(ua)) return "tiktok";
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

function detectMobileOsHint(userAgent: string, maxTouchPoints = 0): MobileOsHint {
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

const OTHER_IN_APP_NAMES: Partial<Record<InAppBrowserType, string>> = {
  zalo: "Zalo Browser",
  threads: "Threads Browser",
  line: "LINE Browser",
  twitter: "X Browser",
  snapchat: "Snapchat Browser",
  wechat: "WeChat Browser",
  other_webview: "In-App Browser",
};

function getRecommendedExternalBrowser(osHint: MobileOsHint): {
  label: string;
  iconVariant: BrowserIconVariant;
} {
  if (osHint === "ios") {
    return { label: "Safari or Chrome", iconVariant: "both" };
  }
  if (osHint === "android") {
    return { label: "Chrome", iconVariant: "chrome" };
  }
  return { label: "Chrome or Safari", iconVariant: "both" };
}

export function resolveBrowserExperience(
  userAgent: string,
  options?: { maxTouchPoints?: number; previewOverride?: string | null },
): BrowserExperienceProfile {
  const maxTouchPoints = options?.maxTouchPoints ?? 0;
  const preview = options?.previewOverride?.trim().toLowerCase() || null;

  const osHint: MobileOsHint =
    preview === "safari"
      ? "ios"
      : preview === "chrome"
        ? "android"
        : detectMobileOsHint(userAgent, maxTouchPoints);

  const recommended = getRecommendedExternalBrowser(osHint);

  let inAppBrowser = detectInAppBrowserFromUa(userAgent);
  let deviceCategory = detectDeviceCategoryFromUa(userAgent, maxTouchPoints);
  let nativeBrowser = detectNativeBrowser(userAgent);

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

  if (inAppBrowser === "tiktok") {
    return {
      environment: "tiktok",
      mode: "copy_first",
      inAppBrowser,
      deviceCategory,
      osHint,
      badgeLabel: "TikTok Browser",
      guideHeading: "Shopping from TikTok?",
      guideSubtitle: "TikTok's built-in browser may limit checkout & sign-in:",
      guideActionText: `Tap Copy link below → Paste in ${recommended.label} (or tap ⋯ → Open in browser).`,
      iconVariant: recommended.iconVariant,
      recommendedExternalBrowser: recommended.label,
    };
  }

  if (inAppBrowser === "instagram") {
    return {
      environment: "instagram",
      mode: "copy_first",
      inAppBrowser,
      deviceCategory,
      osHint,
      badgeLabel: "Instagram Browser",
      guideHeading: "Shopping from Instagram?",
      guideSubtitle: "For faster checkout outside Instagram:",
      guideActionText: `Tap Copy link → Open ${recommended.label} (or tap ⋯ top-right → Open in browser).`,
      iconVariant: recommended.iconVariant,
      recommendedExternalBrowser: recommended.label,
    };
  }

  if (inAppBrowser === "facebook" || inAppBrowser === "messenger") {
    const appLabel =
      inAppBrowser === "messenger" ? "Messenger Browser" : "Facebook Browser";
    return {
      environment: inAppBrowser,
      mode: "copy_first",
      inAppBrowser,
      deviceCategory,
      osHint,
      badgeLabel: appLabel,
      guideHeading: "Open in Default Browser",
      guideSubtitle: "For the smoothest checkout experience:",
      guideActionText: `Tap ⋯ top-right → Open in external browser, or tap Copy link below.`,
      iconVariant: recommended.iconVariant,
      recommendedExternalBrowser: recommended.label,
    };
  }

  if (inAppBrowser !== "none") {
    return {
      environment: "other_in_app",
      mode: "copy_first",
      inAppBrowser,
      deviceCategory,
      osHint,
      badgeLabel: OTHER_IN_APP_NAMES[inAppBrowser] ?? "In-App Browser",
      guideHeading: "Ready to Shop?",
      guideSubtitle: "For the best shopping experience:",
      guideActionText: `Copy link → Open ${recommended.label} → Paste & Shop!`,
      iconVariant: recommended.iconVariant,
      recommendedExternalBrowser: recommended.label,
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
      inAppBrowser: "none",
      deviceCategory: "desktop",
      osHint: "other",
      badgeLabel: "Direct Access",
      guideHeading: "Ready to Shop",
      guideSubtitle: "You're on a desktop browser — no copy-paste needed:",
      guideActionText: "Click any store below to visit directly, or use the copy icon anytime.",
      iconVariant,
      recommendedExternalBrowser: "your browser",
    };
  }

  if (nativeBrowser === "chrome") {
    return {
      environment: "chrome",
      mode: "visit_first",
      inAppBrowser: "none",
      deviceCategory,
      osHint,
      badgeLabel: "Chrome",
      guideHeading: "Ready to Shop",
      guideSubtitle: "You're already in Chrome for the best experience:",
      guideActionText: "Tap Visit store below to shop directly — no copy-paste needed!",
      iconVariant: "chrome",
      recommendedExternalBrowser: "Chrome",
    };
  }

  if (nativeBrowser === "safari") {
    return {
      environment: "safari",
      mode: "visit_first",
      inAppBrowser: "none",
      deviceCategory,
      osHint,
      badgeLabel: "Safari",
      guideHeading: "Ready to Shop",
      guideSubtitle: "You're already in Safari for the best experience:",
      guideActionText: "Tap Visit store below to shop directly — no copy-paste needed!",
      iconVariant: "safari",
      recommendedExternalBrowser: "Safari",
    };
  }

  return {
    environment: "mobile_browser",
    mode: "visit_first",
    inAppBrowser: "none",
    deviceCategory,
    osHint,
    badgeLabel: "Direct Access",
    guideHeading: "Ready to Shop",
    guideSubtitle: "Your browser supports direct store visits:",
    guideActionText: "Tap Visit store below to open directly, or copy any link to share.",
    iconVariant: "both",
    recommendedExternalBrowser: recommended.label,
  };
}

// Default SSR snapshot — matches the original universal guide so static HTML has zero CLS
export const SERVER_BROWSER_EXPERIENCE: BrowserExperienceProfile = {
  environment: "other_in_app",
  mode: "copy_first",
  inAppBrowser: "none",
  deviceCategory: "mobile",
  osHint: "other",
  badgeLabel: "",
  guideHeading: "Ready to Shop?",
  guideSubtitle: "For the best shopping experience:",
  guideActionText: "Copy Link → Open Chrome or Safari → Paste & Shop!",
  iconVariant: "both",
  recommendedExternalBrowser: "Chrome or Safari",
};

let cachedClientProfile: BrowserExperienceProfile | null = null;
let cachedClientKey = "";

export function getClientBrowserExperience(): BrowserExperienceProfile {
  if (typeof window === "undefined") {
    return SERVER_BROWSER_EXPERIENCE;
  }

  const ua = navigator.userAgent || "";
  const maxTouchPoints = navigator.maxTouchPoints || 0;
  const host = window.location.hostname.toLowerCase();
  const isLocalDev =
    process.env.NODE_ENV !== "production" ||
    host === "localhost" ||
    host === "127.0.0.1";
  const previewOverride = isLocalDev
    ? new URLSearchParams(window.location.search).get("preview_browser")
    : null;

  const key = `${ua}|${maxTouchPoints}|${previewOverride || ""}`;
  if (cachedClientProfile && cachedClientKey === key) {
    return cachedClientProfile;
  }

  cachedClientKey = key;
  cachedClientProfile = resolveBrowserExperience(ua, {
    maxTouchPoints,
    previewOverride,
  });
  return cachedClientProfile;
}

export function subscribeBrowserExperience(): () => void {
  return () => {};
}
