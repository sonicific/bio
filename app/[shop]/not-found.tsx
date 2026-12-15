import { AlertTriangle, ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "404 — Store Not Found | Bio Store",
  description: "The requested store ID was not found.",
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

export default function ShopNotFound() {
  return (
    <div className="relative min-h-[100dvh] w-full flex flex-col items-center justify-center px-4 sm:px-5 py-6 bg-[#E5F4EC] dark:bg-[#070D0B]">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(ellipse_at_top_left,_#9FFDD3_0%,_#E5F4EC_45%,_#F6FBF5_100%)] dark:bg-[radial-gradient(ellipse_at_top_left,_#0A3B2C_0%,_#091411_48%,_#050A08_100%)]"
      />

      <main className="relative z-10 w-full max-w-[440px]">
        <section className="liquid-glass-card w-full p-6 rounded-2xl bg-light-surface-container-lowest/92 dark:bg-[#0E1815]/92 border border-light-surface-container-lowest dark:border-white/[0.14] flex flex-col items-center text-center gap-4 shadow-xl">
          <div className="w-12 h-12 rounded-full bg-amber-500/15 dark:bg-amber-400/15 border border-amber-500/30 dark:border-amber-400/30 flex items-center justify-center text-amber-700 dark:text-amber-300">
            <AlertTriangle className="w-6 h-6" aria-hidden="true" />
          </div>

          <div className="flex flex-col gap-1.5">
            <span className="inline-flex self-center px-2.5 py-0.5 rounded-full bg-amber-500/12 dark:bg-amber-400/15 text-amber-800 dark:text-amber-200 text-label-sm">
              404 · Store Not Found
            </span>
            <h1 className="font-headline text-[22px] leading-[28px] font-bold text-light-on-surface dark:text-[#F2F8F5] mt-1">
              Invalid or Unknown Store ID
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-[#A8BEB3] text-pretty">
              We couldn&apos;t find a matching sheet tab for this URL. Please
              double-check the Store / Sheet Tab ID from the bio link and try
              again.
            </p>
          </div>

          <Link
            href="/"
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary hover:opacity-92 active:scale-[0.985] transition-all text-label-lg touch-manipulation"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Home &amp; Enter Sheet Tab ID</span>
          </Link>
        </section>
      </main>
    </div>
  );
}
