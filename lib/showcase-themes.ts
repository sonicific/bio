import type { ThemeTemplateId } from "@/lib/theme-templates";

export interface ShowcaseSlideCopy {
  id: string;
  headlineLead: string;
  headlineAccent: string;
  subtitle: string;
  ctaLabel: string;
  badgeTop: string;
  badgeMain: string;
  badgeSub?: string;
}

export interface ShowcaseThemeStyle {
  /** Header icons & brand lead word color */
  headerText: string;
  /** Header brand last word highlight */
  headerAccent: string;
  /** Header shop avatar border + glow */
  headerAvatarBorder: string;
  /** Default shopping bag SVG colors when no custom avatar is set */
  bagStroke: string;
  bagFill: string;
  bagCheck: string;
  /** Hero carousel card container gradient & border */
  heroCard: string;
  /** Top thin specular highlight along hero card */
  heroTopSheen: string;
  /** Radial glow color behind right-side artwork */
  heroSpotlight: string;
  /** Highlighted second part of carousel headline */
  heroHeadlineAccent: string;
  /** Carousel CTA button styling */
  heroCta: string;
  /** Carousel CTA leading flame/spark icon color */
  heroCtaIcon: string;
  /** Promo badge sticker on right side of non-flash-sale themes */
  heroBadge: string;
  heroBadgeTopText: string;
  heroBadgeMainText: string;
  /** Pagination dot styles */
  dotActive: string;
  dotInactive: string;
  /** Trust strip container, divider, icon, and label colors */
  trustStrip: string;
  trustDivider: string;
  trustIcon: string;
  trustText: string;
  /** Category tab pill styles */
  tabActive: string;
  tabInactive: string;
  /** Section heading icon, text, and swoosh gradient stops */
  headingIcon: string;
  headingText: string;
  swooshStops: readonly [string, string, string];
  /** Optional override for store card surface (defaults to themeConfig.storeCard.surfaces) */
  cardSurfaceOverride?: string;
  /** Primary "Shop Now →" pill inside each 2-column card */
  cardCta: string;
  /** Focus ring class for links inside cards */
  focusRing: string;
  /** 3 seasonal slides (slide 1 headlineLead is dynamically prefixed with store count when `useStoreCountLead` is true) */
  useStoreCountLead?: boolean;
  slides: readonly [ShowcaseSlideCopy, ShowcaseSlideCopy, ShowcaseSlideCopy];
}

export const SHOWCASE_THEME_STYLES: Record<ThemeTemplateId, ShowcaseThemeStyle> = {
  default: {
    headerText: "text-[#0B3B2B] dark:text-white",
    headerAccent: "text-[#059669] dark:text-[#34D399]",
    headerAvatarBorder:
      "border-[#10B981]/65 dark:border-[#34D399]/70 shadow-[0_2px_10px_rgba(16,185,129,0.28)]",
    bagStroke: "#10B981",
    bagFill: "#064E3B",
    bagCheck: "#9FFDD3",
    heroCard:
      "border-[#10B981]/45 dark:border-[#34D399]/35 bg-gradient-to-r from-[#043627] via-[#065F46] to-[#0D6E52] shadow-[0_14px_32px_-10px_rgba(4,120,87,0.42)]",
    heroTopSheen: "via-[#6EE7B7]/45",
    heroSpotlight: "bg-[#34D399]/28",
    heroHeadlineAccent: "text-[#6EE7B7]",
    heroCta:
      "bg-gradient-to-r from-[#10B981] via-[#20C997] to-[#34D399] border-[#A7F3D0]/65 text-[#03261B] shadow-[0_6px_18px_-2px_rgba(16,185,129,0.55)]",
    heroCtaIcon: "text-[#03261B] fill-[#03261B]",
    heroBadge:
      "bg-gradient-to-br from-[#059669] to-[#047857] border-[#A7F3D0]/70 shadow-[0_6px_20px_rgba(16,185,129,0.45)]",
    heroBadgeTopText: "text-[#D1FAE5]",
    heroBadgeMainText: "text-white",
    dotActive: "bg-[#34D399] shadow-[0_0_6px_rgba(52,211,153,0.75)]",
    dotInactive: "bg-white/35 hover:bg-white/55",
    trustStrip:
      "bg-white/82 dark:bg-[#111B17]/82 border-[#10B981]/20 dark:border-white/[0.09] backdrop-blur-md",
    trustDivider: "divide-[#047857]/12 dark:divide-white/[0.10]",
    trustIcon: "text-[#059669] dark:text-[#34D399]",
    trustText: "text-[#143328] dark:text-slate-100",
    tabActive:
      "bg-gradient-to-r from-[#047857] via-[#059669] to-[#10B981] border-[#6EE7B7]/55 text-white shadow-[0_4px_14px_-2px_rgba(5,150,105,0.48)]",
    tabInactive:
      "bg-white/80 dark:bg-[#111B17]/85 border-[#047857]/22 dark:border-white/18 text-[#143328] dark:text-white/88 hover:border-[#10B981]/50",
    headingIcon: "text-[#059669] dark:text-[#34D399] fill-[#10B981]",
    headingText: "text-[#0B3B2B] dark:text-white",
    swooshStops: ["#10B981", "#34D399", "#059669"],
    cardCta:
      "bg-gradient-to-r from-[#005D42] via-[#047857] to-[#059669] dark:from-[#10B981] dark:via-[#20C997] dark:to-[#34D399] border-[#6EE7B7]/45 text-white dark:text-[#03261B] shadow-[0_4px_12px_-2px_rgba(4,120,87,0.45)]",
    focusRing: "focus-visible:ring-[#10B981]",
    useStoreCountLead: true,
    slides: [
      {
        id: "default-1",
        headlineLead: "Curated Stores.",
        headlineAccent: "Everyday Finds.",
        subtitle: "Clever finds, verified stores & handpicked favorites.",
        ctaLabel: "Explore Today's Deals",
        badgeTop: "CURATED",
        badgeMain: "TOP",
        badgeSub: "PICKS",
      },
      {
        id: "default-2",
        headlineLead: "Fresh Drops.",
        headlineAccent: "Smart Savings.",
        subtitle: "Trending essentials & exclusive direct store offers.",
        ctaLabel: "Shop Hottest Finds",
        badgeTop: "NEW",
        badgeMain: "DEALS",
        badgeSub: "DAILY",
      },
      {
        id: "default-3",
        headlineLead: "Direct Links.",
        headlineAccent: "Trusted Shops.",
        subtitle: "Fast U.S. shipping & secure checkout straight from official shops.",
        ctaLabel: "Browse All Stores",
        badgeTop: "100%",
        badgeMain: "SAFE",
        badgeSub: "DIRECT",
      },
    ],
  },

  "flash-sale": {
    headerText: "text-white",
    headerAccent: "text-[#FBBF24]",
    headerAvatarBorder:
      "border-[#FBBF24]/70 shadow-[0_2px_10px_rgba(251,191,36,0.28)]",
    bagStroke: "#FBBF24",
    bagFill: "#171C30",
    bagCheck: "#FDE047",
    heroCard:
      "border-white/[0.12] bg-gradient-to-r from-[#12162A] via-[#191B34] to-[#3B1714] shadow-[0_14px_34px_-10px_rgba(0,0,0,0.75)]",
    heroTopSheen: "via-amber-300/40",
    heroSpotlight: "bg-[#FF6B1A]/25",
    heroHeadlineAccent: "text-[#FBBF24]",
    heroCta:
      "bg-gradient-to-r from-[#FF7D1A] via-[#FF5A12] to-[#E63900] border-[#FDBA74]/50 text-white shadow-[0_6px_20px_-2px_rgba(249,115,22,0.65)]",
    heroCtaIcon: "text-[#FEF08A] fill-[#FDE047]",
    heroBadge:
      "bg-gradient-to-br from-[#EF4444] to-[#B91C1C] border-[#FDE68A]/70 shadow-[0_6px_20px_rgba(239,68,68,0.45)]",
    heroBadgeTopText: "text-[#FEF3C7]",
    heroBadgeMainText: "text-white",
    dotActive: "bg-[#FBBF24] shadow-[0_0_6px_rgba(251,191,36,0.75)]",
    dotInactive: "bg-white/30 hover:bg-white/50",
    trustStrip: "bg-[#101424]/70 border-white/[0.07]",
    trustDivider: "divide-white/[0.10]",
    trustIcon: "text-[#FBBF24]",
    trustText: "text-slate-100",
    tabActive:
      "bg-gradient-to-r from-[#FF7A18] via-[#FF5A12] to-[#EA430A] border-[#FDBA74]/55 text-white shadow-[0_4px_16px_-2px_rgba(249,115,22,0.6)]",
    tabInactive:
      "bg-[#121626]/90 border-white/20 text-white/88 hover:border-white/35",
    headingIcon: "text-[#FDE047] fill-[#F97316]",
    headingText: "text-white",
    swooshStops: ["#F97316", "#FBBF24", "#F97316"],
    cardSurfaceOverride:
      "border-white/[0.13] bg-gradient-to-br from-[#191E34]/95 via-[#131729]/95 to-[#0E1221]/95 hover:border-[#F97316]/65 shadow-[0_10px_26px_-10px_rgba(0,0,0,0.75),inset_0_1px_0_rgba(255,255,255,0.08)]",
    cardCta:
      "bg-gradient-to-r from-[#FF7A18] via-[#FF5A12] to-[#E63E00] border-[#FDBA74]/40 text-white shadow-[0_4px_12px_-2px_rgba(249,115,22,0.55)]",
    focusRing: "focus-visible:ring-[#F97316]",
    useStoreCountLead: true,
    slides: [
      {
        id: "deals",
        headlineLead: "10 Stores.",
        headlineAccent: "Incredible Deals.",
        subtitle: "Clever finds, exciting deals & everyday favorites.",
        ctaLabel: "Explore Today's Deals",
        badgeTop: "UP TO",
        badgeMain: "70%",
        badgeSub: "OFF",
      },
      {
        id: "drops",
        headlineLead: "Flash Drops.",
        headlineAccent: "Limited Savings.",
        subtitle: "Handpicked trending gear & daily markdowns across top stores.",
        ctaLabel: "Shop Hottest Finds",
        badgeTop: "DAILY",
        badgeMain: "DROPS",
      },
      {
        id: "verified",
        headlineLead: "Direct Links.",
        headlineAccent: "Verified Stores.",
        subtitle: "Fast U.S. shipping & secure checkout straight from official shops.",
        ctaLabel: "Browse All Stores",
        badgeTop: "TOP",
        badgeMain: "PICKS",
      },
    ],
  },

  halloween: {
    headerText: "text-[#2D104D] dark:text-white",
    headerAccent: "text-[#EA580C] dark:text-[#FB923C]",
    headerAvatarBorder:
      "border-[#FB923C]/75 shadow-[0_2px_12px_rgba(249,115,22,0.35)]",
    bagStroke: "#FB923C",
    bagFill: "#2B1248",
    bagCheck: "#FDE68A",
    heroCard:
      "border-[#FB923C]/55 bg-gradient-to-r from-[#240D3E] via-[#3F1964] to-[#612744] shadow-[0_14px_34px_-10px_rgba(249,115,22,0.36)]",
    heroTopSheen: "via-[#FDBA74]/45",
    heroSpotlight: "bg-[#F97316]/30",
    heroHeadlineAccent: "text-[#FDBA74]",
    heroCta:
      "bg-gradient-to-r from-[#EA580C] via-[#F97316] to-[#FB923C] border-[#FED7AA]/55 text-white shadow-[0_6px_18px_-2px_rgba(234,88,12,0.58)]",
    heroCtaIcon: "text-[#FEF08A] fill-[#FEF08A]",
    heroBadge:
      "bg-gradient-to-br from-[#EA580C] to-[#9A3412] border-[#FDE68A]/70 shadow-[0_6px_18px_rgba(234,88,12,0.45)]",
    heroBadgeTopText: "text-[#FEF3C7]",
    heroBadgeMainText: "text-white",
    dotActive: "bg-[#FB923C] shadow-[0_0_6px_rgba(251,146,60,0.8)]",
    dotInactive: "bg-white/30 hover:bg-white/50",
    trustStrip:
      "bg-white/88 dark:bg-[#221138]/85 border-[#DFD2F2] dark:border-[#A78BFA]/25",
    trustDivider: "divide-[#7C3AED]/15 dark:divide-[#A78BFA]/20",
    trustIcon: "text-[#EA580C] dark:text-[#FB923C]",
    trustText: "text-[#261040] dark:text-[#FFF7ED]",
    tabActive:
      "bg-gradient-to-r from-[#EA580C] to-[#F97316] border-[#FDBA74]/55 text-white shadow-[0_4px_14px_-2px_rgba(234,88,12,0.52)]",
    tabInactive:
      "bg-white/88 dark:bg-[#24123D]/90 border-[#DECFF2] dark:border-[#A78BFA]/28 text-[#3B1863] dark:text-[#E9DDFF] hover:border-[#FB923C]/50",
    headingIcon: "text-[#FDE68A] fill-[#EA580C]",
    headingText: "text-[#2D104D] dark:text-[#FFF7ED]",
    swooshStops: ["#9333EA", "#F97316", "#FBBF24"],
    cardCta:
      "bg-gradient-to-r from-[#EA580C] to-[#F97316] border-[#FDBA74]/45 text-white shadow-[0_4px_12px_-2px_rgba(234,88,12,0.48)]",
    focusRing: "focus-visible:ring-[#FB923C]",
    useStoreCountLead: true,
    slides: [
      {
        id: "hlw-1",
        headlineLead: "Spooky Stores.",
        headlineAccent: "Wicked Deals.",
        subtitle: "Trick-or-treat steals, eerie finds & autumn favorites.",
        ctaLabel: "Explore Spooky Deals",
        badgeTop: "SPOOKY",
        badgeMain: "70%",
        badgeSub: "OFF",
      },
      {
        id: "hlw-2",
        headlineLead: "Midnight Drops.",
        headlineAccent: "Limited Treats.",
        subtitle: "No tricks — just scary-good markdowns across curated shops.",
        ctaLabel: "Shop Halloween Picks",
        badgeTop: "OCT",
        badgeMain: "DEALS",
      },
      {
        id: "hlw-3",
        headlineLead: "Direct Links.",
        headlineAccent: "Fast Delivery.",
        subtitle: "Fast U.S. shipping & secure checkout straight from official stores.",
        ctaLabel: "Browse All Stores",
        badgeTop: "TOP",
        badgeMain: "TREATS",
      },
    ],
  },

  thanksgiving: {
    headerText: "text-[#4A1E0C] dark:text-[#FFF5E8]",
    headerAccent: "text-[#C2410C] dark:text-[#FBBF24]",
    headerAvatarBorder:
      "border-[#F3BD6B]/80 shadow-[0_2px_10px_rgba(180,83,9,0.3)]",
    bagStroke: "#D97706",
    bagFill: "#5C200D",
    bagCheck: "#FDE68A",
    heroCard:
      "border-[#F3BD6B]/60 bg-gradient-to-r from-[#4E1B0B] via-[#7C2D12] to-[#A14019] shadow-[0_14px_32px_-8px_rgba(92,32,13,0.38)]",
    heroTopSheen: "via-[#FDE68A]/45",
    heroSpotlight: "bg-[#F59E0B]/28",
    heroHeadlineAccent: "text-[#FDE68A]",
    heroCta:
      "bg-gradient-to-r from-[#D97706] via-[#F59E0B] to-[#FBBF24] border-[#FEF3C7]/60 text-[#2E1105] shadow-[0_6px_18px_-2px_rgba(217,119,6,0.5)]",
    heroCtaIcon: "text-[#2E1105] fill-[#2E1105]",
    heroBadge:
      "bg-gradient-to-br from-[#4E7426] to-[#365314] border-[#FDE68A]/65 shadow-[0_6px_18px_rgba(54,83,20,0.4)]",
    heroBadgeTopText: "text-[#FEF3C7]",
    heroBadgeMainText: "text-white",
    dotActive: "bg-[#FDE68A] shadow-[0_0_6px_rgba(253,230,138,0.75)]",
    dotInactive: "bg-white/35 hover:bg-white/55",
    trustStrip:
      "bg-white/90 dark:bg-[#2F150B]/88 border-[#E6CCA8] dark:border-[#D97706]/30",
    trustDivider: "divide-[#9A3412]/15 dark:divide-[#F59E0B]/20",
    trustIcon: "text-[#C2410C] dark:text-[#FBBF24]",
    trustText: "text-[#3B1A0A] dark:text-[#FFF5E8]",
    tabActive:
      "bg-gradient-to-r from-[#9A3412] via-[#C2410C] to-[#D97706] border-[#F3BD6B]/55 text-white shadow-[0_4px_14px_-2px_rgba(180,83,9,0.45)]",
    tabInactive:
      "bg-white/90 dark:bg-[#2C140A]/90 border-[#E6CBA8] dark:border-[#D97706]/30 text-[#5C2A12] dark:text-[#FDE8CE] hover:border-[#C2410C]/50",
    headingIcon: "text-[#F59E0B] fill-[#C2410C]",
    headingText: "text-[#4A1E0C] dark:text-[#FFF5E8]",
    swooshStops: ["#C2410C", "#F59E0B", "#4E7426"],
    cardCta:
      "bg-gradient-to-r from-[#9A3412] via-[#C2410C] to-[#D97706] border-[#F3BD6B]/45 text-white shadow-[0_4px_12px_-2px_rgba(154,52,18,0.42)]",
    focusRing: "focus-visible:ring-[#D97706]",
    useStoreCountLead: true,
    slides: [
      {
        id: "tg-1",
        headlineLead: "Harvest Stores.",
        headlineAccent: "Thankful Savings.",
        subtitle: "Cozy autumn essentials, kitchen picks & warm home favorites.",
        ctaLabel: "Explore Harvest Deals",
        badgeTop: "AUTUMN",
        badgeMain: "SAVE",
        badgeSub: "BIG",
      },
      {
        id: "tg-2",
        headlineLead: "Fall Favorites.",
        headlineAccent: "Limited Offers.",
        subtitle: "Curated seasonal markdowns ready for Thanksgiving hosting.",
        ctaLabel: "Shop Fall Finds",
        badgeTop: "COZY",
        badgeMain: "PICKS",
      },
      {
        id: "tg-3",
        headlineLead: "Direct Links.",
        headlineAccent: "Official Shops.",
        subtitle: "Fast U.S. shipping & secure checkout straight from verified stores.",
        ctaLabel: "Browse All Stores",
        badgeTop: "TOP",
        badgeMain: "RATED",
      },
    ],
  },

  july4: {
    headerText: "text-white",
    headerAccent: "text-[#FCA5A5]",
    headerAvatarBorder:
      "border-white/80 shadow-[0_2px_10px_rgba(200,35,51,0.4)]",
    bagStroke: "#FFFFFF",
    bagFill: "#143061",
    bagCheck: "#FCA5A5",
    heroCard:
      "border-white/30 bg-gradient-to-r from-[#132F61] via-[#1B4284] to-[#23509B] shadow-[0_14px_30px_-8px_rgba(22,54,108,0.45)]",
    heroTopSheen: "via-white/45",
    heroSpotlight: "bg-[#EF4444]/26",
    heroHeadlineAccent: "text-[#FCA5A5]",
    heroCta:
      "bg-gradient-to-r from-[#B91C1C] via-[#DC2626] to-[#EF4444] border-white/45 text-white shadow-[0_6px_18px_-2px_rgba(200,35,51,0.55)]",
    heroCtaIcon: "text-[#FEF08A] fill-[#FEF08A]",
    heroBadge:
      "bg-gradient-to-br from-[#C82333] to-[#991B1B] border-white/75 shadow-[0_6px_18px_rgba(200,35,51,0.45)]",
    heroBadgeTopText: "text-[#FEE2E2]",
    heroBadgeMainText: "text-white",
    dotActive: "bg-[#F87171] shadow-[0_0_6px_rgba(248,113,113,0.8)]",
    dotInactive: "bg-white/35 hover:bg-white/55",
    trustStrip:
      "bg-white/92 dark:bg-[#112246]/90 border-[#C7D8EE] dark:border-[#3B82F6]/30",
    trustDivider: "divide-[#1D4ED8]/15 dark:divide-[#60A5FA]/20",
    trustIcon: "text-[#C82333] dark:text-[#60A5FA]",
    trustText: "text-[#12284B] dark:text-[#F1F6FF]",
    tabActive:
      "bg-gradient-to-r from-[#B91C1C] to-[#DC2626] border-[#FCA5A5]/55 text-white shadow-[0_4px_14px_-2px_rgba(200,35,51,0.48)]",
    tabInactive:
      "bg-white/92 dark:bg-[#102042]/90 border-[#C5D6EE] dark:border-[#3B82F6]/32 text-[#12284B] dark:text-[#E5EFFF] hover:border-[#2563EB]/50",
    headingIcon: "text-[#DC2626] dark:text-[#F87171] fill-[#DC2626]",
    headingText: "text-[#12284B] dark:text-[#F1F6FF]",
    swooshStops: ["#1D4ED8", "#DC2626", "#60A5FA"],
    cardCta:
      "bg-gradient-to-r from-[#B91C1C] to-[#DC2626] border-[#FCA5A5]/45 text-white shadow-[0_4px_12px_-2px_rgba(200,35,51,0.42)]",
    focusRing: "focus-visible:ring-[#1D4ED8]",
    useStoreCountLead: true,
    slides: [
      {
        id: "j4-1",
        headlineLead: "4th of July.",
        headlineAccent: "Star-Spangled Deals.",
        subtitle: "Red, white & blue summer markdowns across our favorite stores.",
        ctaLabel: "Explore July 4th Deals",
        badgeTop: "JULY 4",
        badgeMain: "SALE",
        badgeSub: "USA",
      },
      {
        id: "j4-2",
        headlineLead: "Summer Drops.",
        headlineAccent: "Big Savings.",
        subtitle: "Celebrate the long weekend with exclusive direct store steals.",
        ctaLabel: "Shop Summer Finds",
        badgeTop: "HOT",
        badgeMain: "DEALS",
      },
      {
        id: "j4-3",
        headlineLead: "Fast Shipping.",
        headlineAccent: "Verified Shops.",
        subtitle: "Fast U.S. shipping & secure checkout straight from official shops.",
        ctaLabel: "Browse All Stores",
        badgeTop: "U.S.",
        badgeMain: "DIRECT",
      },
    ],
  },

  "black-friday": {
    headerText: "text-[#0F172A] dark:text-white",
    headerAccent: "text-[#B45309] dark:text-[#F8D477]",
    headerAvatarBorder:
      "border-[#E5B84B]/80 shadow-[0_2px_12px_rgba(229,184,75,0.38)]",
    bagStroke: "#F8D477",
    bagFill: "#0E121D",
    bagCheck: "#22D3EE",
    heroCard:
      "border-[#E5B84B]/65 bg-gradient-to-r from-[#0B0E16] via-[#151A28] to-[#1F1226] shadow-[0_14px_36px_-10px_rgba(0,0,0,0.82)]",
    heroTopSheen: "via-[#F8D477]/55",
    heroSpotlight: "bg-[#E5B84B]/24",
    heroHeadlineAccent: "text-[#F8D477]",
    heroCta:
      "bg-gradient-to-r from-[#CFA034] via-[#F0C85A] to-[#F8DF8C] border-[#FEF0B8]/70 text-[#090B12] shadow-[0_6px_22px_-2px_rgba(229,184,75,0.52)]",
    heroCtaIcon: "text-[#090B12] fill-[#090B12]",
    heroBadge:
      "bg-gradient-to-br from-[#0F172A] to-[#1E1B2E] border-[#F8D477]/85 shadow-[0_6px_20px_rgba(229,184,75,0.38)]",
    heroBadgeTopText: "text-[#F8D477]",
    heroBadgeMainText: "text-white",
    dotActive: "bg-[#F8D477] shadow-[0_0_6px_rgba(248,212,119,0.8)]",
    dotInactive: "bg-white/30 hover:bg-white/50",
    trustStrip:
      "bg-white/92 dark:bg-[#111520]/88 border-[#E2E6EE] dark:border-[#E5B84B]/22",
    trustDivider: "divide-[#0F172A]/12 dark:divide-white/[0.10]",
    trustIcon: "text-[#CA8A04] dark:text-[#F8D477]",
    trustText: "text-[#0F172A] dark:text-[#F8FAFC]",
    tabActive:
      "bg-gradient-to-r from-[#CFA034] via-[#EAB949] to-[#F8D477] border-[#FEF0B8]/70 text-[#090B12] shadow-[0_4px_16px_-2px_rgba(229,184,75,0.5)]",
    tabInactive:
      "bg-white/90 dark:bg-[#10141E]/92 border-[#D8DEE9] dark:border-[#E5B84B]/28 text-[#1E293B] dark:text-[#E5E7EB] hover:border-[#E5B84B]/60",
    headingIcon: "text-[#CA8A04] dark:text-[#F8D477] fill-[#E5B84B]",
    headingText: "text-[#0F172A] dark:text-[#F8FAFC]",
    swooshStops: ["#E5B84B", "#EC4899", "#22D3EE"],
    cardCta:
      "bg-gradient-to-r from-[#0F172A] to-[#1E293B] dark:from-[#CFA034] dark:via-[#EAB949] dark:to-[#F8D477] border-[#E5B84B]/60 text-[#F8D477] dark:text-[#090B12] shadow-[0_4px_12px_-2px_rgba(229,184,75,0.42)]",
    focusRing: "focus-visible:ring-[#E5B84B]",
    useStoreCountLead: true,
    slides: [
      {
        id: "bf-1",
        headlineLead: "Black Friday.",
        headlineAccent: "VIP Doorbusters.",
        subtitle: "Biggest markdowns of the year across every curated store.",
        ctaLabel: "Unlock VIP Deals",
        badgeTop: "VIP",
        badgeMain: "70%",
        badgeSub: "OFF",
      },
      {
        id: "bf-2",
        headlineLead: "Midnight Sale.",
        headlineAccent: "Neon Steals.",
        subtitle: "Limited-quantity drops & exclusive Black Friday bundles.",
        ctaLabel: "Shop Black Friday",
        badgeTop: "BFCM",
        badgeMain: "LIVE",
      },
      {
        id: "bf-3",
        headlineLead: "Direct Links.",
        headlineAccent: "Verified Stores.",
        subtitle: "Skip the crowds — fast U.S. shipping & secure direct checkout.",
        ctaLabel: "Browse All Stores",
        badgeTop: "TOP",
        badgeMain: "VIP",
      },
    ],
  },

  christmas: {
    headerText: "text-[#144331] dark:text-[#FFFDF5]",
    headerAccent: "text-[#B91C1C] dark:text-[#FDE68A]",
    headerAvatarBorder:
      "border-[#F6CF75]/80 shadow-[0_2px_12px_rgba(246,207,117,0.35)]",
    bagStroke: "#F6CF75",
    bagFill: "#8B1622",
    bagCheck: "#86EFAC",
    heroCard:
      "border-[#F6CF75]/65 bg-gradient-to-r from-[#7A1320] via-[#A81C2B] to-[#0F3B2B] shadow-[0_14px_34px_-10px_rgba(122,19,32,0.48)]",
    heroTopSheen: "via-[#FDE68A]/50",
    heroSpotlight: "bg-[#F6CF75]/26",
    heroHeadlineAccent: "text-[#FDE68A]",
    heroCta:
      "bg-gradient-to-r from-[#15803D] via-[#16A34A] to-[#22C55E] border-[#F6CF75]/65 text-white shadow-[0_6px_18px_-2px_rgba(21,128,61,0.52)]",
    heroCtaIcon: "text-[#FDE68A] fill-[#FDE68A]",
    heroBadge:
      "bg-gradient-to-br from-[#0F3B2B] to-[#14532D] border-[#F6CF75]/80 shadow-[0_6px_18px_rgba(15,59,43,0.45)]",
    heroBadgeTopText: "text-[#FDE68A]",
    heroBadgeMainText: "text-white",
    dotActive: "bg-[#FDE68A] shadow-[0_0_6px_rgba(253,230,138,0.8)]",
    dotInactive: "bg-white/35 hover:bg-white/55",
    trustStrip:
      "bg-white/90 dark:bg-[#0D2A20]/88 border-[#CBE0D2] dark:border-[#F6CF75]/26",
    trustDivider: "divide-[#15803D]/15 dark:divide-[#F6CF75]/20",
    trustIcon: "text-[#B91C1C] dark:text-[#FDE68A]",
    trustText: "text-[#113124] dark:text-[#FFFDF5]",
    tabActive:
      "bg-gradient-to-r from-[#991B1B] via-[#B91C1C] to-[#DC2626] border-[#F6CF75]/60 text-white shadow-[0_4px_14px_-2px_rgba(185,28,28,0.5)]",
    tabInactive:
      "bg-white/90 dark:bg-[#0C261D]/90 border-[#C8DED0] dark:border-[#F6CF75]/30 text-[#144331] dark:text-[#FEF3C7] hover:border-[#F6CF75]/60",
    headingIcon: "text-[#B91C1C] dark:text-[#FDE68A] fill-[#DC2626]",
    headingText: "text-[#113124] dark:text-[#FFFDF5]",
    swooshStops: ["#DC2626", "#F6CF75", "#22C55E"],
    cardCta:
      "bg-gradient-to-r from-[#991B1B] via-[#B91C1C] to-[#DC2626] border-[#F6CF75]/50 text-white shadow-[0_4px_12px_-2px_rgba(185,28,28,0.46)]",
    focusRing: "focus-visible:ring-[#F6CF75]",
    useStoreCountLead: true,
    slides: [
      {
        id: "xmas-1",
        headlineLead: "Holiday Gifts.",
        headlineAccent: "Festive Deals.",
        subtitle: "Unwrap thoughtful gifts, stocking stuffers & seasonal savings.",
        ctaLabel: "Explore Holiday Deals",
        badgeTop: "HOLIDAY",
        badgeMain: "GIFT",
        badgeSub: "GUIDE",
      },
      {
        id: "xmas-2",
        headlineLead: "Merry Drops.",
        headlineAccent: "Winter Savings.",
        subtitle: "Curated holiday specials ready for fast delivery before Christmas.",
        ctaLabel: "Shop Gift Picks",
        badgeTop: "XMAS",
        badgeMain: "DEALS",
      },
      {
        id: "xmas-3",
        headlineLead: "Direct Links.",
        headlineAccent: "Trusted Shops.",
        subtitle: "Fast U.S. shipping & secure checkout straight from official stores.",
        ctaLabel: "Browse All Stores",
        badgeTop: "TOP",
        badgeMain: "GIFTS",
      },
    ],
  },

  valentine: {
    headerText: "text-[#881337] dark:text-[#FFF1F5]",
    headerAccent: "text-[#E11D48] dark:text-[#FDA4AF]",
    headerAvatarBorder:
      "border-[#FDA4AF]/80 shadow-[0_2px_12px_rgba(225,29,72,0.32)]",
    bagStroke: "#FB7185",
    bagFill: "#881337",
    bagCheck: "#FFE4EC",
    heroCard:
      "border-[#FBCFE8]/55 bg-gradient-to-r from-[#881337] via-[#BE123C] to-[#DB2777] shadow-[0_14px_32px_-8px_rgba(190,18,60,0.42)]",
    heroTopSheen: "via-[#FFE4EC]/50",
    heroSpotlight: "bg-[#FDA4AF]/30",
    heroHeadlineAccent: "text-[#FDE68A]",
    heroCta:
      "bg-gradient-to-r from-[#FFF1F5] to-[#FFE4EC] border-white/80 text-[#9F1239] shadow-[0_6px_18px_-2px_rgba(76,5,25,0.35)]",
    heroCtaIcon: "text-[#E11D48] fill-[#E11D48]",
    heroBadge:
      "bg-gradient-to-br from-[#9F1239] to-[#881337] border-[#FDE68A]/75 shadow-[0_6px_18px_rgba(136,19,55,0.45)]",
    heroBadgeTopText: "text-[#FDE68A]",
    heroBadgeMainText: "text-white",
    dotActive: "bg-[#FDE68A] shadow-[0_0_6px_rgba(253,230,138,0.8)]",
    dotInactive: "bg-white/35 hover:bg-white/55",
    trustStrip:
      "bg-white/90 dark:bg-[#32101D]/88 border-[#F9C6D6] dark:border-[#FB7185]/26",
    trustDivider: "divide-[#BE123C]/14 dark:divide-[#FB7185]/20",
    trustIcon: "text-[#E11D48] dark:text-[#FDA4AF]",
    trustText: "text-[#4C0519] dark:text-[#FFF1F5]",
    tabActive:
      "bg-gradient-to-r from-[#BE123C] via-[#E11D48] to-[#EC4899] border-[#FDA4AF]/55 text-white shadow-[0_4px_14px_-2px_rgba(225,29,72,0.48)]",
    tabInactive:
      "bg-white/90 dark:bg-[#2E0E1A]/90 border-[#F6C4D4] dark:border-[#FB7185]/30 text-[#881337] dark:text-[#FFE4EC] hover:border-[#E11D48]/50",
    headingIcon: "text-[#E11D48] dark:text-[#FDA4AF] fill-[#F43F5E]",
    headingText: "text-[#4C0519] dark:text-[#FFF1F5]",
    swooshStops: ["#E11D48", "#FB7185", "#FDE68A"],
    cardCta:
      "bg-gradient-to-r from-[#BE123C] via-[#E11D48] to-[#EC4899] border-[#FDA4AF]/45 text-white shadow-[0_4px_12px_-2px_rgba(225,29,72,0.44)]",
    focusRing: "focus-visible:ring-[#E11D48]",
    useStoreCountLead: true,
    slides: [
      {
        id: "val-1",
        headlineLead: "Sweet Finds.",
        headlineAccent: "Romantic Deals.",
        subtitle: "Thoughtful Valentine's gifts & lovely everyday treasures.",
        ctaLabel: "Explore Sweet Deals",
        badgeTop: "SWEET",
        badgeMain: "LOVE",
        badgeSub: "PICKS",
      },
      {
        id: "val-2",
        headlineLead: "Gift Ideas.",
        headlineAccent: "Lovely Savings.",
        subtitle: "Curated surprises they'll adore — delivered right on time.",
        ctaLabel: "Shop Valentine Gifts",
        badgeTop: "FEB 14",
        badgeMain: "DEALS",
      },
      {
        id: "val-3",
        headlineLead: "Direct Links.",
        headlineAccent: "Verified Shops.",
        subtitle: "Fast U.S. shipping & secure checkout straight from official stores.",
        ctaLabel: "Browse All Stores",
        badgeTop: "TOP",
        badgeMain: "GIFTS",
      },
    ],
  },

  "new-year": {
    headerText: "text-[#162044] dark:text-[#FFFDF5]",
    headerAccent: "text-[#B8860B] dark:text-[#F8DA82]",
    headerAvatarBorder:
      "border-[#F5D076]/80 shadow-[0_2px_12px_rgba(245,208,118,0.38)]",
    bagStroke: "#F5D076",
    bagFill: "#0B122E",
    bagCheck: "#FEF3C7",
    heroCard:
      "border-[#F5D076]/65 bg-gradient-to-r from-[#0B122E] via-[#14204D] to-[#1E3170] shadow-[0_14px_34px_-10px_rgba(11,18,46,0.58)]",
    heroTopSheen: "via-[#F8DA82]/55",
    heroSpotlight: "bg-[#E5B84B]/26",
    heroHeadlineAccent: "text-[#F8DA82]",
    heroCta:
      "bg-gradient-to-r from-[#CFA034] via-[#EBC45B] to-[#F8DF8C] border-[#FFF3C4]/75 text-[#090D1D] shadow-[0_6px_20px_-2px_rgba(235,196,91,0.5)]",
    heroCtaIcon: "text-[#090D1D] fill-[#090D1D]",
    heroBadge:
      "bg-gradient-to-br from-[#14204D] to-[#0B122E] border-[#F8DA82]/80 shadow-[0_6px_18px_rgba(229,184,75,0.36)]",
    heroBadgeTopText: "text-[#F8DA82]",
    heroBadgeMainText: "text-white",
    dotActive: "bg-[#F8DA82] shadow-[0_0_6px_rgba(248,218,130,0.8)]",
    dotInactive: "bg-white/30 hover:bg-white/50",
    trustStrip:
      "bg-white/92 dark:bg-[#0E1530]/88 border-[#E6D9B8] dark:border-[#F5D076]/26",
    trustDivider: "divide-[#162044]/12 dark:divide-[#F5D076]/18",
    trustIcon: "text-[#B8860B] dark:text-[#F8DA82]",
    trustText: "text-[#101833] dark:text-[#FFFDF5]",
    tabActive:
      "bg-gradient-to-r from-[#CFA034] via-[#EBC45B] to-[#F8DF8C] border-[#FFF3C4]/70 text-[#090D1D] shadow-[0_4px_14px_-2px_rgba(229,184,75,0.48)]",
    tabInactive:
      "bg-white/90 dark:bg-[#0D142E]/90 border-[#DFCFA5] dark:border-[#F5D076]/30 text-[#162044] dark:text-[#F8FAFC] hover:border-[#F5D076]/60",
    headingIcon: "text-[#C8962E] dark:text-[#F8DA82] fill-[#E5B84B]",
    headingText: "text-[#101833] dark:text-[#FFFDF5]",
    swooshStops: ["#CFA034", "#F8DA82", "#60A5FA"],
    cardCta:
      "bg-gradient-to-r from-[#14204D] to-[#1E3373] dark:from-[#CFA034] dark:via-[#EBC45B] dark:to-[#F8DF8C] border-[#F5D076]/55 text-[#F8DA82] dark:text-[#090D1D] shadow-[0_4px_12px_-2px_rgba(229,184,75,0.4)]",
    focusRing: "focus-visible:ring-[#F5D076]",
    useStoreCountLead: true,
    slides: [
      {
        id: "ny-1",
        headlineLead: "New Year.",
        headlineAccent: "Fresh Deals.",
        subtitle: "Kick off the year with fresh upgrades & sparkling savings.",
        ctaLabel: "Explore New Year Deals",
        badgeTop: "NEW",
        badgeMain: "YEAR",
        badgeSub: "SALE",
      },
      {
        id: "ny-2",
        headlineLead: "Gala Drops.",
        headlineAccent: "Golden Picks.",
        subtitle: "Handpicked favorites to refresh your routine for less.",
        ctaLabel: "Shop Top Picks",
        badgeTop: "VIP",
        badgeMain: "FRESH",
      },
      {
        id: "ny-3",
        headlineLead: "Direct Links.",
        headlineAccent: "Verified Stores.",
        subtitle: "Fast U.S. shipping & secure checkout straight from official shops.",
        ctaLabel: "Browse All Stores",
        badgeTop: "2026",
        badgeMain: "DEALS",
      },
    ],
  },

  easter: {
    headerText: "text-[#4C1D95] dark:text-[#FAF5FF]",
    headerAccent: "text-[#059669] dark:text-[#6EE7B7]",
    headerAvatarBorder:
      "border-[#C4B5FD]/80 shadow-[0_2px_10px_rgba(124,58,237,0.28)]",
    bagStroke: "#8B5CF6",
    bagFill: "#4C1D95",
    bagCheck: "#FEF08A",
    heroCard:
      "border-[#E9D5FF]/60 bg-gradient-to-r from-[#5B3596] via-[#7346B5] to-[#8F5BC4] shadow-[0_14px_32px_-8px_rgba(109,40,217,0.34)]",
    heroTopSheen: "via-[#FEF08A]/50",
    heroSpotlight: "bg-[#A7F3D0]/26",
    heroHeadlineAccent: "text-[#FEF08A]",
    heroCta:
      "bg-gradient-to-r from-[#FEF08A] via-[#FDE047] to-[#FACC15] border-white/75 text-[#3B0764] shadow-[0_6px_18px_-2px_rgba(76,29,149,0.35)]",
    heroCtaIcon: "text-[#6D28D9] fill-[#6D28D9]",
    heroBadge:
      "bg-gradient-to-br from-[#059669] to-[#047857] border-[#FEF08A]/75 shadow-[0_6px_18px_rgba(5,150,105,0.38)]",
    heroBadgeTopText: "text-[#FEF9C3]",
    heroBadgeMainText: "text-white",
    dotActive: "bg-[#FEF08A] shadow-[0_0_6px_rgba(254,240,138,0.8)]",
    dotInactive: "bg-white/35 hover:bg-white/55",
    trustStrip:
      "bg-white/90 dark:bg-[#1E1633]/88 border-[#E2D6F7] dark:border-[#C4B5FD]/26",
    trustDivider: "divide-[#7C3AED]/14 dark:divide-[#C4B5FD]/20",
    trustIcon: "text-[#7C3AED] dark:text-[#C4B5FD]",
    trustText: "text-[#2E1065] dark:text-[#FAF5FF]",
    tabActive:
      "bg-gradient-to-r from-[#6D28D9] via-[#7C3AED] to-[#9333EA] border-[#DDD6FE]/55 text-white shadow-[0_4px_14px_-2px_rgba(124,58,237,0.45)]",
    tabInactive:
      "bg-white/90 dark:bg-[#1E1533]/90 border-[#DDD0F7] dark:border-[#C4B5FD]/28 text-[#4C1D95] dark:text-[#EDE9FE] hover:border-[#8B5CF6]/55",
    headingIcon: "text-[#7C3AED] dark:text-[#C4B5FD] fill-[#A855F7]",
    headingText: "text-[#2E1065] dark:text-[#FAF5FF]",
    swooshStops: ["#8B5CF6", "#10B981", "#F472B6"],
    cardCta:
      "bg-gradient-to-r from-[#6D28D9] via-[#7C3AED] to-[#9333EA] border-[#DDD6FE]/45 text-white shadow-[0_4px_12px_-2px_rgba(109,40,217,0.42)]",
    focusRing: "focus-visible:ring-[#8B5CF6]",
    useStoreCountLead: true,
    slides: [
      {
        id: "eas-1",
        headlineLead: "Spring Bloom.",
        headlineAccent: "Fresh Deals.",
        subtitle: "Bright spring finds, pastel picks & cheerful seasonal steals.",
        ctaLabel: "Explore Spring Deals",
        badgeTop: "SPRING",
        badgeMain: "BLOOM",
        badgeSub: "SALE",
      },
      {
        id: "eas-2",
        headlineLead: "Easter Picks.",
        headlineAccent: "Hidden Gems.",
        subtitle: "Discover egg-citing surprises across our curated specialty shops.",
        ctaLabel: "Shop Spring Finds",
        badgeTop: "FRESH",
        badgeMain: "PICKS",
      },
      {
        id: "eas-3",
        headlineLead: "Direct Links.",
        headlineAccent: "Verified Stores.",
        subtitle: "Fast U.S. shipping & secure checkout straight from official shops.",
        ctaLabel: "Browse All Stores",
        badgeTop: "TOP",
        badgeMain: "RATED",
      },
    ],
  },

  "mother-day": {
    headerText: "text-[#5C1D30] dark:text-[#FFF5F7]",
    headerAccent: "text-[#BE3E63] dark:text-[#F4A7BE]",
    headerAvatarBorder:
      "border-[#F2CDBB]/80 shadow-[0_2px_10px_rgba(141,52,80,0.3)]",
    bagStroke: "#E8648B",
    bagFill: "#6B243B",
    bagCheck: "#F2CDBB",
    heroCard:
      "border-[#F2CDBB]/65 bg-gradient-to-r from-[#6B243B] via-[#8D3450] to-[#B04B67] shadow-[0_14px_32px_-8px_rgba(141,52,80,0.38)]",
    heroTopSheen: "via-[#F2CDBB]/55",
    heroSpotlight: "bg-[#F4D3C2]/26",
    heroHeadlineAccent: "text-[#F8D8C6]",
    heroCta:
      "bg-gradient-to-r from-[#FFF8F5] to-[#FCE7EE] border-[#F2CDBB]/80 text-[#7A2842] shadow-[0_6px_18px_-2px_rgba(58,14,28,0.32)]",
    heroCtaIcon: "text-[#BE3E63] fill-[#BE3E63]",
    heroBadge:
      "bg-gradient-to-br from-[#3F7A68] to-[#2E5E4F] border-[#F2CDBB]/75 shadow-[0_6px_18px_rgba(46,94,79,0.4)]",
    heroBadgeTopText: "text-[#F8D8C6]",
    heroBadgeMainText: "text-white",
    dotActive: "bg-[#F8D8C6] shadow-[0_0_6px_rgba(248,216,198,0.8)]",
    dotInactive: "bg-white/35 hover:bg-white/55",
    trustStrip:
      "bg-white/92 dark:bg-[#2B131D]/88 border-[#EED3CC] dark:border-[#E5A99C]/26",
    trustDivider: "divide-[#8D3450]/14 dark:divide-[#E5A99C]/20",
    trustIcon: "text-[#BE3E63] dark:text-[#F4A7BE]",
    trustText: "text-[#471625] dark:text-[#FFF5F7]",
    tabActive:
      "bg-gradient-to-r from-[#8C2644] via-[#B23659] to-[#CE4D70] border-[#F2CDBB]/55 text-white shadow-[0_4px_14px_-2px_rgba(157,44,77,0.45)]",
    tabInactive:
      "bg-white/90 dark:bg-[#28111B]/90 border-[#EBD1CA] dark:border-[#E5A99C]/28 text-[#6E263C] dark:text-[#FCE7EF] hover:border-[#BE3E63]/50",
    headingIcon: "text-[#BE3E63] dark:text-[#F4A7BE] fill-[#E8648B]",
    headingText: "text-[#471625] dark:text-[#FFF5F7]",
    swooshStops: ["#BE3E63", "#E5A99C", "#5FA892"],
    cardCta:
      "bg-gradient-to-r from-[#8C2644] via-[#B23659] to-[#CE4D70] border-[#F2CDBB]/45 text-white shadow-[0_4px_12px_-2px_rgba(140,38,68,0.42)]",
    focusRing: "focus-visible:ring-[#BE3E63]",
    useStoreCountLead: true,
    slides: [
      {
        id: "md-1",
        headlineLead: "Mother's Day.",
        headlineAccent: "Curated Gifts.",
        subtitle: "Elegant gifts, self-care picks & heartfelt everyday favorites.",
        ctaLabel: "Explore Gift Deals",
        badgeTop: "FOR",
        badgeMain: "MOM",
        badgeSub: "GIFTS",
      },
      {
        id: "md-2",
        headlineLead: "Thoughtful Finds.",
        headlineAccent: "Special Savings.",
        subtitle: "Make her day memorable with boutique finds at sweet prices.",
        ctaLabel: "Shop Mother's Day",
        badgeTop: "MAY",
        badgeMain: "PICKS",
      },
      {
        id: "md-3",
        headlineLead: "Direct Links.",
        headlineAccent: "Verified Stores.",
        subtitle: "Fast U.S. shipping & secure checkout straight from official shops.",
        ctaLabel: "Browse All Stores",
        badgeTop: "TOP",
        badgeMain: "GIFTS",
      },
    ],
  },

  "father-day": {
    headerText: "text-[#162742] dark:text-[#F8FAFC]",
    headerAccent: "text-[#B45309] dark:text-[#F3B05C]",
    headerAvatarBorder:
      "border-[#E5A254]/80 shadow-[0_2px_12px_rgba(229,162,84,0.34)]",
    bagStroke: "#E5A254",
    bagFill: "#0F1A2C",
    bagCheck: "#FBD39A",
    heroCard:
      "border-[#D98834]/60 bg-gradient-to-r from-[#0F1A2C] via-[#182944] to-[#233856] shadow-[0_14px_34px_-8px_rgba(11,18,30,0.52)]",
    heroTopSheen: "via-[#F3B05C]/45",
    heroSpotlight: "bg-[#D98834]/24",
    heroHeadlineAccent: "text-[#F3B05C]",
    heroCta:
      "bg-gradient-to-r from-[#C86D18] via-[#E2892B] to-[#F3A647] border-[#FBD39A]/60 text-[#0B1320] shadow-[0_6px_18px_-2px_rgba(226,137,43,0.48)]",
    heroCtaIcon: "text-[#0B1320] fill-[#0B1320]",
    heroBadge:
      "bg-gradient-to-br from-[#C86D18] to-[#9A5110] border-[#FBD39A]/70 shadow-[0_6px_18px_rgba(200,109,24,0.4)]",
    heroBadgeTopText: "text-[#FEF3C7]",
    heroBadgeMainText: "text-white",
    dotActive: "bg-[#F3B05C] shadow-[0_0_6px_rgba(243,176,92,0.8)]",
    dotInactive: "bg-white/30 hover:bg-white/50",
    trustStrip:
      "bg-white/92 dark:bg-[#121D30]/88 border-[#D6DEE8] dark:border-[#94A3B8]/22",
    trustDivider: "divide-[#1E3A5F]/14 dark:divide-white/[0.10]",
    trustIcon: "text-[#B45309] dark:text-[#F3B05C]",
    trustText: "text-[#101C2E] dark:text-[#F8FAFC]",
    tabActive:
      "bg-gradient-to-r from-[#B45309] via-[#D97706] to-[#E59238] border-[#FBD39A]/55 text-white shadow-[0_4px_14px_-2px_rgba(180,83,9,0.46)]",
    tabInactive:
      "bg-white/90 dark:bg-[#111C2E]/90 border-[#CBD5E1] dark:border-[#E5A254]/28 text-[#162742] dark:text-[#E2E8F0] hover:border-[#E5A254]/60",
    headingIcon: "text-[#C2691A] dark:text-[#F3B05C] fill-[#E59238]",
    headingText: "text-[#101C2E] dark:text-[#F8FAFC]",
    swooshStops: ["#1E3A5F", "#E59238", "#FBD39A"],
    cardCta:
      "bg-gradient-to-r from-[#B45309] to-[#D97706] border-[#F3B05C]/45 text-white shadow-[0_4px_12px_-2px_rgba(180,83,9,0.42)]",
    focusRing: "focus-visible:ring-[#E59238]",
    useStoreCountLead: true,
    slides: [
      {
        id: "fd-1",
        headlineLead: "Father's Day.",
        headlineAccent: "Tailored Gifts.",
        subtitle: "Smart gear, coffee essentials & standout gifts Dad will love.",
        ctaLabel: "Explore Gift Guide",
        badgeTop: "FOR",
        badgeMain: "DAD",
        badgeSub: "PICKS",
      },
      {
        id: "fd-2",
        headlineLead: "Built to Last.",
        headlineAccent: "Smart Savings.",
        subtitle: "Handpicked gadgets, fitness gear & everyday upgrades.",
        ctaLabel: "Shop Father's Day",
        badgeTop: "JUNE",
        badgeMain: "DEALS",
      },
      {
        id: "fd-3",
        headlineLead: "Direct Links.",
        headlineAccent: "Verified Stores.",
        subtitle: "Fast U.S. shipping & secure checkout straight from official shops.",
        ctaLabel: "Browse All Stores",
        badgeTop: "TOP",
        badgeMain: "GEAR",
      },
    ],
  },

  "back-to-school": {
    headerText: "text-[#17356E] dark:text-[#EFF6FF]",
    headerAccent: "text-[#D97706] dark:text-[#FBBF24]",
    headerAvatarBorder:
      "border-[#FBBF24]/80 shadow-[0_2px_10px_rgba(37,99,235,0.28)]",
    bagStroke: "#2563EB",
    bagFill: "#163673",
    bagCheck: "#FDE047",
    heroCard:
      "border-[#FBBF24]/60 bg-gradient-to-r from-[#163673] via-[#1D4796] to-[#165C63] shadow-[0_14px_32px_-8px_rgba(29,78,216,0.38)]",
    heroTopSheen: "via-[#FDE047]/45",
    heroSpotlight: "bg-[#FBBF24]/24",
    heroHeadlineAccent: "text-[#FDE047]",
    heroCta:
      "bg-gradient-to-r from-[#D97706] via-[#F59E0B] to-[#FBBF24] border-[#FEF3C7]/65 text-[#0F1E3A] shadow-[0_6px_18px_-2px_rgba(245,158,11,0.48)]",
    heroCtaIcon: "text-[#0F1E3A] fill-[#0F1E3A]",
    heroBadge:
      "bg-gradient-to-br from-[#D97706] to-[#B45309] border-[#FEF08A]/75 shadow-[0_6px_18px_rgba(217,119,6,0.42)]",
    heroBadgeTopText: "text-[#FEF9C3]",
    heroBadgeMainText: "text-white",
    dotActive: "bg-[#FDE047] shadow-[0_0_6px_rgba(253,224,71,0.8)]",
    dotInactive: "bg-white/35 hover:bg-white/55",
    trustStrip:
      "bg-white/92 dark:bg-[#121F36]/88 border-[#CCDDF4] dark:border-[#60A5FA]/26",
    trustDivider: "divide-[#1D4ED8]/14 dark:divide-[#60A5FA]/20",
    trustIcon: "text-[#2563EB] dark:text-[#FBBF24]",
    trustText: "text-[#112447] dark:text-[#F8FAFC]",
    tabActive:
      "bg-gradient-to-r from-[#1D4ED8] via-[#2563EB] to-[#3B82F6] border-[#93C5FD]/55 text-white shadow-[0_4px_14px_-2px_rgba(37,99,235,0.48)]",
    tabInactive:
      "bg-white/92 dark:bg-[#101C33]/90 border-[#C7D8F2] dark:border-[#60A5FA]/28 text-[#17356E] dark:text-[#EFF6FF] hover:border-[#2563EB]/55",
    headingIcon: "text-[#2563EB] dark:text-[#FBBF24] fill-[#3B82F6]",
    headingText: "text-[#112447] dark:text-[#F8FAFC]",
    swooshStops: ["#2563EB", "#F59E0B", "#14B8A6"],
    cardCta:
      "bg-gradient-to-r from-[#1D4ED8] via-[#2563EB] to-[#3B82F6] border-[#93C5FD]/45 text-white shadow-[0_4px_12px_-2px_rgba(37,99,235,0.44)]",
    focusRing: "focus-visible:ring-[#2563EB]",
    useStoreCountLead: true,
    slides: [
      {
        id: "bts-1",
        headlineLead: "Back to School.",
        headlineAccent: "Smart Savings.",
        subtitle: "Dorm essentials, desk gear & lunchbox picks for the new term.",
        ctaLabel: "Explore Campus Deals",
        badgeTop: "CAMPUS",
        badgeMain: "SAVE",
        badgeSub: "BIG",
      },
      {
        id: "bts-2",
        headlineLead: "Study Ready.",
        headlineAccent: "Daily Deals.",
        subtitle: "Upgrade your backpack, workspace & daily essentials for less.",
        ctaLabel: "Shop School Picks",
        badgeTop: "A+",
        badgeMain: "DEALS",
      },
      {
        id: "bts-3",
        headlineLead: "Direct Links.",
        headlineAccent: "Verified Stores.",
        subtitle: "Fast U.S. shipping & secure checkout straight from official shops.",
        ctaLabel: "Browse All Stores",
        badgeTop: "TOP",
        badgeMain: "PICKS",
      },
    ],
  },

  "labor-day": {
    headerText: "text-[#124554] dark:text-[#F0F9FB]",
    headerAccent: "text-[#DC5338] dark:text-[#F59573]",
    headerAvatarBorder:
      "border-[#F8C872]/80 shadow-[0_2px_10px_rgba(220,83,56,0.3)]",
    bagStroke: "#F07148",
    bagFill: "#0F3847",
    bagCheck: "#F8C872",
    heroCard:
      "border-[#F5B971]/60 bg-gradient-to-r from-[#0F3847] via-[#185266] to-[#8C3D34] shadow-[0_14px_32px_-8px_rgba(15,56,71,0.42)]",
    heroTopSheen: "via-[#F8C872]/50",
    heroSpotlight: "bg-[#F07148]/28",
    heroHeadlineAccent: "text-[#F8C872]",
    heroCta:
      "bg-gradient-to-r from-[#C24129] via-[#DC5338] to-[#EE6C4D] border-[#FDBA9F]/55 text-white shadow-[0_6px_18px_-2px_rgba(220,83,56,0.5)]",
    heroCtaIcon: "text-[#FEF08A] fill-[#FEF08A]",
    heroBadge:
      "bg-gradient-to-br from-[#DC5338] to-[#B83B23] border-[#FDE0A6]/75 shadow-[0_6px_18px_rgba(220,83,56,0.42)]",
    heroBadgeTopText: "text-[#FEF3C7]",
    heroBadgeMainText: "text-white",
    dotActive: "bg-[#F8C872] shadow-[0_0_6px_rgba(248,200,114,0.8)]",
    dotInactive: "bg-white/35 hover:bg-white/55",
    trustStrip:
      "bg-white/92 dark:bg-[#102631]/88 border-[#EBD5C3] dark:border-[#56CBE0]/24",
    trustDivider: "divide-[#0E6476]/14 dark:divide-[#56CBE0]/20",
    trustIcon: "text-[#DC5338] dark:text-[#F59573]",
    trustText: "text-[#0F2F3B] dark:text-[#F5FBFC]",
    tabActive:
      "bg-gradient-to-r from-[#C24129] via-[#DC5338] to-[#EE6C4D] border-[#FDBA9F]/55 text-white shadow-[0_4px_14px_-2px_rgba(220,83,56,0.48)]",
    tabInactive:
      "bg-white/90 dark:bg-[#0F242F]/90 border-[#E9D2BE] dark:border-[#F07148]/28 text-[#124554] dark:text-[#F0F9FB] hover:border-[#DC5338]/50",
    headingIcon: "text-[#DC5338] dark:text-[#F59573] fill-[#F07148]",
    headingText: "text-[#0F2F3B] dark:text-[#F5FBFC]",
    swooshStops: ["#DC5338", "#F8C872", "#22A8C2"],
    cardCta:
      "bg-gradient-to-r from-[#C24129] via-[#DC5338] to-[#EE6C4D] border-[#FDBA9F]/45 text-white shadow-[0_4px_12px_-2px_rgba(220,83,56,0.42)]",
    focusRing: "focus-visible:ring-[#DC5338]",
    useStoreCountLead: true,
    slides: [
      {
        id: "ld-1",
        headlineLead: "Labor Day.",
        headlineAccent: "Weekend Steals.",
        subtitle: "End-of-summer clearance & long-weekend savings across top stores.",
        ctaLabel: "Explore Weekend Deals",
        badgeTop: "LABOR",
        badgeMain: "DAY",
        badgeSub: "SALE",
      },
      {
        id: "ld-2",
        headlineLead: "Final Summer.",
        headlineAccent: "Hot Markdowns.",
        subtitle: "Grab outdoor, home & lifestyle favorites before prices reset.",
        ctaLabel: "Shop Clearance Finds",
        badgeTop: "END OF",
        badgeMain: "SUMMER",
      },
      {
        id: "ld-3",
        headlineLead: "Direct Links.",
        headlineAccent: "Verified Stores.",
        subtitle: "Fast U.S. shipping & secure checkout straight from official shops.",
        ctaLabel: "Browse All Stores",
        badgeTop: "TOP",
        badgeMain: "DEALS",
      },
    ],
  },

  "cyber-monday": {
    headerText: "text-[#1E1B4B] dark:text-[#E0F2FE]",
    headerAccent: "text-[#0891B2] dark:text-[#22D3EE]",
    headerAvatarBorder:
      "border-[#22D3EE]/80 shadow-[0_2px_14px_rgba(34,211,238,0.42)]",
    bagStroke: "#22D3EE",
    bagFill: "#0A102E",
    bagCheck: "#A78BFA",
    heroCard:
      "border-[#22D3EE]/60 bg-gradient-to-r from-[#0A102E] via-[#141D52] to-[#231654] shadow-[0_14px_34px_-10px_rgba(34,211,238,0.34)]",
    heroTopSheen: "via-[#67E8F9]/55",
    heroSpotlight: "bg-[#22D3EE]/26",
    heroHeadlineAccent: "text-[#67E8F9]",
    heroCta:
      "bg-gradient-to-r from-[#06B6D4] via-[#22D3EE] to-[#67E8F9] border-[#CFFAFE]/70 text-[#041423] shadow-[0_6px_22px_-2px_rgba(34,211,238,0.55)]",
    heroCtaIcon: "text-[#041423] fill-[#041423]",
    heroBadge:
      "bg-gradient-to-br from-[#4F46E5] to-[#7C3AED] border-[#67E8F9]/80 shadow-[0_6px_20px_rgba(79,70,229,0.45)]",
    heroBadgeTopText: "text-[#A5F3FC]",
    heroBadgeMainText: "text-white",
    dotActive: "bg-[#22D3EE] shadow-[0_0_6px_rgba(34,211,238,0.85)]",
    dotInactive: "bg-white/30 hover:bg-white/50",
    trustStrip:
      "bg-white/92 dark:bg-[#0C1330]/88 border-[#CFD9FB] dark:border-[#22D3EE]/24",
    trustDivider: "divide-[#4F46E5]/14 dark:divide-[#22D3EE]/18",
    trustIcon: "text-[#0891B2] dark:text-[#22D3EE]",
    trustText: "text-[#0F172A] dark:text-[#F8FAFC]",
    tabActive:
      "bg-gradient-to-r from-[#0891B2] via-[#2563EB] to-[#7C3AED] border-[#A5F3FC]/55 text-white shadow-[0_4px_16px_-2px_rgba(34,211,238,0.45)]",
    tabInactive:
      "bg-white/92 dark:bg-[#0B112B]/92 border-[#C7D2FE] dark:border-[#22D3EE]/30 text-[#1E1B4B] dark:text-[#E0F2FE] hover:border-[#22D3EE]/60",
    headingIcon: "text-[#0891B2] dark:text-[#22D3EE] fill-[#06B6D4]",
    headingText: "text-[#0F172A] dark:text-[#F8FAFC]",
    swooshStops: ["#06B6D4", "#6366F1", "#A855F7"],
    cardCta:
      "bg-gradient-to-r from-[#4338CA] via-[#2563EB] to-[#0891B2] dark:from-[#06B6D4] dark:via-[#22D3EE] dark:to-[#67E8F9] border-[#67E8F9]/55 text-white dark:text-[#041423] shadow-[0_4px_14px_-2px_rgba(34,211,238,0.45)]",
    focusRing: "focus-visible:ring-[#22D3EE]",
    useStoreCountLead: true,
    slides: [
      {
        id: "cm-1",
        headlineLead: "Cyber Monday.",
        headlineAccent: "Electric Deals.",
        subtitle: "Online-only tech drops, creator gear & cyber week steals.",
        ctaLabel: "Explore Cyber Deals",
        badgeTop: "CYBER",
        badgeMain: "70%",
        badgeSub: "OFF",
      },
      {
        id: "cm-2",
        headlineLead: "Digital Drops.",
        headlineAccent: "Limited Stock.",
        subtitle: "24-hour flash offers across gadgets, desk & smart finds.",
        ctaLabel: "Shop Cyber Drops",
        badgeTop: "24H",
        badgeMain: "ONLY",
      },
      {
        id: "cm-3",
        headlineLead: "Direct Links.",
        headlineAccent: "Verified Stores.",
        subtitle: "Fast U.S. shipping & secure checkout straight from official shops.",
        ctaLabel: "Browse All Stores",
        badgeTop: "FAST",
        badgeMain: "DIRECT",
      },
    ],
  },

  "prime-day": {
    headerText: "text-[#0D2B4E] dark:text-[#E0F2FE]",
    headerAccent: "text-[#E08200] dark:text-[#FFAD1F]",
    headerAvatarBorder:
      "border-[#FFAD1F]/80 shadow-[0_2px_12px_rgba(255,173,31,0.38)]",
    bagStroke: "#38BDF8",
    bagFill: "#091E38",
    bagCheck: "#FFAD1F",
    heroCard:
      "border-[#38BDF8]/60 bg-gradient-to-r from-[#091E38] via-[#0D325E] to-[#0B4B7D] shadow-[0_14px_34px_-8px_rgba(0,168,225,0.4)]",
    heroTopSheen: "via-[#7DD3FC]/50",
    heroSpotlight: "bg-[#FF9900]/26",
    heroHeadlineAccent: "text-[#FFAD1F]",
    heroCta:
      "bg-gradient-to-r from-[#E08200] via-[#F59E0B] to-[#FFB52E] border-[#FDE68A]/70 text-[#08172B] shadow-[0_6px_20px_-2px_rgba(245,158,11,0.52)]",
    heroCtaIcon: "text-[#08172B] fill-[#08172B]",
    heroBadge:
      "bg-gradient-to-br from-[#00A8E1] to-[#0284C7] border-[#BAE6FD]/80 shadow-[0_6px_18px_rgba(0,168,225,0.45)]",
    heroBadgeTopText: "text-[#E0F2FE]",
    heroBadgeMainText: "text-white",
    dotActive: "bg-[#FFAD1F] shadow-[0_0_6px_rgba(255,173,31,0.8)]",
    dotInactive: "bg-white/35 hover:bg-white/55",
    trustStrip:
      "bg-white/92 dark:bg-[#0B203B]/88 border-[#C3DFF5] dark:border-[#38BDF8]/26",
    trustDivider: "divide-[#0284C7]/14 dark:divide-[#38BDF8]/20",
    trustIcon: "text-[#E08200] dark:text-[#FFAD1F]",
    trustText: "text-[#0B223D] dark:text-[#F8FAFC]",
    tabActive:
      "bg-gradient-to-r from-[#E08200] via-[#F59E0B] to-[#FFB52E] border-[#FDE68A]/65 text-[#08172B] shadow-[0_4px_14px_-2px_rgba(245,158,11,0.48)]",
    tabInactive:
      "bg-white/92 dark:bg-[#0A1D36]/92 border-[#BFE0F7] dark:border-[#38BDF8]/30 text-[#0D2B4E] dark:text-[#E0F2FE] hover:border-[#38BDF8]/60",
    headingIcon: "text-[#E08200] dark:text-[#FFAD1F] fill-[#F59E0B]",
    headingText: "text-[#0B223D] dark:text-[#F8FAFC]",
    swooshStops: ["#00A8E1", "#38BDF8", "#FF9900"],
    cardCta:
      "bg-gradient-to-r from-[#E08200] via-[#F59E0B] to-[#FFB52E] border-[#FDE68A]/55 text-[#08172B] shadow-[0_4px_12px_-2px_rgba(245,158,11,0.44)]",
    focusRing: "focus-visible:ring-[#38BDF8]",
    useStoreCountLead: true,
    slides: [
      {
        id: "pd-1",
        headlineLead: "Prime Day.",
        headlineAccent: "Big Deal Days.",
        subtitle: "Lightning savings & member-favorite finds across top shops.",
        ctaLabel: "Explore Prime Deals",
        badgeTop: "PRIME",
        badgeMain: "BIG",
        badgeSub: "DEALS",
      },
      {
        id: "pd-2",
        headlineLead: "Fast Drops.",
        headlineAccent: "Limited Offers.",
        subtitle: "Grab top-rated essentials with fast U.S. shipping.",
        ctaLabel: "Shop Top Finds",
        badgeTop: "HOT",
        badgeMain: "PICKS",
      },
      {
        id: "pd-3",
        headlineLead: "Direct Links.",
        headlineAccent: "Verified Stores.",
        subtitle: "Fast U.S. shipping & secure checkout straight from official shops.",
        ctaLabel: "Browse All Stores",
        badgeTop: "FAST",
        badgeMain: "SHIP",
      },
    ],
  },

  "super-bowl": {
    headerText: "text-[#123322] dark:text-[#F8FAFC]",
    headerAccent: "text-[#CA8A04] dark:text-[#FACC15]",
    headerAvatarBorder:
      "border-[#FACC15]/80 shadow-[0_2px_12px_rgba(250,204,21,0.38)]",
    bagStroke: "#FACC15",
    bagFill: "#0E241A",
    bagCheck: "#4ADE80",
    heroCard:
      "border-[#EAB308]/65 bg-gradient-to-r from-[#0B1712] via-[#122D21] to-[#1A2636] shadow-[0_14px_34px_-8px_rgba(16,185,129,0.32)]",
    heroTopSheen: "via-[#FACC15]/50",
    heroSpotlight: "bg-[#22C55E]/24",
    heroHeadlineAccent: "text-[#FACC15]",
    heroCta:
      "bg-gradient-to-r from-[#CA8A04] via-[#EAB308] to-[#FACC15] border-[#FEF08A]/70 text-[#09140E] shadow-[0_6px_20px_-2px_rgba(234,179,8,0.5)]",
    heroCtaIcon: "text-[#09140E] fill-[#09140E]",
    heroBadge:
      "bg-gradient-to-br from-[#14532D] to-[#16A34A] border-[#FACC15]/80 shadow-[0_6px_18px_rgba(22,163,74,0.42)]",
    heroBadgeTopText: "text-[#FEF08A]",
    heroBadgeMainText: "text-white",
    dotActive: "bg-[#FACC15] shadow-[0_0_6px_rgba(250,204,21,0.8)]",
    dotInactive: "bg-white/30 hover:bg-white/50",
    trustStrip:
      "bg-white/92 dark:bg-[#0E1E17]/88 border-[#C9DED0] dark:border-[#4ADE80]/24",
    trustDivider: "divide-[#15803D]/14 dark:divide-[#4ADE80]/18",
    trustIcon: "text-[#15803D] dark:text-[#FACC15]",
    trustText: "text-[#0F261A] dark:text-[#F8FAFC]",
    tabActive:
      "bg-gradient-to-r from-[#14532D] via-[#15803D] to-[#16A34A] dark:from-[#CA8A04] dark:via-[#EAB308] dark:to-[#FACC15] border-[#86EFAC]/55 dark:border-[#FEF08A]/65 text-white dark:text-[#09140E] shadow-[0_4px_14px_-2px_rgba(22,163,74,0.45)]",
    tabInactive:
      "bg-white/92 dark:bg-[#0D1C16]/92 border-[#C4DACB] dark:border-[#FACC15]/28 text-[#123322] dark:text-[#F1F5F9] hover:border-[#FACC15]/60",
    headingIcon: "text-[#CA8A04] dark:text-[#FACC15] fill-[#EAB308]",
    headingText: "text-[#0F261A] dark:text-[#F8FAFC]",
    swooshStops: ["#16A34A", "#FACC15", "#22C55E"],
    cardCta:
      "bg-gradient-to-r from-[#14532D] to-[#16A34A] dark:from-[#CA8A04] dark:via-[#EAB308] dark:to-[#FACC15] border-[#86EFAC]/45 dark:border-[#FEF08A]/55 text-white dark:text-[#09140E] shadow-[0_4px_12px_-2px_rgba(22,163,74,0.42)]",
    focusRing: "focus-visible:ring-[#FACC15]",
    useStoreCountLead: true,
    slides: [
      {
        id: "sb-1",
        headlineLead: "Game Day.",
        headlineAccent: "Championship Deals.",
        subtitle: "Score winning savings on hosting gear, snacks & fan favorites.",
        ctaLabel: "Explore Game Day Deals",
        badgeTop: "GAME",
        badgeMain: "DAY",
        badgeSub: "DEALS",
      },
      {
        id: "sb-2",
        headlineLead: "MVP Picks.",
        headlineAccent: "Big Savings.",
        subtitle: "Touchdown offers across our curated lineup of stores.",
        ctaLabel: "Shop MVP Finds",
        badgeTop: "MVP",
        badgeMain: "PICKS",
      },
      {
        id: "sb-3",
        headlineLead: "Direct Links.",
        headlineAccent: "Verified Stores.",
        subtitle: "Fast U.S. shipping & secure checkout straight from official shops.",
        ctaLabel: "Browse All Stores",
        badgeTop: "TOP",
        badgeMain: "WIN",
      },
    ],
  },
};
