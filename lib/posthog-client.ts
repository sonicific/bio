"use client";

import type { PostHog } from "posthog-js";

const BOT_UA_REGEX =
  /bot|crawler|spider|crawling|headlesschrome|phantomjs|slurp|bingpreview|lighthouse|pagespeed/i;

const MAX_QUEUED_CALLS = 64;

let loadedClient: PostHog | null = null;
let loadPromise: Promise<PostHog | null> | null = null;
let initScheduled = false;
const pendingCalls: Array<(ph: PostHog) => void> = [];

export function isExcludedAnalyticsPath(pathname: string): boolean {
  const normalized = pathname.trim();
  return (
    normalized === "" ||
    normalized === "/" ||
    normalized === "/analytics" ||
    normalized.startsWith("/analytics/")
  );
}

function isLikelyBot(): boolean {
  if (typeof navigator === "undefined") return false;
  if (navigator.webdriver) return true;
  return BOT_UA_REGEX.test(navigator.userAgent || "");
}

function resolveEnvironment(): "development" | "preview" | "production" {
  if (typeof window === "undefined") return "production";
  const host = window.location.hostname.toLowerCase();
  if (
    host === "localhost" ||
    host === "127.0.0.1" ||
    host === "0.0.0.0" ||
    host.endsWith(".local")
  ) {
    return "development";
  }
  if (host.endsWith(".vercel.app") || host.includes("-git-")) {
    return "preview";
  }
  return "production";
}

function getToken(): string {
  return process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN?.trim() || "";
}

/**
 * Dynamically imports and initializes posthog-js off the critical FCP/LCP bundle path,
 * then flushes any queued analytics calls in exact order.
 * Skips initialization on excluded routes (root "/" gateway and "/analytics" admin).
 */
export function loadPostHogClient(): Promise<PostHog | null> {
  if (typeof window === "undefined") return Promise.resolve(null);
  if (isExcludedAnalyticsPath(window.location.pathname)) {
    return Promise.resolve(null);
  }
  if (loadedClient) return Promise.resolve(loadedClient);
  if (loadPromise) return loadPromise;

  const token = getToken();
  if (!token || isLikelyBot()) {
    if (!token && process.env.NODE_ENV === "development") {
      console.error(
        "NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN is configured",
      );
    }
    pendingCalls.length = 0;
    return Promise.resolve(null);
  }

  loadPromise = import("posthog-js")
    .then(({ default: posthog }) => {
      posthog.init(token, {
        api_host: "/ingest",
        ui_host: process.env.NEXT_PUBLIC_POSTHOG_HOST?.includes("eu.")
          ? "https://eu.posthog.com"
          : "https://us.posthog.com",
        defaults: "2026-08-30",
        person_profiles: "identified_only",
        autocapture: false,
        disable_session_recording: true,
        enable_recording_console_log: false,
        capture_heatmaps: false,
        disable_surveys: true,
        advanced_disable_feature_flags_on_first_load: true,
        capture_pageview: "history_change",
        capture_pageleave: "if_capture_pageview",
        capture_performance: true,
        capture_dead_clicks: true,
        capture_exceptions: true,
        before_send: (event) => {
          if (!event) return null;
          const eventPathname = String(event.properties?.$pathname || "");
          const currentPathname =
            typeof window !== "undefined" ? window.location.pathname : "";
          const pathname = eventPathname || currentPathname;
          if (isExcludedAnalyticsPath(pathname)) {
            return null;
          }
          event.properties = {
            ...event.properties,
            app_environment: resolveEnvironment(),
          };
          return event;
        },
        debug: process.env.NODE_ENV === "development",
      });

      loadedClient = posthog;

      while (pendingCalls.length > 0) {
        const fn = pendingCalls.shift();
        try {
          fn?.(posthog);
        } catch {
          // Analytics must never break user flows
        }
      }

      return posthog;
    })
    .catch(() => {
      loadPromise = null;
      return null;
    });

  return loadPromise;
}

/**
 * Schedules PostHog loading after initial paint / browser idle so it never competes
 * with FCP or LCP on mobile networks, while still capturing buffered Web Vitals.
 */
export function schedulePostHogInit(): void {
  if (typeof window === "undefined" || initScheduled) return;
  if (isExcludedAnalyticsPath(window.location.pathname)) return;
  if (!getToken() || isLikelyBot()) return;

  initScheduled = true;
  const start = () => {
    void loadPostHogClient();
  };

  const win = window as Window & {
    requestIdleCallback?: (
      cb: () => void,
      opts?: { timeout: number },
    ) => number;
  };

  if (typeof win.requestIdleCallback === "function") {
    win.requestIdleCallback(start, { timeout: 1200 });
  } else {
    window.setTimeout(start, 400);
  }
}

export function withPostHog(
  fn: (ph: PostHog) => void,
  options?: { urgent?: boolean },
): void {
  if (typeof window === "undefined") return;
  if (isExcludedAnalyticsPath(window.location.pathname)) return;

  if (loadedClient) {
    try {
      fn(loadedClient);
    } catch {
      // Analytics must never interrupt user flows
    }
    return;
  }

  if (!getToken() || isLikelyBot()) return;

  if (pendingCalls.length >= MAX_QUEUED_CALLS) {
    pendingCalls.shift();
  }
  pendingCalls.push(fn);

  if (options?.urgent) {
    void loadPostHogClient();
  } else {
    schedulePostHogInit();
  }
}
