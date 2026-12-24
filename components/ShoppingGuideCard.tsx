import {
  ChromeBrowserIcon,
  SafariBrowserIcon,
} from "@/components/BrowserIcons";
import {
  SERVER_BROWSER_EXPERIENCE,
  type BrowserExperienceProfile,
} from "@/lib/browser-experience";
import {
  THEME_TEMPLATES,
  type ThemeTemplateConfig,
} from "@/lib/theme-templates";
import { CheckCircle2, Compass, Globe, Monitor } from "lucide-react";

interface ShoppingGuideCardProps {
  experience?: BrowserExperienceProfile;
  themeConfig?: ThemeTemplateConfig;
  customHeading?: string;
}

export function ShoppingGuideCard({
  experience = SERVER_BROWSER_EXPERIENCE,
  themeConfig = THEME_TEMPLATES.default,
  customHeading,
}: ShoppingGuideCardProps) {
  const isVisitFirst = experience.mode === "visit_first";
  const badgeText = isVisitFirst
    ? themeConfig.guide.visitFirstBadgeLabel || experience.badgeLabel
    : experience.badgeLabel;
  const headingText = customHeading?.trim() || experience.guideHeading;
  const hasLeadingEmoji = /^\p{Extended_Pictographic}/u.test(headingText);

  return (
    <section
      aria-labelledby="shopping-guide-heading"
      className={`liquid-glass-card w-full p-4 rounded-lg border flex flex-col gap-2 ${themeConfig.guide.card}`}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          {!hasLeadingEmoji &&
            (isVisitFirst ? (
              <CheckCircle2
                className={`w-[18px] h-[18px] shrink-0 ${themeConfig.guide.icon}`}
                aria-hidden="true"
              />
            ) : experience.environment === "tiktok" ||
              experience.environment === "instagram" ||
              experience.environment === "facebook" ||
              experience.environment === "messenger" ? (
              <Compass
                className={`w-[18px] h-[18px] shrink-0 ${themeConfig.guide.icon}`}
                aria-hidden="true"
              />
            ) : (
              <Globe
                className={`w-[18px] h-[18px] shrink-0 ${themeConfig.guide.icon}`}
                aria-hidden="true"
              />
            ))}
          <h2
            id="shopping-guide-heading"
            className={`font-headline text-[15.5px] sm:text-[16px] leading-[22px] font-semibold text-shadow-title truncate ${themeConfig.guide.heading}`}
          >
            {headingText}
          </h2>
        </div>

        {badgeText && (
          <span
            className={`shrink-0 inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${
              isVisitFirst
                ? themeConfig.guide.badgeVisitFirst
                : themeConfig.guide.badgeCopyFirst
            }`}
          >
            {badgeText}
          </span>
        )}
      </div>

      <p className={`font-body text-body-sm ${themeConfig.guide.subtitle}`}>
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
              className={`inline-flex items-center justify-center w-6 h-6 rounded-full ${themeConfig.guide.desktopIconWrap}`}
            >
              <Monitor className="w-3.5 h-3.5" />
            </span>
          )}
        </div>
        <p
          className={`font-body text-[13px] leading-[18px] font-medium text-pretty ${themeConfig.guide.actionText}`}
        >
          {experience.guideActionText}
        </p>
      </div>
    </section>
  );
}
