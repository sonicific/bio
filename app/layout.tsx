import { VercelAnalyticsGate } from "@/components/VercelAnalyticsGate";
import { PROFILE } from "@/lib/mintify-data";
import type { Metadata, Viewport } from "next";
import { Roboto } from "next/font/google";
import "./globals.css";

const roboto = Roboto({
  subsets: ["latin", "vietnamese"],
  style: ["normal"],
  variable: "--font-roboto",
  display: "swap",
});

const appUrl = process.env.APP_URL || PROFILE.fullUrl;
const safeBaseUrl = appUrl.startsWith("http") ? appUrl : `https://${appUrl}`;

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F6FBF5" },
    { media: "(prefers-color-scheme: dark)", color: "#070D0B" },
  ],
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(safeBaseUrl),
  applicationName: PROFILE.name,
  category: "shopping",
  referrer: "origin-when-cross-origin",
  formatDetection: {
    telephone: false,
    email: false,
    address: false,
  },
  title: "Bio Store – Curated Store Links & Official Deals",
  description:
    "Explore Bio Store for curated official online stores, product reviews, and exclusive deals. Copy and open your favorite store safely in your browser.",
  keywords: [
    "Bio Store",
    "Curated Online Stores",
    "Official Store Links",
    "Affiliate Marketing",
    "Curated Deals",
    "Product Unboxings",
    "mintifystore.com",
  ],
  authors: [{ name: "Bio Store", url: PROFILE.fullUrl }],
  creator: "Bio Store",
  publisher: "Bio Store",
  alternates: {
    canonical: "/",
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
    title: "Bio Store — Affiliate, MMO & Dropship Hub",
    description:
      "Explore Bio Store for curated affiliate products, MMO playbooks, dropshipping guides, video reviews, and brand partnerships.",
    type: "website",
    url: "/",
    siteName: "Bio Store",
    locale: "en_US",
    images: [
      {
        url: PROFILE.avatarUrl,
        width: 800,
        height: 800,
        alt: "Bio Store — Curated Affiliate, MMO & Dropship Hub",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Bio Store — Affiliate, MMO & Dropship Hub",
    description:
      "Explore Bio Store for curated affiliate products, MMO playbooks, dropshipping guides, video reviews, and brand partnerships.",
    images: [PROFILE.avatarUrl],
  },
};

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('yourlink-theme');
    if (saved === 'dark') {
      document.documentElement.classList.add('dark');
    } else if (!saved && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      document.documentElement.classList.add('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${roboto.variable} bg-[#E5F4EC] dark:bg-[#070D0B]`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body
        suppressHydrationWarning
        className="bg-[#E5F4EC] dark:bg-[#070D0B] text-light-on-surface dark:text-dark-on-surface font-body antialiased transition-colors duration-150 ease-out"
      >
        {children}
        <VercelAnalyticsGate />
      </body>
    </html>
  );
}
