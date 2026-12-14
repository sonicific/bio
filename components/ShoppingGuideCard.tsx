import {
  ChromeBrowserIcon,
  SafariBrowserIcon,
} from "@/components/BrowserIcons";
import {
  SERVER_BROWSER_EXPERIENCE,
  type BrowserExperienceProfile,
} from "@/lib/browser-experience";
import { CheckCircle2, Compass, Globe, Monitor } from "lucide-react";

interface ShoppingGuideCardProps {
  experience?: BrowserExperienceProfile;
}

export function ShoppingGuideCard({
  experience = SERVER_BROWSER_EXPERIENCE,
}: ShoppingGuideCardProps) {
  const isVisitFirst = experience.mode === "visit_first";

  return (
    <section
      aria-labelledby="shopping-guide-heading"
      className="liquid-glass-card w-full p-4 rounded-lg bg-light-surface-container-lowest/80 dark:bg-[#111B17]/72 border border-light-surface-container-lowest/90 dark:border-white/[0.11] flex flex-col gap-2"
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          {isVisitFirst ? (
            <CheckCircle2
              className="w-[18px] h-[18px] text-[#007B55] dark:text-[#34D399] shrink-0"
              aria-hidden="true"
            />
          ) : experience.environment === "tiktok" ||
            experience.environment === "instagram" ||
            experience.environment === "facebook" ||
            experience.environment === "messenger" ? (
            <Compass
              className="w-[18px] h-[18px] text-[#007B55] dark:text-[#34D399] shrink-0"
              aria-hidden="true"
            />
          ) : (
            <Globe
              className="w-[18px] h-[18px] text-[#007B55] dark:text-[#34D399] shrink-0"
              aria-hidden="true"
            />
          )}
          <h2
            id="shopping-guide-heading"
            className="font-headline text-[16px] leading-[22px] font-semibold text-shadow-title text-light-on-surface dark:text-[#F2F8F5] truncate"
          >
            {experience.guideHeading}
          </h2>
        </div>

        {experience.badgeLabel && (
          <span
            className={`shrink-0 inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold border ${
              isVisitFirst
                ? "bg-[#10B981]/12 dark:bg-[#10B981]/18 border-[#10B981]/30 text-[#047857] dark:text-[#6EE7B7]"
                : "bg-amber-500/12 dark:bg-amber-500/18 border-amber-500/30 text-amber-800 dark:text-amber-300"
            }`}
          >
            {experience.badgeLabel}
          </span>
        )}
      </div>

      <p className="font-body text-body-sm text-light-on-surface-variant dark:text-[#A4B9AE]">
        {experience.guideSubtitle}
      </p>

      <div className="flex items-center gap-2.5 pt-0.5">
        <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
          {(experience.iconVariant === "both" ||
            experience.iconVariant === "chrome") && (
            <span
              title="Chrome"
              className="inline-flex items-center justify-center rounded-full shadow-sm transition-transform duration-200 ease-out hover:-translate-y-0.5 hover:scale-105"
            >
              <ChromeBrowserIcon className="w-6 h-6" />
            </span>
          )}
          {(experience.iconVariant === "both" ||
            experience.iconVariant === "safari") && (
            <span
              title="Safari"
              className="inline-flex items-center justify-center rounded-full shadow-sm transition-transform duration-200 ease-out hover:-translate-y-0.5 hover:scale-105"
            >
              <SafariBrowserIcon className="w-6 h-6" />
            </span>
          )}
          {experience.iconVariant === "desktop" && (
            <span
              title="Desktop Browser"
              className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#10B981]/14 dark:bg-[#10B981]/20 text-[#047857] dark:text-[#6EE7B7]"
            >
              <Monitor className="w-3.5 h-3.5" />
            </span>
          )}
        </div>
        <p className="font-body text-[13px] leading-[18px] font-medium text-light-on-surface dark:text-[#E5F2EC] text-pretty">
          {experience.guideActionText}
        </p>
      </div>
    </section>
  );
}
