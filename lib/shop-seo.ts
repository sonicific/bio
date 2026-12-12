import { PROFILE, ShopData, getAppBaseUrl } from "@/lib/mintify-data";
import type { Metadata } from "next";

function trimAtWordBoundary(text: string, maxLength: number): string {
  const normalized = text.replace(/\s+/g, " ").trim();
  if (normalized.length <= maxLength) return normalized;
  const sliced = normalized.slice(0, maxLength - 1);
  const lastSpace = sliced.lastIndexOf(" ");
  const cut =
    lastSpace > Math.floor(maxLength * 0.6)
      ? sliced.slice(0, lastSpace)
      : sliced;
  return `${cut.replace(/[,.;:–—-]+$/, "")}…`;
}

function buildSeoTitle(shopData: ShopData): string {
  const { profile } = shopData;
  const baseTitle = profile.tagline
    ? `${profile.name} – ${profile.tagline}`
    : `${profile.name} – Official Store Links & Curated Deals`;

  if (baseTitle.length < 30) {
    return trimAtWordBoundary(
      `${profile.name} – Official Store Links & Curated Picks`,
      60,
    );
  }
  return trimAtWordBoundary(baseTitle, 60);
}

function buildSeoDescription(shopData: ShopData): string {
  const { profile, channels } = shopData;
  const topStoreNames = channels
    .slice(0, 3)
    .map((c) => c.title)
    .filter(Boolean);

  const rawSummary = (profile.bio || profile.tagline || "").trim();
  const storePreview =
    topStoreNames.length > 0
      ? `Discover ${topStoreNames.join(", ")}${channels.length > 3 ? " & more" : ""} official links`
      : `Explore curated official store links`;

  if (rawSummary.length >= 110 && rawSummary.length <= 160) {
    return rawSummary;
  }

  const combined = rawSummary
    ? `${rawSummary.replace(/\.+$/, "")}. ${storePreview} on ${profile.name} (${profile.domain}) for a fast, safe shopping experience.`
    : `${storePreview} on ${profile.name} (${profile.domain}). Copy and open your favorite store in Chrome or Safari for a smoother shopping experience.`;

  return trimAtWordBoundary(combined, 158);
}

function buildSeoKeywords(shopData: ShopData): string[] {
  const { profile, channels } = shopData;
  const rawKeywords = [
    profile.name,
    profile.domain,
    `${profile.name} official links`,
    "curated store links",
    "official online stores",
    ...channels.slice(0, 10).map((c) => c.title),
  ];

  const seen = new Set<string>();
  const result: string[] = [];
  for (const kw of rawKeywords) {
    const clean = kw.trim();
    const key = clean.toLowerCase();
    if (clean && !seen.has(key)) {
      seen.add(key);
      result.push(clean);
    }
  }
  return result.slice(0, 18);
}

function isCrawlerBlockedGoogleImage(url: string | undefined): boolean {
  if (!url) return true;
  return url.includes("lh3.googleusercontent.com/aida/");
}

function resolveAbsolutePageUrl(
  pathname = "/",
): {
  originUrl: string;
  pageUrl: string;
} {
  const originUrl = getAppBaseUrl().replace(/\/$/, "");
  const cleanPath = pathname.startsWith("/") ? pathname : `/${pathname}`;
  const pageUrl = cleanPath === "/" ? originUrl : `${originUrl}${cleanPath}`;
  return { originUrl, pageUrl };
}

export function buildShopMetadata(
  shopData: ShopData,
  pathname = "/",
): Metadata {
  const { profile } = shopData;
  const title = buildSeoTitle(shopData);
  const description = buildSeoDescription(shopData);
  const keywords = buildSeoKeywords(shopData);
  const { originUrl, pageUrl } = resolveAbsolutePageUrl(pathname);

  const hasCustomCrawlerFriendlyAvatar = !isCrawlerBlockedGoogleImage(
    profile.avatarUrl,
  );
  const ogImage = hasCustomCrawlerFriendlyAvatar
    ? {
        url: profile.avatarUrl,
        alt: `${profile.name} — Official Store Links`,
      }
    : {
        url: `${originUrl}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: `${profile.name} — Official Store Links`,
      };

  return {
    title,
    description,
    keywords,
    applicationName: PROFILE.name,
    authors: [{ name: profile.name, url: profile.fullUrl }],
    creator: profile.name,
    publisher: PROFILE.name,
    category: "shopping",
    referrer: "origin-when-cross-origin",
    formatDetection: {
      telephone: false,
      email: false,
      address: false,
    },
    alternates: {
      canonical: pathname,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-snippet": -1,
        "max-image-preview": "large",
        "max-video-preview": -1,
      },
    },
    openGraph: {
      title,
      description,
      type: "website",
      url: pageUrl,
      siteName: profile.name,
      locale: "en_US",
      images: [ogImage],
    },
    twitter: {
      card: hasCustomCrawlerFriendlyAvatar ? "summary" : "summary_large_image",
      title,
      description,
      images: [ogImage.url],
    },
  };
}

export function buildShopJsonLd(shopData: ShopData, pathname = "/"): string {
  const { profile, socials, channels } = shopData;
  const { originUrl, pageUrl } = resolveAbsolutePageUrl(pathname);
  const seoTitle = buildSeoTitle(shopData);
  const seoDescription = buildSeoDescription(shopData);
  const crawlerSafeLogo = isCrawlerBlockedGoogleImage(profile.avatarUrl)
    ? `${originUrl}/icon.svg`
    : profile.avatarUrl;
  const crawlerSafeImage = isCrawlerBlockedGoogleImage(profile.avatarUrl)
    ? `${originUrl}/opengraph-image`
    : profile.avatarUrl;

  const sameAsLinks = Array.from(
    new Set([
      ...socials.map((s) => s.href),
      ...channels.filter((c) => c.href.startsWith("http")).map((c) => c.href),
    ]),
  );

  const breadcrumbItems = [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: originUrl,
    },
    ...(pathname !== "/"
      ? [
          {
            "@type": "ListItem",
            position: 2,
            name: profile.name,
            item: pageUrl,
          },
        ]
      : []),
  ];

  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${originUrl}/#website`,
        url: originUrl,
        name: PROFILE.name,
        description: seoDescription,
        inLanguage: "en",
      },
      {
        "@type": "ProfilePage",
        "@id": `${pageUrl}#profilepage`,
        url: pageUrl,
        name: seoTitle,
        description: seoDescription,
        isPartOf: {
          "@id": `${originUrl}/#website`,
        },
        mainEntity: {
          "@id": `${pageUrl}#organization`,
        },
      },
      {
        "@type": "Organization",
        "@id": `${pageUrl}#organization`,
        name: profile.name,
        url: profile.fullUrl,
        logo: crawlerSafeLogo,
        image: crawlerSafeImage,
        description: seoDescription,
        email: profile.email,
        sameAs: sameAsLinks,
      },
      {
        "@type": "ItemList",
        "@id": `${pageUrl}#store-links`,
        name: `${profile.name} Official Store Links`,
        numberOfItems: channels.length,
        itemListElement: channels.map((channel, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: channel.title,
          description: channel.subtitle,
          url: channel.href,
        })),
      },
      {
        "@type": "HowTo",
        "@id": `${pageUrl}#shopping-guide`,
        name: "How to Enjoy a Better Shopping Experience",
        description:
          "Coming from TikTok? Open your favorite store in your browser for a smoother shopping experience.",
        step: [
          {
            "@type": "HowToStep",
            position: 1,
            name: "Tap Copy Link on your favorite store.",
            text: "Tap the Copy button on your favorite store card.",
          },
          {
            "@type": "HowToStep",
            position: 2,
            name: "Paste it into your preferred browser.",
            text: "Paste the copied link into your preferred browser.",
          },
          {
            "@type": "HowToStep",
            position: 3,
            name: "Explore, shop, and enjoy",
            text: "Browse products and check out smoothly in your browser.",
          },
        ],
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: breadcrumbItems,
      },
    ],
  };

  // Escape HTML-sensitive & JS line-separator characters so untrusted sheet text can never break out of <script>
  return JSON.stringify(graph)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}
