import { VercelAnalyticsGate } from "@/components/VercelAnalyticsGate";
import { PROFILE, getAppBaseUrl } from "@/lib/mintify-data";
import type { Metadata, Viewport } from "next";
import { Roboto } from "next/font/google";
import "./globals.css";

const roboto = Roboto({
  subsets: ["latin", "vietnamese"],
  style: ["normal"],
  variable: "--font-roboto",
  display: "swap",
});

const safeBaseUrl = getAppBaseUrl();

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
  title: "Bio Store – Official Store Links & Curated Picks",
  description:
    "Explore Bio Store for curated official online stores and verified shopping links. Copy and open your favorite store safely in Chrome or Safari.",
  keywords: [
    "Bio Store",
    "Curated Online Stores",
    "Official Store Links",
    "Verified Shopping Links",
    "Curated Picks",
  ],
  authors: [{ name: "Bio Store", url: safeBaseUrl }],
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
    title: "Bio Store – Official Store Links & Curated Picks",
    description:
      "Explore curated official online stores and verified shopping links. Copy and open your favorite store safely in Chrome or Safari.",
    type: "website",
    url: "/",
    siteName: "Bio Store",
    locale: "en_US",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Bio Store — Official Store Links & Curated Picks",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Bio Store – Official Store Links & Curated Picks",
    description:
      "Explore curated official online stores and verified shopping links. Copy and open your favorite store safely in Chrome or Safari.",
    images: ["/opengraph-image"],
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
