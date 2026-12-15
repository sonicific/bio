import { AnalyticsDashboardClient } from "@/components/AnalyticsDashboardClient";
import type { Metadata } from "next";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Analytics Dashboard — Bio Store",
  description:
    "Thống kê lượt truy cập web, từng shop, từng link, số lượt nhấn Copy Link và tỷ lệ chuyển đổi từ PostHog.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AnalyticsPage() {
  const hasAccessKey = Boolean(process.env.ANALYTICS_ACCESS_KEY?.trim());
  const authMisconfigured =
    !hasAccessKey && process.env.NODE_ENV === "production";

  return (
    <AnalyticsDashboardClient
      initialRequiresAuth={hasAccessKey}
      authMisconfigured={authMisconfigured}
    />
  );
}
