"use client";

import { CategoryBadgeIcon } from "@/components/CategoryBadgeIcon";
import {
  ThemeBackdropDecorations,
  ThemeCardCornerDecor,
} from "@/components/ThemeDecorations";
import {
  getCategoryIconMeta,
  resolveCategoryIconType,
} from "@/lib/category-icons";
import {
  CONTACT_EMAIL,
  ChannelLinkItem,
  DEFAULT_AVATAR_URL,
  RichTextSegment,
  ShopProfile,
  buildContactMailHref,
} from "@/lib/mintify-data";
import { SHOWCASE_THEME_STYLES } from "@/lib/showcase-themes";
import type {
  ThemeTemplateConfig,
  ThemeTemplateId,
} from "@/lib/theme-templates";
import {
  ArrowRight,
  ArrowUp,
  Flame,
  Gem,
  ShieldCheck,
  Truck,
} from "lucide-react";
import Image from "next/image";
import {
  type CSSProperties,
  type MutableRefObject,
  useCallback,
  useState,
} from "react";

interface ShopShowcaseHubProps {
  activeThemeId: ThemeTemplateId;
  themeConfig: ThemeTemplateConfig;
  profile: ShopProfile;
  channels: ChannelLinkItem[];
  isMobile: boolean;
  cardNodesRef: MutableRefObject<Map<string, HTMLLIElement>>;
  onHeaderClick: () => void;
  onChannelClick: (channel: ChannelLinkItem, position: number) => void;
  onContactClick: (channel: ChannelLinkItem, position: number) => void;
}

function isNextImageOptimizable(url: string): boolean {
  return Boolean(url) && url.startsWith("/");
}

function renderRichSegments(segments: RichTextSegment[]) {
  return segments.map((seg, segIdx) => {
    const hasFormatting = Boolean(
      seg.color || seg.bold || seg.italic || seg.underline || seg.strikethrough,
    );
    if (!hasFormatting) {
      return <span key={segIdx}>{seg.text}</span>;
    }

    const inlineStyle: CSSProperties & {
      "--rt-light"?: string;
      "--rt-dark"?: string;
    } = {};
    if (seg.color) {
      inlineStyle["--rt-light"] = seg.color;
      inlineStyle["--rt-dark"] = seg.darkColor || seg.color;
    }
    if (seg.underline && seg.strikethrough) {
      inlineStyle.textDecorationLine = "underline line-through";
    }

    const classNames = [
      seg.color ? "sheet-rich-color" : "",
      seg.bold ? "font-bold" : "",
      seg.italic ? "italic" : "",
      seg.underline && !seg.strikethrough ? "underline underline-offset-2" : "",
      seg.strikethrough && !seg.underline ? "line-through" : "",
      seg.underline && seg.strikethrough ? "underline-offset-2" : "",
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <span
        key={segIdx}
        style={Object.keys(inlineStyle).length > 0 ? inlineStyle : undefined}
        className={classNames || undefined}
      >
        {seg.text}
      </span>
    );
  });
}

function splitBrandName(name: string): { lead: string; accent: string } {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length <= 1) {
    return { lead: name.trim() || "THE FIND", accent: "" };
  }
  return {
    lead: words.slice(0, -1).join(" "),
    accent: words[words.length - 1],
  };
}

function BrandShoppingBagIcon({
  stroke,
  fill,
  check,
}: {
  stroke: string;
  fill: string;
  check: string;
}) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      className="w-7 h-7 sm:w-8 sm:h-8 shrink-0 drop-shadow-[0_2px_8px_rgba(0,0,0,0.22)]"
      aria-hidden="true"
    >
      <path
        d="M12.5 11.5V9.5C12.5 6.46 14.96 4 18 4C21.04 4 23.5 6.46 23.5 9.5V11.5"
        stroke={stroke}
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <rect
        x="6.5"
        y="11"
        width="23"
        height="20.5"
        rx="5"
        fill={fill}
        stroke={stroke}
        strokeWidth="2.6"
      />
      <path
        d="M13 18.5L16.8 22.5L23.5 16"
        stroke={check}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ShopShowcaseHub({
  activeThemeId,
  themeConfig,
  profile,
  channels,
  isMobile,
  cardNodesRef,
  onHeaderClick,
  onChannelClick,
  onContactClick,
}: ShopShowcaseHubProps) {
  const [headerAvatarError, setHeaderAvatarError] = useState(false);
  const [bgLoaded, setBgLoaded] = useState(false);
  const [bgError, setBgError] = useState(false);
  const [failedItemImages, setFailedItemImages] = useState<
    Record<string, boolean>
  >({});

  const isFlashSale = activeThemeId === "flash-sale";
  const style =
    SHOWCASE_THEME_STYLES[activeThemeId] ?? SHOWCASE_THEME_STYLES.default;

  const scrollToDeals = useCallback(() => {
    const el = document.getElementById("showcase-deals-grid");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    } else if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, []);

  const hasCustomShopAvatar =
    Boolean(profile.avatarUrl) &&
    profile.avatarUrl !== DEFAULT_AVATAR_URL &&
    !headerAvatarError;

  const { lead: brandLead, accent: brandAccent } = splitBrandName(profile.name);

  // Heading from Google Sheet Row 1 Col 2 (fallback to "Today's Hottest Deals!")
  const sectionTitle = profile.guideTitle?.trim() || "Today's Hottest Deals!";
  const titleHasLeadingEmoji = /^\p{Extended_Pictographic}/u.test(sectionTitle);
  const canOptimizeWallpaper = isNextImageOptimizable(profile.wallpaperUrl);
  const swooshId = `showcase-swoosh-${activeThemeId}`;

  return (
    <div
      data-shop-theme={activeThemeId}
      className="relative min-h-[100dvh] w-full overflow-x-hidden pb-[max(2.25rem,env(safe-area-inset-bottom))]"
    >
      {/* Viewport-Fixed Theme Backdrop & Seasonal Decorations */}
      {isFlashSale ? (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#090C16]"
        >
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_#1A1E38_0%,_#0D1020_48%,_#080A12_100%)]" />
          <div className="absolute -top-24 right-0 w-[340px] h-[340px] rounded-full bg-[#F97316]/14 blur-[110px]" />
          <div className="absolute top-1/3 -left-24 w-[320px] h-[320px] rounded-full bg-[#3B82F6]/10 blur-[115px]" />
          <div className="absolute bottom-0 right-1/4 w-[360px] h-[320px] rounded-full bg-[#EF4444]/10 blur-[120px]" />
        </div>
      ) : (
        <div
          aria-hidden="true"
          className={`pointer-events-none fixed inset-0 z-0 overflow-hidden ${themeConfig.backdrop.base}`}
        >
          <div className={`absolute inset-0 ${themeConfig.backdrop.base}`} />
          <div
            className={`absolute inset-0 ${themeConfig.backdrop.gradient}`}
          />

          {themeConfig.showWallpaper && !bgError && profile.wallpaperUrl && (
            <Image
              src={profile.wallpaperUrl}
              alt=""
              fill
              loading="lazy"
              fetchPriority="low"
              unoptimized={!canOptimizeWallpaper}
              sizes="100vw"
              referrerPolicy="no-referrer"
              onLoad={() => setBgLoaded(true)}
              onError={() => setBgError(true)}
              aria-hidden="true"
              className={`select-none object-cover transition-opacity duration-500 ease-out dark:saturate-125 ${
                bgLoaded ? "opacity-85 dark:opacity-35" : "opacity-0"
              }`}
            />
          )}

          <ThemeBackdropDecorations theme={activeThemeId} />
          <div className={`absolute inset-0 ${themeConfig.backdrop.scrim}`} />
        </div>
      )}

      {/* Optional Full-Width Seasonal Top Header Band (e.g. Patriotic Navy bar for 4th of July) */}
      {!isFlashSale && themeConfig.backdrop.topBand && (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute top-0 inset-x-0 h-[62px] sm:h-[68px] z-[1] ${themeConfig.backdrop.topBand}`}
        />
      )}

      <div className="relative z-10 w-full max-w-[580px] sm:max-w-[680px] mx-auto px-2.5 sm:px-4 pt-2.5 sm:pt-3.5 flex flex-col gap-3 sm:gap-4">
        {/* Top Bar: Centered Brand Logo + Name */}
        <header className="flex items-center justify-center px-1 py-1.5">
          <a
            href={profile.fullUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onHeaderClick}
            className={`inline-flex items-center gap-2 min-w-0 max-w-full hover:opacity-90 transition-opacity focus-visible:outline-none focus-visible:ring-2 rounded-lg px-1 ${style.focusRing}`}
          >
            {hasCustomShopAvatar ? (
              <span
                className={`w-7 h-7 sm:w-8 sm:h-8 rounded-lg border bg-white/10 overflow-hidden shrink-0 ${style.headerAvatarBorder}`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={profile.avatarUrl}
                  alt={`${profile.name} logo`}
                  referrerPolicy="no-referrer"
                  onError={() => setHeaderAvatarError(true)}
                  className="w-full h-full object-cover"
                />
              </span>
            ) : (
              <BrandShoppingBagIcon
                stroke={style.bagStroke}
                fill={style.bagFill}
                check={style.bagCheck}
              />
            )}
            <h1
              id="profile-heading"
              className="font-headline text-[17px] sm:text-[22px] leading-none font-extrabold tracking-[0.04em] uppercase truncate"
            >
              <span className={style.headerText}>{brandLead}</span>
              {brandAccent && (
                <>
                  {" "}
                  <span className={style.headerAccent}>{brandAccent}</span>
                </>
              )}
            </h1>
          </a>
        </header>

        <main className="flex flex-col gap-3 sm:gap-4">
          {/* Hero Banner Image (/public/banner.png) */}
          <section
            aria-label="Featured promotions"
            className="relative overflow-hidden rounded-2xl border border-white/[0.12] shadow-[0_14px_34px_-10px_rgba(0,0,0,0.45)]"
          >
            <button
              type="button"
              onClick={scrollToDeals}
              aria-label="Explore today's deals"
              className={`block w-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 ${style.focusRing}`}
            >
              <Image
                src="/banner.png"
                alt={`${profile.name} featured deals banner`}
                width={2172}
                height={724}
                priority
                sizes="(max-width: 680px) 100vw, 680px"
                className="w-full h-auto block object-cover"
              />
            </button>
          </section>

          {/* Trust Highlights Strip */}
          <section
            aria-label="Store highlights"
            className={`grid grid-cols-3 divide-x rounded-xl border py-2.5 px-1 ${style.trustStrip} ${style.trustDivider}`}
          >
            <div className="flex items-center justify-center gap-1.5 sm:gap-2 px-1.5">
              <Truck
                className={`w-5 h-5 sm:w-6 sm:h-6 shrink-0 ${style.trustIcon}`}
                strokeWidth={1.8}
                aria-hidden="true"
              />
              <span
                className={`text-[10.5px] sm:text-[12.5px] leading-[1.2] font-medium text-left ${style.trustText}`}
              >
                Fast U.S.
                <br />
                Shipping
              </span>
            </div>

            <div className="flex items-center justify-center gap-1.5 sm:gap-2 px-1.5">
              <ShieldCheck
                className={`w-5 h-5 sm:w-6 sm:h-6 shrink-0 ${style.trustIcon}`}
                strokeWidth={1.8}
                aria-hidden="true"
              />
              <span
                className={`text-[10.5px] sm:text-[12.5px] leading-[1.2] font-medium text-left ${style.trustText}`}
              >
                Secure
                <br />
                Shopping
              </span>
            </div>

            <div className="flex items-center justify-center gap-1.5 sm:gap-2 px-1.5">
              <Gem
                className={`w-5 h-5 sm:w-6 sm:h-6 shrink-0 ${style.trustIcon}`}
                strokeWidth={1.8}
                aria-hidden="true"
              />
              <span
                className={`text-[10.5px] sm:text-[12.5px] leading-[1.2] font-medium text-left ${style.trustText}`}
              >
                Unique
                <br />
                Finds
              </span>
            </div>
          </section>

          {/* Section Heading (Row 1 Col 2 guideTitle) */}
          <section
            id="showcase-deals-grid"
            aria-labelledby="store-links-heading"
            className="flex flex-col gap-3 scroll-mt-4"
          >
            <div className="flex flex-col items-center justify-center pt-0.5 pb-1">
              <div className="inline-flex items-center gap-1.5 sm:gap-2">
                {!titleHasLeadingEmoji && (
                  <span
                    aria-hidden="true"
                    className="inline-flex items-center justify-center"
                  >
                    <Flame
                      className={`w-5 h-5 sm:w-6 sm:h-6 ${style.headingIcon}`}
                    />
                  </span>
                )}
                <h2
                  id="store-links-heading"
                  className={`font-headline text-[18px] sm:text-[23px] leading-tight font-extrabold italic tracking-tight text-center ${style.headingText}`}
                >
                  {sectionTitle}
                </h2>
              </div>

              {/* Curved themed swoosh underline */}
              <svg
                aria-hidden="true"
                viewBox="0 0 180 8"
                className="w-36 sm:w-44 h-2 mt-0.5 opacity-90"
                fill="none"
              >
                <path
                  d="M4 5.5C54 1.5 126 1.5 176 5.5"
                  stroke={`url(#${swooshId})`}
                  strokeWidth="2.6"
                  strokeLinecap="round"
                />
                <defs>
                  <linearGradient
                    id={swooshId}
                    x1="4"
                    y1="4"
                    x2="176"
                    y2="4"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop
                      offset="0%"
                      stopColor={style.swooshStops[0]}
                      stopOpacity="0.12"
                    />
                    <stop offset="35%" stopColor={style.swooshStops[0]} />
                    <stop offset="65%" stopColor={style.swooshStops[1]} />
                    <stop
                      offset="100%"
                      stopColor={style.swooshStops[2]}
                      stopOpacity="0.12"
                    />
                  </linearGradient>
                </defs>
              </svg>
            </div>

            {/* 2-Column Store Deal Cards Grid */}
            <ul className="grid grid-cols-2 gap-2 sm:gap-3">
              {channels.map((channel, index) => {
                const categoryKey =
                  channel.category ??
                  resolveCategoryIconType(
                    undefined,
                    channel.icon,
                    `${channel.title} ${channel.subtitle}`,
                    channel.href,
                  );
                const catMeta = getCategoryIconMeta(categoryKey);
                const showItemImg =
                  Boolean(channel.imageUrl) && !failedItemImages[channel.id];
                const cardSurface =
                  style.cardSurfaceOverride ??
                  themeConfig.storeCard.surfaces[
                    index % themeConfig.storeCard.surfaces.length
                  ];
                const titleClass = isFlashSale
                  ? "text-white"
                  : themeConfig.storeCard.title;
                const descClass = isFlashSale
                  ? "text-slate-300/90"
                  : themeConfig.storeCard.subtitle;

                return (
                  <li
                    key={channel.id}
                    data-channel-id={channel.id}
                    ref={(el) => {
                      if (el) {
                        cardNodesRef.current.set(channel.id, el);
                      } else {
                        cardNodesRef.current.delete(channel.id);
                      }
                    }}
                    className="min-w-0"
                  >
                    <article
                      className={`group relative h-full overflow-hidden rounded-xl border hover:-translate-y-0.5 transition-all duration-200 ease-out p-2 sm:p-2.5 flex flex-col gap-2 sm:gap-2.5 touch-manipulation ${
                        isFlashSale ? "" : "liquid-glass-card"
                      } ${cardSurface}`}
                    >
                      {!isFlashSale && (
                        <ThemeCardCornerDecor
                          theme={activeThemeId}
                          index={index}
                        />
                      )}

                      {/* Top Rectangular Thumbnail Image (Sheet Col 3, Row 2+) + Top-Left Category Badge (Sheet Col 4, Row 2+) */}
                      <div
                        className={`relative z-10 w-full aspect-[4/3] shrink-0 rounded-lg overflow-hidden bg-gradient-to-br ${catMeta.fallbackBg} border border-black/10 dark:border-white/[0.08]`}
                      >
                        {showItemImg ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={channel.imageUrl}
                            alt={channel.title}
                            loading="lazy"
                            referrerPolicy="no-referrer"
                            onError={() =>
                              setFailedItemImages((prev) => ({
                                ...prev,
                                [channel.id]: true,
                              }))
                            }
                            className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center p-4">
                            <CategoryBadgeIcon
                              category={categoryKey}
                              className={`w-10 h-10 sm:w-12 sm:h-12 opacity-45 ${catMeta.fallbackAccent}`}
                            />
                          </div>
                        )}

                        {/* Category Icon Badge overlaid at top-left */}
                        <span
                          title={catMeta.label}
                          aria-hidden="true"
                          className={`absolute top-1.5 left-1.5 sm:top-2 sm:left-2 z-10 w-6 h-6 sm:w-7 sm:h-7 rounded-full border-[1.5px] border-white/85 shadow-[0_2px_8px_rgba(0,0,0,0.48)] flex items-center justify-center ${catMeta.badgeBg}`}
                        >
                          <CategoryBadgeIcon
                            category={categoryKey}
                            className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-white"
                          />
                        </span>
                      </div>

                      {/* Bottom Content Stack: Title, Desc (preserves Sheet newlines & rich formatting), Shop Now CTA */}
                      <div className="relative z-10 min-w-0 flex-1 flex flex-col justify-between px-0.5 text-left">
                        <div className="min-w-0">
                          <h3
                            className={`font-headline text-[13px] sm:text-[15.5px] font-bold leading-snug truncate ${titleClass}`}
                          >
                            {channel.actionType === "contact" ? (
                              <a
                                href={buildContactMailHref({
                                  isMobile,
                                  email: channel.href.startsWith("mailto:")
                                    ? channel.href
                                    : CONTACT_EMAIL,
                                  shopName: profile.name,
                                })}
                                target={isMobile ? undefined : "_blank"}
                                rel={
                                  isMobile ? undefined : "noopener noreferrer"
                                }
                                onClick={() =>
                                  onContactClick(channel, index + 1)
                                }
                                className={`block max-w-full truncate after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:ring-2 rounded-sm ${style.focusRing}`}
                              >
                                {channel.title}
                              </a>
                            ) : (
                              <a
                                href={channel.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() =>
                                  onChannelClick(channel, index + 1)
                                }
                                className={`block max-w-full truncate after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:ring-2 rounded-sm ${style.focusRing}`}
                              >
                                {channel.title}
                              </a>
                            )}
                          </h3>

                          {channel.subtitle && (
                            <p
                              className={`mt-1 font-body text-[11px] sm:text-[12.5px] leading-[1.4] whitespace-pre-line break-words ${descClass}`}
                            >
                              {channel.subtitleRich &&
                              channel.subtitleRich.length > 0
                                ? renderRichSegments(channel.subtitleRich)
                                : channel.subtitle}
                            </p>
                          )}
                        </div>

                        <div className="mt-2.5 sm:mt-3">
                          <span
                            aria-hidden="true"
                            className={`copy-cta-primary pointer-events-none inline-flex items-center justify-center gap-1 w-full py-1.5 sm:py-2 px-2.5 rounded-full border text-[11px] sm:text-[12.5px] font-bold leading-none whitespace-nowrap group-hover:brightness-110 group-active:scale-[0.97] transition-all ${style.cardCta}`}
                          >
                            <span>
                              {channel.actionType === "contact"
                                ? "Contact"
                                : "Shop Now"}
                            </span>
                            <ArrowRight
                              className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
                              strokeWidth={2.6}
                            />
                          </span>
                        </div>
                      </div>
                    </article>
                  </li>
                );
              })}
            </ul>
          </section>

          {/* Bottom Call-to-Action Footer Card */}
          <footer
            className={`mt-1 sm:mt-2 rounded-2xl border px-4 sm:px-6 py-5 sm:py-6 flex flex-col items-center text-center ${
              isFlashSale
                ? "bg-[#191826]/92 border-[#F59E0B]/35 shadow-[0_14px_34px_-10px_rgba(0,0,0,0.75)]"
                : `liquid-glass-card ${style.trustStrip}`
            }`}
          >
            <p
              className={`inline-flex items-center gap-1.5 font-headline text-[11px] sm:text-[12px] font-extrabold tracking-[0.08em] uppercase ${
                isFlashSale ? "text-[#F5B041]" : style.headerAccent
              }`}
            >
              <Flame
                className={`w-3.5 h-3.5 shrink-0 ${style.headingIcon}`}
                aria-hidden="true"
              />
              <span>DON&apos;T MISS OUT!</span>
            </p>

            <h2
              className={`mt-2 font-headline text-[19px] sm:text-[23px] leading-tight font-extrabold tracking-tight ${
                isFlashSale ? "text-white" : style.headingText
              }`}
            >
              More Stores. More Deals.
            </h2>

            <p
              className={`mt-1 font-headline text-[17px] sm:text-[21px] leading-tight font-extrabold tracking-tight ${
                isFlashSale ? "text-[#F5B041]" : style.headerAccent
              }`}
            >
              All in One Place.
            </p>

            <p
              className={`mt-2 font-body text-[12px] sm:text-[13.5px] leading-snug ${
                isFlashSale
                  ? "text-slate-300/85"
                  : themeConfig.storeCard.subtitle
              }`}
            >
              Your next favorite find is just a click away.
            </p>

            <button
              type="button"
              onClick={scrollToDeals}
              className={`copy-cta-primary mt-4 sm:mt-5 w-full inline-flex items-center justify-center gap-1.5 py-3 sm:py-3.5 px-6 rounded-full border text-[13.5px] sm:text-[15px] font-bold leading-none hover:brightness-110 active:scale-[0.98] transition-all cursor-pointer touch-manipulation ${
                isFlashSale
                  ? "bg-gradient-to-r from-[#F97316] via-[#F26419] to-[#EA580C] border-[#FDBA74]/40 text-white shadow-[0_8px_22px_-4px_rgba(249,115,22,0.58)]"
                  : style.cardCta
              }`}
            >
              <span>Explore All Deals</span>
              <ArrowUp className="w-4 h-4 shrink-0" strokeWidth={2.5} aria-hidden="true" />
            </button>
          </footer>
        </main>
      </div>
    </div>
  );
}
