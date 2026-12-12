import { schedulePostHogInit } from "@/lib/posthog-client";

// Defer PostHog SDK download & initialization until after initial paint / idle
// so it never blocks FCP or LCP, while still capturing buffered Core Web Vitals.
schedulePostHogInit();
