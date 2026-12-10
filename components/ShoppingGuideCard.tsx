"use client";

import { ChromeBrowserIcon, SafariBrowserIcon } from "@/components/BrandIcons";
import { Globe } from "lucide-react";
import { motion } from "motion/react";

export function ShoppingGuideCard() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.32, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
      aria-labelledby="shopping-guide-heading"
      className="liquid-glass-card w-full p-4 rounded-lg bg-light-surface-container-lowest/80 dark:bg-[#111B17]/72 border border-light-surface-container-lowest/90 dark:border-white/[0.11] flex flex-col gap-3"
    >
      <div className="flex items-center gap-2">
        <Globe
          className="w-[18px] h-[18px] text-[#007B55] dark:text-[#34D399] shrink-0"
          aria-hidden="true"
        />
        <h2
          id="shopping-guide-heading"
          className="font-headline text-[16px] leading-[22px] font-semibold text-shadow-title text-light-on-surface dark:text-[#F2F8F5]"
        >
          Enjoy a Better Shopping Experience
        </h2>
      </div>

      <p className="font-body text-body-sm text-light-on-surface-variant dark:text-[#A4B9AE] leading-relaxed">
        Coming from TikTok? Open your favorite store in your browser for a
        smoother shopping experience.
      </p>

      <div
        className="flex items-center justify-center gap-5 py-1"
        aria-hidden="true"
      >
        <span
          title="Chrome"
          className="inline-flex items-center justify-center rounded-full shadow-sm transition-transform duration-200 ease-out hover:-translate-y-0.5 hover:scale-105"
        >
          <ChromeBrowserIcon className="w-8 h-8" />
        </span>
        <span
          title="Safari"
          className="inline-flex items-center justify-center rounded-full shadow-sm transition-transform duration-200 ease-out hover:-translate-y-0.5 hover:scale-105"
        >
          <SafariBrowserIcon className="w-8 h-8" />
        </span>
      </div>

      <ol className="rounded-md px-3.5 py-3 bg-[#047857]/[0.07] dark:bg-[#10B981]/[0.10] border border-[#047857]/12 dark:border-[#34D399]/18 flex flex-col gap-1.5 font-body text-body-sm text-light-on-surface dark:text-[#E5F2EC]">
        <li>1. Tap Copy Link on your favorite store.</li>
        <li>2. Paste it into your preferred browser.</li>
        <li>3. Explore, shop, and enjoy!</li>
      </ol>
    </motion.section>
  );
}
