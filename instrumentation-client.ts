import posthog from "posthog-js";

// Leave missing tokens unset and leave the client uninitialized rather than passing an empty or placeholder key.
const rawToken = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN;
const token = rawToken?.trim();

if (token) {
  posthog.init(token, {
    api_host: "/ingest",
    ui_host: process.env.NEXT_PUBLIC_POSTHOG_HOST?.includes("eu.")
      ? "https://eu.posthog.com"
      : "https://us.posthog.com",
    // Include the defaults option as required by PostHog
    defaults: "2026-08-30",
    // Keep anonymous traffic lightweight while still counting unique visitors accurately
    person_profiles: "identified_only",
    // Capture SPA route transitions + dwell time on page leave
    capture_pageview: "history_change",
    capture_pageleave: "if_capture_pageview",
    // Capture Core Web Vitals, frustrated dead clicks, and unhandled client exceptions
    capture_performance: true,
    capture_dead_clicks: true,
    capture_exceptions: true,
    // Turn on debug in development mode
    debug: process.env.NODE_ENV === "development",
  });
} else if (process.env.NODE_ENV === "development") {
  console.error(
    "NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN is configured",
  );
}
