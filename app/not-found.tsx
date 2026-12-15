import ShopNotFound from "@/app/[shop]/not-found";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "404 — Page Not Found | Bio Store",
  description: "The requested page could not be found.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
    },
  },
};

export default function GlobalNotFound() {
  return <ShopNotFound />;
}
