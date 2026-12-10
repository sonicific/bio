#!/usr/bin/env node
/**
 * Provision a ready-to-use "Bio Store — Traffic & Copy Link Analytics" dashboard
 * directly in your PostHog Cloud project.
 *
 * Prerequisites in `.env.local` (or environment):
 *   POSTHOG_PERSONAL_API_KEY="phx_..."   (scopes: dashboard:write, insight:write)
 *   POSTHOG_PROJECT_ID="123456"
 *   NEXT_PUBLIC_POSTHOG_HOST="https://us.i.posthog.com" (or eu.i.posthog.com)
 *
 * Usage:
 *   npm run posthog:setup
 */

import fs from "node:fs";
import path from "node:path";

function loadEnvFile(filename) {
  const fullPath = path.resolve(process.cwd(), filename);
  if (!fs.existsSync(fullPath)) return;
  const content = fs.readFileSync(fullPath, "utf8");
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const eqIdx = line.indexOf("=");
    if (eqIdx <= 0) continue;
    const key = line.slice(0, eqIdx).trim();
    let val = line.slice(eqIdx + 1).trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    if (!process.env[key]) {
      process.env[key] = val;
    }
  }
}

loadEnvFile(".env.local");
loadEnvFile(".env");

const personalApiKey = process.env.POSTHOG_PERSONAL_API_KEY?.trim();
const projectId = process.env.POSTHOG_PROJECT_ID?.trim();
const appHost = (
  process.env.POSTHOG_APP_HOST?.trim() ||
  process.env.NEXT_PUBLIC_POSTHOG_HOST?.trim() ||
  "https://us.i.posthog.com"
)
  .replace(/\/+$/, "")
  .replace(".i.posthog.com", ".posthog.com");

if (!personalApiKey || !projectId) {
  console.error(
    "\n❌ Missing POSTHOG_PERSONAL_API_KEY or POSTHOG_PROJECT_ID in .env.local.\n",
  );
  console.error("Add these two lines to .env.local:");
  console.error('  POSTHOG_PERSONAL_API_KEY="phx_..."');
  console.error('  POSTHOG_PROJECT_ID="your_numeric_project_id"');
  console.error(
    `\nCreate a Personal API Key at: ${appHost}/settings/user-api-keys (scopes: query:read, dashboard:write, insight:write)\n`,
  );
  process.exit(1);
}

async function posthogApi(endpointPath, method = "GET", body) {
  const url = `${appHost}/api/projects/${encodeURIComponent(projectId)}${endpointPath}`;
  const res = await fetch(url, {
    method,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${personalApiKey}`,
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(
      `PostHog API ${method} ${endpointPath} failed (${res.status}): ${JSON.stringify(data)}`,
    );
  }
  return data;
}

const INSIGHTS = [
  {
    name: "1. Tổng lượt truy cập Web & Khách duy nhất (Ngày / Tuần / Tháng)",
    description:
      "Tổng lượt xem shop (shop_viewed), tổng pageview ($pageview) và số khách truy cập duy nhất. Có thể đổi interval Day / Week / Month ngay trên PostHog.",
    query: {
      kind: "InsightVizNode",
      source: {
        kind: "TrendsQuery",
        dateRange: { date_from: "-30d" },
        interval: "day",
        series: [
          {
            kind: "EventsNode",
            event: "shop_viewed",
            name: "Lượt truy cập Shop (Total)",
            math: "total",
          },
          {
            kind: "EventsNode",
            event: "shop_viewed",
            name: "Khách truy cập duy nhất (DAU/WAU/MAU)",
            math: "dau",
          },
          {
            kind: "EventsNode",
            event: "$pageview",
            name: "Tổng Pageviews Web",
            math: "total",
          },
        ],
        trendsFilter: { display: "ActionsLineGraph" },
      },
    },
  },
  {
    name: "2. Lượt truy cập theo từng Shop",
    description:
      "So sánh lượt truy cập giữa các shop (phân tách theo shop_domain).",
    query: {
      kind: "InsightVizNode",
      source: {
        kind: "TrendsQuery",
        dateRange: { date_from: "-30d" },
        interval: "day",
        series: [
          {
            kind: "EventsNode",
            event: "shop_viewed",
            name: "Shop Views",
            math: "total",
          },
        ],
        breakdownFilter: {
          breakdown: "shop_domain",
          breakdown_type: "event",
        },
        trendsFilter: { display: "ActionsBarValue" },
      },
    },
  },
  {
    name: '3. Số lượt nhấn "Copy Link" của từng Link trong Shop',
    description:
      "Tổng số lần nhấn nút Copy Link phân tách theo từng link trong từng shop (link_key).",
    query: {
      kind: "InsightVizNode",
      source: {
        kind: "TrendsQuery",
        dateRange: { date_from: "-30d" },
        interval: "day",
        series: [
          {
            kind: "EventsNode",
            event: "store_channel_link_copied",
            name: "Copy Link Clicks",
            math: "total",
          },
        ],
        breakdownFilter: {
          breakdown: "link_key",
          breakdown_type: "event",
        },
        trendsFilter: { display: "ActionsBarValue" },
      },
    },
  },
  {
    name: "4. Lượt click mở trực tiếp từng Link trong Shop",
    description:
      "Số lượt nhấn trực tiếp mở link phân tách theo từng link (link_key).",
    query: {
      kind: "InsightVizNode",
      source: {
        kind: "TrendsQuery",
        dateRange: { date_from: "-30d" },
        interval: "day",
        series: [
          {
            kind: "EventsNode",
            event: "store_channel_clicked",
            name: "Direct Link Clicks",
            math: "total",
          },
        ],
        breakdownFilter: {
          breakdown: "link_key",
          breakdown_type: "event",
        },
        trendsFilter: { display: "ActionsBarValue" },
      },
    },
  },
  {
    name: "5. Tỷ lệ khách truy cập thực hiện Copy Link (%) theo thời gian",
    description:
      "Công thức (Khách duy nhất Copy Link / Khách duy nhất xem Shop) * 100 theo ngày/tuần/tháng.",
    query: {
      kind: "InsightVizNode",
      source: {
        kind: "TrendsQuery",
        dateRange: { date_from: "-30d" },
        interval: "day",
        series: [
          {
            kind: "EventsNode",
            event: "shop_viewed",
            name: "Khách xem Shop",
            math: "dau",
          },
          {
            kind: "EventsNode",
            event: "store_channel_link_copied",
            name: "Khách Copy Link",
            math: "dau",
          },
        ],
        trendsFilter: {
          formula: "(B / A) * 100",
          display: "ActionsLineGraph",
        },
      },
    },
  },
  {
    name: "6. Phễu chuyển đổi: Truy cập Shop → Copy Link (theo từng Shop)",
    description:
      "Tỷ lệ chuyển đổi từ khi khách mở trang shop đến khi nhấn Copy Link, phân tách theo từng shop.",
    query: {
      kind: "InsightVizNode",
      source: {
        kind: "FunnelsQuery",
        dateRange: { date_from: "-30d" },
        series: [
          {
            kind: "EventsNode",
            event: "shop_viewed",
            name: "1. Truy cập Shop",
          },
          {
            kind: "EventsNode",
            event: "store_channel_link_copied",
            name: "2. Nhấn Copy Link",
          },
        ],
        breakdownFilter: {
          breakdown: "shop_domain",
          breakdown_type: "event",
        },
      },
    },
  },
  {
    name: "7. Chuyển đổi Copy Link theo In-App Browser (TikTok, FB, IG, Zalo...)",
    description:
      "So sánh tỷ lệ Copy Link giữa khách đến từ TikTok, Facebook, Instagram, Zalo và trình duyệt thường.",
    query: {
      kind: "InsightVizNode",
      source: {
        kind: "FunnelsQuery",
        dateRange: { date_from: "-30d" },
        series: [
          {
            kind: "EventsNode",
            event: "shop_viewed",
            name: "1. Truy cập Shop",
          },
          {
            kind: "EventsNode",
            event: "store_channel_link_copied",
            name: "2. Nhấn Copy Link",
          },
        ],
        breakdownFilter: {
          breakdown: "in_app_browser",
          breakdown_type: "event",
        },
      },
    },
  },
  {
    name: "8. Tương tác khác (Share, QR Code, Copy Domain, Liên hệ)",
    description:
      "Theo dõi lượt chia sẻ, mở/tải mã QR, copy tên miền shop và gửi form liên hệ.",
    query: {
      kind: "InsightVizNode",
      source: {
        kind: "TrendsQuery",
        dateRange: { date_from: "-30d" },
        interval: "day",
        series: [
          {
            kind: "EventsNode",
            event: "profile_shared",
            name: "Share Profile",
          },
          { kind: "EventsNode", event: "qr_code_opened", name: "Mở QR Code" },
          {
            kind: "EventsNode",
            event: "qr_code_downloaded",
            name: "Tải QR PNG",
          },
          {
            kind: "EventsNode",
            event: "profile_domain_copied",
            name: "Copy Domain Shop",
          },
          {
            kind: "EventsNode",
            event: "contact_inquiry_submitted",
            name: "Gửi Form Liên hệ",
          },
        ],
        trendsFilter: { display: "ActionsLineGraph" },
      },
    },
  },
];

async function main() {
  console.log(`🚀 Connecting to PostHog (${appHost}, project ${projectId})...`);

  const dashboard = await posthogApi("/dashboards/", "POST", {
    name: "Bio Store — Traffic & Copy Link Analytics",
    description:
      "Dashboard tự động thống kê lượt truy cập web, từng shop, từng link, số lượt Copy Link và tỷ lệ chuyển đổi Copy Link theo ngày/tuần/tháng.",
    pinned: true,
  });

  console.log(
    `✅ Created dashboard: "${dashboard.name}" (ID: ${dashboard.id})`,
  );

  for (const insight of INSIGHTS) {
    const created = await posthogApi("/insights/", "POST", {
      name: insight.name,
      description: insight.description,
      dashboards: [dashboard.id],
      query: insight.query,
    });
    console.log(`   📊 Added insight: ${created.name}`);
  }

  console.log(
    `\n🎉 Done! Open your PostHog dashboard here:\n   ${appHost}/project/${projectId}/dashboard/${dashboard.id}\n`,
  );
}

main().catch((err) => {
  console.error("\n❌ Failed to provision PostHog dashboard:");
  console.error(err.message || err);
  process.exit(1);
});
