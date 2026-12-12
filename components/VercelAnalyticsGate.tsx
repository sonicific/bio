"use client";

import { Analytics } from "@vercel/analytics/next";

export function VercelAnalyticsGate() {
  return (
    <Analytics
      beforeSend={(event) => {
        try {
          const pathname = new URL(event.url).pathname;
          if (
            pathname === "/" ||
            pathname === "/analytics" ||
            pathname.startsWith("/analytics/")
          ) {
            return null;
          }
        } catch {
          // Allow event if URL parsing fails
        }
        return event;
      }}
    />
  );
}
