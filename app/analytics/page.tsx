import { AnalyticsDashboardClient } from "@/components/AnalyticsDashboardClient";
import type { Metadata } from "next";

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
  return <AnalyticsDashboardClient />;
}
