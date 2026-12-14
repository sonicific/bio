"use client";

import type { ChannelLinkItem, ShopData, ShopProfile } from "@/lib/mintify-data";
import { withPostHog } from "@/lib/posthog-client";

export type InAppBrowserType =
  | "tiktok"
  | "instagram"
  | "facebook"
  | "messenger"
  | "zalo"
  | "threads"
  | "line"
  | "twitter"
  | "snapchat"
  | "wechat"
  | "other_webview"
  | "none";

export type DeviceCategory = "mobile" | "tablet" | "desktop";

export type CopyMethod = "clipboard_api" | "exec_command" | "failed";

export interface ShopAnalyticsContext {
  shop_id: string;
  shop_tab: string;
  shop_name: string;
  shop_domain: string;
  shop_url: string;
  shop_source: ShopData["source"];
  shop_link_count: number;
}

export interface LinkAnalyticsContext {
  channel_id: string;
  channel_title: string;
  channel_domain: string;
  link_title: string;
  link_domain: string;
  link_url: string;
  destination_url: string;
  link_key: string;
  link_position: number;
  position: number;
  category: string;
  source_page: string;
  action_type: ChannelLinkItem["actionType"];
}

export interface VisitorEnvironment {
  in_app_browser: InAppBrowserType;
  is_in_app_browser: boolean;
  device_category: DeviceCategory;
  referrer_domain: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;
}

export const ANALYTICS_EVENTS = {
  SHOP_VIEWED: "shop_viewed",
  SHOP_ENGAGED: "shop_engaged",
  SHOP_SESSION_SUMMARY: "shop_session_summary",
  STORE_IMPRESSION: "store_impression",
  LINK_COPIED: "store_channel_link_copied",
  LINK_COPY_FAILED: "store_channel_link_copy_failed",
  LINK_CLICKED: "store_channel_clicked",
  PROFILE_HEADER_CLICKED: "profile_header_clicked",
  PROFILE_DOMAIN_COPIED: "profile_domain_copied",
  PROFILE_SHARED: "profile_shared",
  THEME_TOGGLED: "theme_toggled",
  QR_OPENED: "qr_code_opened",
  QR_LINK_COPIED: "qr_link_copied",
  QR_DOWNLOADED: "qr_code_downloaded",
  CONTACT_OPENED: "contact_modal_opened",
  CONTACT_EMAIL_COPIED: "contact_email_copied",
  CONTACT_SUBMITTED: "contact_inquiry_submitted",
  CONTACT_FAILED: "contact_inquiry_failed",
} as const;

export function detectInAppBrowser(userAgent: string): InAppBrowserType {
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

export function detectDeviceCategory(userAgent: string): DeviceCategory {
  const ua = userAgent || "";
  if (/iPad|Tablet|PlayBook|Silk|(android(?!.*mobile))/i.test(ua)) {
    return "tablet";
  }
  if (/Mobi|Android|iPhone|iPod|BlackBerry|IEMobile|Opera Mini/i.test(ua)) {
    return "mobile";
  }
  return "desktop";
}

export function extractHostname(rawUrl: string | undefined): string {
  if (!rawUrl) return "";
  if (rawUrl.startsWith("mailto:")) return rawUrl.slice(7);
  try {
    const parsed = new URL(
      /^https?:\/\//i.test(rawUrl) ? rawUrl : `https://${rawUrl}`,
    );
    return parsed.hostname.replace(/^www\./i, "").toLowerCase();
  } catch {
    return rawUrl.trim().toLowerCase();
  }
}

export function getVisitorEnvironment(): VisitorEnvironment {
  if (typeof window === "undefined") {
    return {
      in_app_browser: "none",
      is_in_app_browser: false,
      device_category: "desktop",
      referrer_domain: "direct",
    };
  }

  const ua = navigator.userAgent || "";
  const inAppBrowser = detectInAppBrowser(ua);
  const deviceCategory = detectDeviceCategory(ua);
  const referrerDomain = document.referrer
    ? extractHostname(document.referrer) || "direct"
    : "direct";

  const params = new URLSearchParams(window.location.search);
  const utm: Partial<VisitorEnvironment> = {};
  const utmKeys = [
    "utm_source",
    "utm_medium",
    "utm_campaign",
    "utm_content",
    "utm_term",
  ] as const;

  for (const key of utmKeys) {
    const val = params.get(key)?.trim();
    if (val) utm[key] = val;
  }

  return {
    in_app_browser: inAppBrowser,
    is_in_app_browser: inAppBrowser !== "none",
    device_category: deviceCategory,
    referrer_domain: referrerDomain,
    ...utm,
  };
}

export function buildShopContext(shopData: ShopData): ShopAnalyticsContext {
  const { profile, channels, source } = shopData;
  const shopId = (profile.tabName || profile.domain || profile.name)
    .trim()
    .toLowerCase();

  return {
    shop_id: shopId,
    shop_tab: profile.tabName,
    shop_name: profile.name,
    shop_domain: profile.domain,
    shop_url: profile.fullUrl,
    shop_source: source,
    shop_link_count: channels.length,
  };
}

export function buildShopContextFromProfile(
  profile: Pick<ShopProfile, "tabName" | "name" | "domain" | "fullUrl">,
  extra?: { source?: ShopData["source"]; linkCount?: number },
): ShopAnalyticsContext {
  const shopId = (profile.tabName || profile.domain || profile.name)
    .trim()
    .toLowerCase();

  return {
    shop_id: shopId,
    shop_tab: profile.tabName,
    shop_name: profile.name,
    shop_domain: profile.domain,
    shop_url: profile.fullUrl,
    shop_source: extra?.source ?? "google-sheet",
    shop_link_count: extra?.linkCount ?? 0,
  };
}

export function buildLinkContext(
  shopCtx: ShopAnalyticsContext,
  channel: ChannelLinkItem,
  position: number,
): LinkAnalyticsContext {
  const linkDomain =
    channel.displayDomain?.trim() || extractHostname(channel.href) || channel.title;
  const linkKey = `${shopCtx.shop_domain} :: ${channel.title} (${linkDomain})`;
  const sourcePage =
    typeof window !== "undefined" ? window.location.pathname : "/";

  return {
    channel_id: channel.id,
    channel_title: channel.title,
    channel_domain: linkDomain,
    link_title: channel.title,
    link_domain: linkDomain,
    link_url: channel.href,
    destination_url: channel.href,
    link_key: linkKey,
    link_position: position,
    position,
    category: String(channel.icon || "website"),
    source_page: sourcePage,
    action_type: channel.actionType,
  };
}

/**
 * Clipboard copy helper with a DOM fallback for TikTok/Instagram/Facebook/Zalo in-app browsers
 * where navigator.clipboard.writeText can be restricted.
 */
export async function copyTextToClipboard(
  text: string,
): Promise<{ ok: boolean; method: CopyMethod }> {
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return { ok: true, method: "clipboard_api" };
    } catch {
      // Fall through to execCommand fallback
    }
  }

  if (typeof document !== "undefined") {
    try {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.top = "-9999px";
      textarea.style.left = "-9999px";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      textarea.setSelectionRange(0, textarea.value.length);
      const copied = document.execCommand("copy");
      document.body.removeChild(textarea);
      if (copied) {
        return { ok: true, method: "exec_command" };
      }
    } catch {
      // Fall through to failure
    }
  }

  return { ok: false, method: "failed" };
}

function captureSafe(
  eventName: string,
  properties: Record<string, unknown>,
  options?: { sendInstantly?: boolean },
) {
  withPostHog(
    (posthog) => {
      posthog.capture(
        eventName,
        properties,
        options?.sendInstantly ? { transport: "sendBeacon" } : undefined,
      );
    },
    { urgent: Boolean(options?.sendInstantly) },
  );
}

export function registerShopSessionContext(shopCtx: ShopAnalyticsContext) {
  const env = getVisitorEnvironment();
  withPostHog((posthog) => {
    posthog.register_for_session({
      shop_id: shopCtx.shop_id,
      shop_tab: shopCtx.shop_tab,
      shop_name: shopCtx.shop_name,
      shop_domain: shopCtx.shop_domain,
      shop_source: shopCtx.shop_source,
      in_app_browser: env.in_app_browser,
      is_in_app_browser: env.is_in_app_browser,
      device_category: env.device_category,
    });
  });
}

export function trackShopViewed(
  shopCtx: ShopAnalyticsContext,
  theme: "dark" | "light",
) {
  const env = getVisitorEnvironment();
  captureSafe(ANALYTICS_EVENTS.SHOP_VIEWED, {
    ...shopCtx,
    ...env,
    theme,
    route_path: typeof window !== "undefined" ? window.location.pathname : "/",
  });
}

export function trackShopEngaged(
  shopCtx: ShopAnalyticsContext,
  trigger: "dwell_5s" | "scroll" | "interaction",
  elapsedMs: number,
) {
  const env = getVisitorEnvironment();
  captureSafe(ANALYTICS_EVENTS.SHOP_ENGAGED, {
    ...shopCtx,
    ...env,
    engagement_trigger: trigger,
    elapsed_ms: Math.max(0, Math.round(elapsedMs)),
  });
}

export function trackShopSessionSummary(
  shopCtx: ShopAnalyticsContext,
  summary: {
    timeSpentSeconds: number;
    linksCopiedCount: number;
    linksClickedCount: number;
    cardsImpressedCount?: number;
    didCopyLink: boolean;
    didClickLink: boolean;
    didInteract: boolean;
    maxScrollDepthPct: number;
  },
) {
  const env = getVisitorEnvironment();
  captureSafe(
    ANALYTICS_EVENTS.SHOP_SESSION_SUMMARY,
    {
      ...shopCtx,
      ...env,
      time_spent_seconds: summary.timeSpentSeconds,
      links_copied_count: summary.linksCopiedCount,
      links_clicked_count: summary.linksClickedCount,
      cards_impressed_count: summary.cardsImpressedCount ?? 0,
      did_copy_link: summary.didCopyLink,
      did_click_link: summary.didClickLink,
      did_interact: summary.didInteract,
      max_scroll_depth_pct: summary.maxScrollDepthPct,
    },
    { sendInstantly: true },
  );
}

export function trackLinkImpression(
  shopCtx: ShopAnalyticsContext,
  channel: ChannelLinkItem,
  position: number,
  meta: {
    visibleRatio: number;
    dwellMs: number;
    timeSinceVisitMs: number;
    impressionsInVisit: number;
  },
) {
  const env = getVisitorEnvironment();
  const linkCtx = buildLinkContext(shopCtx, channel, position);
  captureSafe(ANALYTICS_EVENTS.STORE_IMPRESSION, {
    ...shopCtx,
    ...linkCtx,
    ...env,
    visible_ratio: Math.round(Math.max(0, Math.min(1, meta.visibleRatio)) * 100) / 100,
    dwell_ms: Math.max(0, Math.round(meta.dwellMs)),
    time_since_visit_ms: Math.max(0, Math.round(meta.timeSinceVisitMs)),
    impressions_in_visit: meta.impressionsInVisit,
  });
}

// Short anti-spam throttle window (ms) to prevent accidental double-tap inflation per link
const recentEventTimestamps = new Map<string, number>();

function shouldThrottleEvent(key: string, windowMs = 600): boolean {
  const now = Date.now();
  const prev = recentEventTimestamps.get(key) || 0;
  if (now - prev < windowMs) return true;
  recentEventTimestamps.set(key, now);
  return false;
}

export function trackLinkCopied(
  shopCtx: ShopAnalyticsContext,
  channel: ChannelLinkItem,
  position: number,
  meta: {
    copyMethod: CopyMethod;
    timeToActionMs: number;
    isFirstCopyInVisit: boolean;
    copiesInVisit: number;
  },
) {
  // Only capture when copy succeeded, and guard against rapid double-tap spam
  if (meta.copyMethod === "failed") return;
  if (shouldThrottleEvent(`copy:${shopCtx.shop_id}:${channel.id}`, 600)) return;

  const env = getVisitorEnvironment();
  const linkCtx = buildLinkContext(shopCtx, channel, position);
  captureSafe(ANALYTICS_EVENTS.LINK_COPIED, {
    ...shopCtx,
    ...linkCtx,
    ...env,
    copy_method: meta.copyMethod,
    copy_success: true,
    time_to_action_ms: Math.max(0, Math.round(meta.timeToActionMs)),
    is_first_copy_in_visit: meta.isFirstCopyInVisit,
    copies_in_visit: meta.copiesInVisit,
  });
}

export function trackLinkCopyFailed(
  shopCtx: ShopAnalyticsContext,
  channel: ChannelLinkItem,
  position: number,
) {
  const env = getVisitorEnvironment();
  const linkCtx = buildLinkContext(shopCtx, channel, position);
  captureSafe(ANALYTICS_EVENTS.LINK_COPY_FAILED, {
    ...shopCtx,
    ...linkCtx,
    ...env,
    copy_method: "failed",
    copy_success: false,
  });
}

export function trackLinkClicked(
  shopCtx: ShopAnalyticsContext,
  channel: ChannelLinkItem,
  position: number,
  meta: {
    timeToActionMs: number;
    isFirstClickInVisit: boolean;
    clicksInVisit: number;
  },
) {
  const env = getVisitorEnvironment();
  const linkCtx = buildLinkContext(shopCtx, channel, position);
  captureSafe(
    ANALYTICS_EVENTS.LINK_CLICKED,
    {
      ...shopCtx,
      ...linkCtx,
      ...env,
      time_to_action_ms: Math.max(0, Math.round(meta.timeToActionMs)),
      is_first_click_in_visit: meta.isFirstClickInVisit,
      clicks_in_visit: meta.clicksInVisit,
    },
    { sendInstantly: true },
  );
}

export function trackShopEvent(
  eventName: string,
  shopCtx: ShopAnalyticsContext,
  extra: Record<string, unknown> = {},
) {
  const env = getVisitorEnvironment();
  captureSafe(eventName, {
    ...shopCtx,
    ...env,
    ...extra,
  });
}
