export const THEME_TEMPLATE_IDS = [
  "default",
  "halloween",
  "thanksgiving",
  "july4",
  "black-friday",
  "christmas",
  "valentine",
  "flash-sale",
  "new-year",
  "easter",
  "mother-day",
  "father-day",
  "back-to-school",
  "labor-day",
  "cyber-monday",
  "prime-day",
  "super-bowl",
] as const;

export type ThemeTemplateId = (typeof THEME_TEMPLATE_IDS)[number];

export type ThemeColorModeSupport = "both" | "light" | "dark";

/**
 * Configure allowed color mode(s) per theme template:
 * - `"both"`  : supports both Light & Dark mode and shows the Light/Dark toggle button
 * - `"light"` : locked to Light mode only (hides the Light/Dark toggle button)
 * - `"dark"`  : locked to Dark mode only (hides the Light/Dark toggle button)
 */
export const THEME_COLOR_MODE_CONFIG: Record<
  ThemeTemplateId,
  ThemeColorModeSupport
> = {
  default: "both",
  halloween: "both",
  thanksgiving: "both",
  july4: "both",
  "black-friday": "both",
  christmas: "both",
  valentine: "both",
  "flash-sale": "dark",
  "new-year": "both",
  easter: "both",
  "mother-day": "both",
  "father-day": "both",
  "back-to-school": "both",
  "labor-day": "both",
  "cyber-monday": "both",
  "prime-day": "both",
  "super-bowl": "both",
};

export interface OrdinalBadgeStyle {
  box: string;
  text: string;
}

export type ThemePreferredMode = "system" | "light" | "dark";

export interface ThemeTemplateConfig {
  id: ThemeTemplateId;
  label: string;
  season: string;
  /**
   * Default color mode when this template loads without a manual per-theme toggle override:
   * - `"system"`: follow user's global saved mode or OS `prefers-color-scheme` (used by `default`)
   * - `"dark"`: open in dark mode by default (user can still toggle to light)
   * - `"light"`: open in light mode by default (user can still toggle to dark)
   */
  preferredMode: ThemePreferredMode;
  /** Light/dark browser chrome theme-color values */
  themeColorLight: string;
  themeColorDark: string;
  /** Whether to show the default botanical wallpaper image layer */
  showWallpaper: boolean;
  /** Page-level fixed background layers */
  backdrop: {
    base: string;
    gradient: string;
    scrim: string;
    /** Optional top decorative band (e.g., patriotic navy top bar for 4th of July) */
    topBand?: string;
  };
  /** Floating top header pills */
  header: {
    domainPill: string;
    domainText: string;
    actionBtn: string;
    sharedCheckIcon: string;
  };
  /** Hero profile banner card */
  hero: {
    card: string;
    avatarRing: string;
    avatarFallbackText: string;
    title: string;
    tagline: string;
    eyebrowLabel?: string;
    eyebrowClass?: string;
  };
  /** Adaptive Shopping Guide card */
  guide: {
    card: string;
    icon: string;
    heading: string;
    subtitle: string;
    badgeVisitFirst: string;
    badgeCopyFirst: string;
    /** Optional promotional override for the "Direct Access" pill in visit_first mode */
    visitFirstBadgeLabel?: string;
    desktopIconWrap: string;
    actionText: string;
  };
  /** "Explore Our Stores" section heading */
  sectionHeading: {
    text: string;
    arrow: string;
  };
  /** Store link cards */
  storeCard: {
    /** One or more surface/border styles cycled across card index */
    surfaces: readonly string[];
    title: string;
    domain: string;
    subtitle: string;
    focusRing: string;
    /** Primary mobile / copy-first CTA ("Copy Deal Link") */
    copyBtnDefault: string;
    /** Secondary desktop / visit-first button ("Copy Deal Link" next to "Visit store") */
    copyBtnVisitFirst: string;
    copyBtnCopied: string;
    copyIconCopied: string;
    /** One or more "Visit store" CTA button styles cycled across card index */
    visitBtns: readonly string[];
    /** Theme-coordinated ordinal number badge styles */
    ordinalBadges: readonly OrdinalBadgeStyle[];
  };
  /** Toast pill */
  toast: {
    pill: string;
  };
  /** QR modal */
  qrModal: {
    backdrop: string;
    sheet: string;
    grabHandle: string;
    title: string;
    subtitle: string;
    closeBtn: string;
    qrFrame: string;
    domain: string;
    secondaryBtn: string;
    primaryBtn: string;
    qrDarkColor: string;
  };
}

const DEFAULT_ORDINAL_BADGES: readonly OrdinalBadgeStyle[] = [
  {
    box: "bg-[#10B981]/[0.10] dark:bg-[#10B981]/[0.18] border-[#10B981]/35 dark:border-[#34D399]/40 group-hover:border-[#059669]/65 dark:group-hover:border-[#34D399]/70",
    text: "text-[#047857] dark:text-[#6EE7B7]",
  },
  {
    box: "bg-[#0EA5E9]/[0.10] dark:bg-[#0EA5E9]/[0.18] border-[#0EA5E9]/35 dark:border-[#38BDF8]/40 group-hover:border-[#0284C7]/65 dark:group-hover:border-[#38BDF8]/70",
    text: "text-[#0369A1] dark:text-[#7DD3FC]",
  },
  {
    box: "bg-[#F43F5E]/[0.10] dark:bg-[#F43F5E]/[0.18] border-[#F43F5E]/35 dark:border-[#FB7185]/40 group-hover:border-[#E11D48]/65 dark:group-hover:border-[#FB7185]/70",
    text: "text-[#BE123C] dark:text-[#FDA4AF]",
  },
  {
    box: "bg-[#F59E0B]/[0.11] dark:bg-[#F59E0B]/[0.18] border-[#F59E0B]/40 dark:border-[#FBBF24]/40 group-hover:border-[#D97706]/70 dark:group-hover:border-[#FBBF24]/70",
    text: "text-[#B45309] dark:text-[#FCD34D]",
  },
  {
    box: "bg-[#8B5CF6]/[0.10] dark:bg-[#8B5CF6]/[0.18] border-[#8B5CF6]/35 dark:border-[#A78BFA]/40 group-hover:border-[#7C3AED]/65 dark:group-hover:border-[#A78BFA]/70",
    text: "text-[#6D28D9] dark:text-[#C4B5FD]",
  },
  {
    box: "bg-[#EC4899]/[0.10] dark:bg-[#EC4899]/[0.18] border-[#EC4899]/35 dark:border-[#F472B6]/40 group-hover:border-[#DB2777]/65 dark:group-hover:border-[#F472B6]/70",
    text: "text-[#BE185D] dark:text-[#F9A8D4]",
  },
  {
    box: "bg-[#06B6D4]/[0.10] dark:bg-[#06B6D4]/[0.18] border-[#06B6D4]/35 dark:border-[#22D3EE]/40 group-hover:border-[#0891B2]/65 dark:group-hover:border-[#22D3EE]/70",
    text: "text-[#0E7490] dark:text-[#67E8F9]",
  },
  {
    box: "bg-[#EA580C]/[0.10] dark:bg-[#F97316]/[0.18] border-[#EA580C]/35 dark:border-[#FB923C]/40 group-hover:border-[#C2410C]/65 dark:group-hover:border-[#FB923C]/70",
    text: "text-[#C2410C] dark:text-[#FDBA74]",
  },
  {
    box: "bg-[#4F46E5]/[0.10] dark:bg-[#6366F1]/[0.18] border-[#6366F1]/35 dark:border-[#818CF8]/40 group-hover:border-[#4338CA]/65 dark:group-hover:border-[#818CF8]/70",
    text: "text-[#4338CA] dark:text-[#A5B4FC]",
  },
  {
    box: "bg-[#14B8A6]/[0.10] dark:bg-[#14B8A6]/[0.18] border-[#14B8A6]/35 dark:border-[#2DD4BF]/40 group-hover:border-[#0D9488]/65 dark:group-hover:border-[#2DD4BF]/70",
    text: "text-[#0F766E] dark:text-[#5EEAD4]",
  },
  {
    box: "bg-[#D946EF]/[0.10] dark:bg-[#D946EF]/[0.18] border-[#D946EF]/35 dark:border-[#E879F9]/40 group-hover:border-[#C026D3]/65 dark:group-hover:border-[#E879F9]/70",
    text: "text-[#A21CAF] dark:text-[#F0ABFC]",
  },
  {
    box: "bg-[#65A30D]/[0.10] dark:bg-[#84CC16]/[0.18] border-[#65A30D]/35 dark:border-[#A3E635]/40 group-hover:border-[#4D7C0F]/65 dark:group-hover:border-[#A3E635]/70",
    text: "text-[#4D7C0F] dark:text-[#BEF264]",
  },
] as const;

const HALLOWEEN_ORDINAL_BADGES: readonly OrdinalBadgeStyle[] = [
  {
    box: "bg-[#F97316]/14 dark:bg-[#F97316]/20 border-[#EA580C]/38 dark:border-[#FB923C]/48 group-hover:border-[#EA580C]/75",
    text: "text-[#C2410C] dark:text-[#FDBA74]",
  },
  {
    box: "bg-[#7C3AED]/14 dark:bg-[#8B5CF6]/22 border-[#7C3AED]/38 dark:border-[#A78BFA]/48 group-hover:border-[#6D28D9]/75",
    text: "text-[#5B21B6] dark:text-[#DDD6FE]",
  },
  {
    box: "bg-[#D97706]/14 dark:bg-[#F59E0B]/20 border-[#D97706]/38 dark:border-[#FBBF24]/45 group-hover:border-[#B45309]/75",
    text: "text-[#B45309] dark:text-[#FDE68A]",
  },
  {
    box: "bg-[#9333EA]/14 dark:bg-[#A855F7]/22 border-[#9333EA]/38 dark:border-[#C084FC]/45 group-hover:border-[#7E22CE]/75",
    text: "text-[#6B21A8] dark:text-[#E9D5FF]",
  },
] as const;

const THANKSGIVING_ORDINAL_BADGES: readonly OrdinalBadgeStyle[] = [
  {
    box: "bg-[#C2410C]/11 dark:bg-[#FB923C]/18 border-[#C2410C]/32 dark:border-[#FB923C]/40 group-hover:border-[#9A3412]/65",
    text: "text-[#9A3412] dark:text-[#FED7AA]",
  },
  {
    box: "bg-[#B45309]/11 dark:bg-[#F59E0B]/18 border-[#B45309]/34 dark:border-[#FBBF24]/40 group-hover:border-[#92400E]/65",
    text: "text-[#92400E] dark:text-[#FDE68A]",
  },
  {
    box: "bg-[#4D7C0F]/11 dark:bg-[#84CC16]/18 border-[#4D7C0F]/32 dark:border-[#A3E635]/40 group-hover:border-[#3F6212]/65",
    text: "text-[#3F6212] dark:text-[#D9F99D]",
  },
  {
    box: "bg-[#9F1239]/10 dark:bg-[#F43F5E]/18 border-[#9F1239]/30 dark:border-[#FDA4AF]/38 group-hover:border-[#881337]/65",
    text: "text-[#881337] dark:text-[#FECDD3]",
  },
] as const;

const JULY4_ORDINAL_BADGES: readonly OrdinalBadgeStyle[] = [
  {
    box: "bg-[#1D4ED8]/10 dark:bg-[#3B82F6]/20 border-[#1D4ED8]/32 dark:border-[#60A5FA]/42 group-hover:border-[#1E40AF]/65",
    text: "text-[#1E3A8A] dark:text-[#93C5FD]",
  },
  {
    box: "bg-[#DC2626]/10 dark:bg-[#EF4444]/20 border-[#DC2626]/32 dark:border-[#F87171]/42 group-hover:border-[#B91C1C]/65",
    text: "text-[#B91C1C] dark:text-[#FCA5A5]",
  },
  {
    box: "bg-[#0284C7]/10 dark:bg-[#38BDF8]/20 border-[#0284C7]/32 dark:border-[#38BDF8]/42 group-hover:border-[#0369A1]/65",
    text: "text-[#0369A1] dark:text-[#7DD3FC]",
  },
  {
    box: "bg-[#1E40AF]/10 dark:bg-[#6366F1]/20 border-[#1E40AF]/32 dark:border-[#818CF8]/42 group-hover:border-[#1E3A8A]/65",
    text: "text-[#1E3A8A] dark:text-[#A5B4FC]",
  },
] as const;

const BLACK_FRIDAY_ORDINAL_BADGES: readonly OrdinalBadgeStyle[] = [
  {
    box: "bg-[#D97706]/10 dark:bg-[#F59E0B]/14 border-[#D97706]/38 dark:border-[#E5B84B]/50 group-hover:border-[#B45309]/75 dark:group-hover:border-[#FCD34D]/85 dark:shadow-[0_0_10px_rgba(229,184,75,0.16)]",
    text: "text-[#92400E] dark:text-[#F8D477]",
  },
  {
    box: "bg-[#EC4899]/10 dark:bg-[#EC4899]/14 border-[#DB2777]/35 dark:border-[#EC4899]/50 group-hover:border-[#BE185D]/75 dark:group-hover:border-[#F472B6]/85 dark:shadow-[0_0_10px_rgba(236,72,153,0.18)]",
    text: "text-[#BE185D] dark:text-[#F9A8D4]",
  },
  {
    box: "bg-[#06B6D4]/10 dark:bg-[#06B6D4]/14 border-[#0891B2]/35 dark:border-[#22D3EE]/50 group-hover:border-[#0E7490]/75 dark:group-hover:border-[#67E8F9]/85 dark:shadow-[0_0_10px_rgba(34,211,238,0.18)]",
    text: "text-[#0E7490] dark:text-[#67E8F9]",
  },
  {
    box: "bg-[#CA8A04]/10 dark:bg-[#F59E0B]/14 border-[#CA8A04]/38 dark:border-[#FBBF24]/50 group-hover:border-[#A16207]/75 dark:group-hover:border-[#FDE68A]/85 dark:shadow-[0_0_10px_rgba(251,191,36,0.16)]",
    text: "text-[#92400E] dark:text-[#FCD34D]",
  },
] as const;

const CHRISTMAS_ORDINAL_BADGES: readonly OrdinalBadgeStyle[] = [
  {
    box: "bg-[#B91C1C]/11 dark:bg-[#EF4444]/18 border-[#B91C1C]/34 dark:border-[#F87171]/44 group-hover:border-[#991B1B]/70",
    text: "text-[#991B1B] dark:text-[#FCA5A5]",
  },
  {
    box: "bg-[#15803D]/11 dark:bg-[#22C55E]/18 border-[#15803D]/34 dark:border-[#4ADE80]/44 group-hover:border-[#166534]/70",
    text: "text-[#166534] dark:text-[#86EFAC]",
  },
  {
    box: "bg-[#CA8A04]/12 dark:bg-[#EAB308]/18 border-[#CA8A04]/36 dark:border-[#FACC15]/44 group-hover:border-[#A16207]/70",
    text: "text-[#A16207] dark:text-[#FDE047]",
  },
] as const;

const VALENTINE_ORDINAL_BADGES: readonly OrdinalBadgeStyle[] = [
  {
    box: "bg-[#E11D48]/10 dark:bg-[#F43F5E]/20 border-[#E11D48]/32 dark:border-[#FB7185]/42 group-hover:border-[#BE123C]/65",
    text: "text-[#BE123C] dark:text-[#FDA4AF]",
  },
  {
    box: "bg-[#DB2777]/10 dark:bg-[#EC4899]/20 border-[#DB2777]/32 dark:border-[#F472B6]/42 group-hover:border-[#BE185D]/65",
    text: "text-[#9D174D] dark:text-[#F9A8D4]",
  },
  {
    box: "bg-[#D97706]/10 dark:bg-[#FBBF24]/18 border-[#D97706]/30 dark:border-[#FDE68A]/38 group-hover:border-[#B45309]/65",
    text: "text-[#92400E] dark:text-[#FDE68A]",
  },
] as const;

const FLASH_SALE_ORDINAL_BADGES: readonly OrdinalBadgeStyle[] = [
  {
    box: "bg-[#EF4444]/12 dark:bg-[#EF4444]/16 border-[#DC2626]/38 dark:border-[#F87171]/50 group-hover:border-[#B91C1C]/70 dark:group-hover:border-[#FCA5A5]/85",
    text: "text-[#B91C1C] dark:text-[#FCA5A5]",
  },
  {
    box: "bg-[#F59E0B]/12 dark:bg-[#F59E0B]/16 border-[#D97706]/38 dark:border-[#FBBF24]/50 group-hover:border-[#B45309]/70 dark:group-hover:border-[#FDE68A]/85",
    text: "text-[#B45309] dark:text-[#FCD34D]",
  },
  {
    box: "bg-[#F97316]/12 dark:bg-[#F97316]/16 border-[#EA580C]/38 dark:border-[#FB923C]/50 group-hover:border-[#C2410C]/70 dark:group-hover:border-[#FDBA74]/85",
    text: "text-[#C2410C] dark:text-[#FDBA74]",
  },
] as const;

const NEW_YEAR_ORDINAL_BADGES: readonly OrdinalBadgeStyle[] = [
  {
    box: "bg-[#C8962E]/12 dark:bg-[#E5B84B]/16 border-[#C8962E]/40 dark:border-[#F5D076]/50 group-hover:border-[#9A6B16]/75 dark:group-hover:border-[#FDE68A]/85",
    text: "text-[#8C5F10] dark:text-[#F8DA82]",
  },
  {
    box: "bg-[#1D4ED8]/10 dark:bg-[#60A5FA]/16 border-[#1D4ED8]/32 dark:border-[#93C5FD]/45 group-hover:border-[#1E40AF]/65 dark:group-hover:border-[#BFDBFE]/80",
    text: "text-[#1E3A8A] dark:text-[#BFDBFE]",
  },
  {
    box: "bg-[#64748B]/12 dark:bg-[#CBD5E1]/14 border-[#64748B]/35 dark:border-[#E2E8F0]/40 group-hover:border-[#475569]/70 dark:group-hover:border-white/70",
    text: "text-[#334155] dark:text-[#F1F5F9]",
  },
] as const;

const EASTER_ORDINAL_BADGES: readonly OrdinalBadgeStyle[] = [
  {
    box: "bg-[#8B5CF6]/12 dark:bg-[#A78BFA]/20 border-[#8B5CF6]/35 dark:border-[#C4B5FD]/45 group-hover:border-[#7C3AED]/70",
    text: "text-[#6D28D9] dark:text-[#DDD6FE]",
  },
  {
    box: "bg-[#10B981]/12 dark:bg-[#34D399]/18 border-[#10B981]/35 dark:border-[#6EE7B7]/42 group-hover:border-[#059669]/70",
    text: "text-[#047857] dark:text-[#A7F3D0]",
  },
  {
    box: "bg-[#EC4899]/11 dark:bg-[#F472B6]/18 border-[#EC4899]/32 dark:border-[#F9A8D4]/42 group-hover:border-[#DB2777]/70",
    text: "text-[#BE185D] dark:text-[#FBCFE8]",
  },
  {
    box: "bg-[#EAB308]/14 dark:bg-[#FACC15]/18 border-[#CA8A04]/36 dark:border-[#FDE047]/42 group-hover:border-[#A16207]/70",
    text: "text-[#A16207] dark:text-[#FEF08A]",
  },
] as const;

const MOTHER_DAY_ORDINAL_BADGES: readonly OrdinalBadgeStyle[] = [
  {
    box: "bg-[#BE3E63]/11 dark:bg-[#E8648B]/18 border-[#BE3E63]/34 dark:border-[#F48FB1]/42 group-hover:border-[#9D2C4D]/68",
    text: "text-[#9D2C4D] dark:text-[#FBCFE8]",
  },
  {
    box: "bg-[#C2855A]/12 dark:bg-[#E0A97E]/18 border-[#C2855A]/36 dark:border-[#ECC19C]/42 group-hover:border-[#9A633C]/68",
    text: "text-[#8C5630] dark:text-[#F5D6B8]",
  },
  {
    box: "bg-[#3F7A68]/11 dark:bg-[#5FA892]/18 border-[#3F7A68]/34 dark:border-[#86C7B3]/42 group-hover:border-[#2E5E4F]/68",
    text: "text-[#2E5E4F] dark:text-[#A7DFCD]",
  },
] as const;

const FATHER_DAY_ORDINAL_BADGES: readonly OrdinalBadgeStyle[] = [
  {
    box: "bg-[#1E3A5F]/11 dark:bg-[#60A5FA]/16 border-[#1E3A5F]/32 dark:border-[#93C5FD]/40 group-hover:border-[#152945]/68",
    text: "text-[#162C49] dark:text-[#BFDBFE]",
  },
  {
    box: "bg-[#C2691A]/12 dark:bg-[#E59238]/18 border-[#C2691A]/36 dark:border-[#F3B05C]/44 group-hover:border-[#9A5110]/70",
    text: "text-[#9A5110] dark:text-[#FBD39A]",
  },
  {
    box: "bg-[#475569]/11 dark:bg-[#94A3B8]/16 border-[#475569]/34 dark:border-[#CBD5E1]/38 group-hover:border-[#334155]/70",
    text: "text-[#334155] dark:text-[#E2E8F0]",
  },
] as const;

const BACK_TO_SCHOOL_ORDINAL_BADGES: readonly OrdinalBadgeStyle[] = [
  {
    box: "bg-[#2563EB]/11 dark:bg-[#3B82F6]/20 border-[#2563EB]/34 dark:border-[#60A5FA]/44 group-hover:border-[#1D4ED8]/70",
    text: "text-[#1D4ED8] dark:text-[#93C5FD]",
  },
  {
    box: "bg-[#D97706]/12 dark:bg-[#F59E0B]/20 border-[#D97706]/36 dark:border-[#FBBF24]/44 group-hover:border-[#B45309]/70",
    text: "text-[#B45309] dark:text-[#FDE68A]",
  },
  {
    box: "bg-[#0F766E]/11 dark:bg-[#14B8A6]/20 border-[#0F766E]/34 dark:border-[#2DD4BF]/44 group-hover:border-[#115E59]/70",
    text: "text-[#0F766E] dark:text-[#5EEAD4]",
  },
  {
    box: "bg-[#DC2626]/10 dark:bg-[#F87171]/18 border-[#DC2626]/32 dark:border-[#FCA5A5]/42 group-hover:border-[#B91C1C]/70",
    text: "text-[#B91C1C] dark:text-[#FECACA]",
  },
] as const;

const LABOR_DAY_ORDINAL_BADGES: readonly OrdinalBadgeStyle[] = [
  {
    box: "bg-[#DC5338]/11 dark:bg-[#F07148]/18 border-[#DC5338]/34 dark:border-[#F59573]/44 group-hover:border-[#B83B23]/70",
    text: "text-[#B83B23] dark:text-[#FDBA9F]",
  },
  {
    box: "bg-[#0E6476]/11 dark:bg-[#22A8C2]/18 border-[#0E6476]/34 dark:border-[#56CBE0]/44 group-hover:border-[#0A4D5C]/70",
    text: "text-[#0B5566] dark:text-[#8BE0EE]",
  },
  {
    box: "bg-[#D98B1C]/12 dark:bg-[#F5B041]/18 border-[#D98B1C]/36 dark:border-[#F8C872]/44 group-hover:border-[#B37012]/70",
    text: "text-[#9C5F0E] dark:text-[#FDE0A6]",
  },
] as const;

const CYBER_MONDAY_ORDINAL_BADGES: readonly OrdinalBadgeStyle[] = [
  {
    box: "bg-[#06B6D4]/12 dark:bg-[#06B6D4]/16 border-[#0891B2]/38 dark:border-[#22D3EE]/52 group-hover:border-[#0E7490]/75 dark:group-hover:border-[#67E8F9]/85 dark:shadow-[0_0_10px_rgba(34,211,238,0.2)]",
    text: "text-[#0E7490] dark:text-[#67E8F9]",
  },
  {
    box: "bg-[#4F46E5]/11 dark:bg-[#6366F1]/18 border-[#4F46E5]/36 dark:border-[#818CF8]/50 group-hover:border-[#4338CA]/75 dark:group-hover:border-[#A5B4FC]/85 dark:shadow-[0_0_10px_rgba(129,140,248,0.2)]",
    text: "text-[#3730A3] dark:text-[#C7D2FE]",
  },
  {
    box: "bg-[#9333EA]/11 dark:bg-[#A855F7]/18 border-[#9333EA]/36 dark:border-[#C084FC]/50 group-hover:border-[#7E22CE]/75 dark:group-hover:border-[#DDD6FE]/85 dark:shadow-[0_0_10px_rgba(192,132,252,0.2)]",
    text: "text-[#6B21A8] dark:text-[#E9D5FF]",
  },
] as const;

const PRIME_DAY_ORDINAL_BADGES: readonly OrdinalBadgeStyle[] = [
  {
    box: "bg-[#0284C7]/11 dark:bg-[#00A8E1]/18 border-[#0284C7]/35 dark:border-[#38BDF8]/48 group-hover:border-[#0369A1]/70 dark:group-hover:border-[#7DD3FC]/80",
    text: "text-[#0369A1] dark:text-[#7DD3FC]",
  },
  {
    box: "bg-[#D97706]/12 dark:bg-[#FF9900]/18 border-[#D97706]/38 dark:border-[#FBBF24]/48 group-hover:border-[#B45309]/70 dark:group-hover:border-[#FDE68A]/80",
    text: "text-[#B45309] dark:text-[#FDE68A]",
  },
  {
    box: "bg-[#1D4ED8]/10 dark:bg-[#3B82F6]/18 border-[#1D4ED8]/32 dark:border-[#60A5FA]/45 group-hover:border-[#1E40AF]/70 dark:group-hover:border-[#93C5FD]/80",
    text: "text-[#1E40AF] dark:text-[#93C5FD]",
  },
] as const;

const SUPER_BOWL_ORDINAL_BADGES: readonly OrdinalBadgeStyle[] = [
  {
    box: "bg-[#15803D]/12 dark:bg-[#22C55E]/18 border-[#15803D]/36 dark:border-[#4ADE80]/46 group-hover:border-[#166534]/70 dark:group-hover:border-[#86EFAC]/80",
    text: "text-[#14532D] dark:text-[#86EFAC]",
  },
  {
    box: "bg-[#CA8A04]/12 dark:bg-[#EAB308]/18 border-[#CA8A04]/38 dark:border-[#FACC15]/48 group-hover:border-[#A16207]/70 dark:group-hover:border-[#FEF08A]/80",
    text: "text-[#854D0E] dark:text-[#FDE047]",
  },
  {
    box: "bg-[#334155]/11 dark:bg-[#94A3B8]/16 border-[#475569]/34 dark:border-[#CBD5E1]/40 group-hover:border-[#1E293B]/70 dark:group-hover:border-white/70",
    text: "text-[#1E293B] dark:text-[#E2E8F0]",
  },
] as const;

export const THEME_TEMPLATES: Record<ThemeTemplateId, ThemeTemplateConfig> = {
  default: {
    id: "default",
    label: "Default Mint Glass",
    season: "Evergreen",
    preferredMode: "system",
    themeColorLight: "#F6FBF5",
    themeColorDark: "#070D0B",
    showWallpaper: true,
    backdrop: {
      base: "bg-[#E5F4EC] dark:bg-[#070D0B]",
      gradient:
        "bg-[radial-gradient(ellipse_at_top_left,_#9FFDD3_0%,_#E5F4EC_45%,_#F6FBF5_100%)] dark:bg-[radial-gradient(ellipse_at_top_left,_#0A3B2C_0%,_#091411_48%,_#050A08_100%)]",
      scrim: "bg-light-surface/30 dark:bg-[#070D0B]/58",
    },
    header: {
      domainPill:
        "bg-light-surface-container-lowest/65 dark:bg-[#111B17]/68 border-light-surface-container-lowest/80 dark:border-white/[0.11] hover:bg-light-surface-container-lowest/90 dark:hover:bg-[#182621]/88 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary",
      domainText: "text-light-on-surface-variant/85 dark:text-[#B4C7BE]",
      actionBtn:
        "bg-light-surface-container-lowest/65 dark:bg-[#111B17]/68 border-light-surface-container-lowest/80 dark:border-white/[0.11] text-light-on-surface-variant/75 dark:text-[#A4B9AE] hover:text-light-on-surface dark:hover:text-[#F2F8F5] hover:bg-light-surface-container-lowest/90 dark:hover:bg-[#182621]/88 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary",
      sharedCheckIcon: "text-accent",
    },
    hero: {
      card: "bg-light-surface-container-lowest/78 dark:bg-[#111B17]/74 border-light-surface-container-lowest/90 dark:border-white/[0.12]",
      avatarRing:
        "bg-white/95 dark:bg-white/92 border-white dark:border-white/95 shadow-[0_4px_14px_-4px_rgba(4,120,87,0.22)]",
      avatarFallbackText: "text-light-primary dark:text-dark-primary",
      title:
        "text-shadow-shop bg-gradient-to-r from-light-primary via-light-primary-container to-accent dark:from-[#ECFFF7] dark:via-[#86E6BF] dark:to-[#34D399] bg-clip-text text-transparent",
      tagline: "text-light-on-surface-variant dark:text-[#A8BEB3]",
    },
    guide: {
      card: "bg-light-surface-container-lowest/82 dark:bg-[#111B17]/76 border-light-surface-container-lowest/92 dark:border-white/[0.12]",
      icon: "text-[#007B55] dark:text-[#34D399]",
      heading: "text-light-on-surface dark:text-[#F2F8F5]",
      subtitle: "text-light-on-surface-variant dark:text-[#A4B9AE]",
      badgeVisitFirst:
        "bg-[#047857]/12 dark:bg-[#10B981]/20 border-[#047857]/30 dark:border-[#34D399]/38 text-[#047857] dark:text-[#6EE7B7]",
      badgeCopyFirst:
        "bg-amber-500/12 dark:bg-amber-500/18 border-amber-500/30 text-amber-800 dark:text-amber-300",
      desktopIconWrap:
        "bg-[#10B981]/14 dark:bg-[#10B981]/20 text-[#047857] dark:text-[#6EE7B7]",
      actionText: "text-light-on-surface dark:text-[#E5F2EC]",
    },
    sectionHeading: {
      text: "text-light-primary dark:text-[#86E6BF]",
      arrow: "text-accent",
    },
    storeCard: {
      surfaces: [
        "bg-light-surface-container-lowest/80 dark:bg-[#111B17]/72 border-light-surface-container-lowest/90 dark:border-white/[0.11] hover:bg-light-surface-container-lowest/95 dark:hover:bg-[#172620]/88 hover:border-[#10B981]/40 dark:hover:border-[#34D399]/35",
      ],
      title: "text-light-on-surface dark:text-[#F2F8F5]",
      domain: "text-light-primary/85 dark:text-[#7BD8B1]/92",
      subtitle: "text-light-on-surface-variant dark:text-[#9EB5AA]",
      focusRing:
        "focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary",
      copyBtnDefault:
        "bg-gradient-to-r from-[#005D42] via-[#047857] to-[#059669] dark:from-[#10B981] dark:via-[#20C997] dark:to-[#34D399] border-[#047857]/60 dark:border-[#6EE7B7]/60 text-white dark:text-[#03261B] font-semibold dark:font-bold shadow-[0_6px_16px_-4px_rgba(4,120,87,0.52)] dark:shadow-[0_6px_20px_-4px_rgba(16,185,129,0.52)] hover:from-[#004A34] hover:via-[#065F46] hover:to-[#047857] dark:hover:from-[#34D399] dark:hover:via-[#3EE0A8] dark:hover:to-[#6EE7B7] hover:shadow-[0_8px_20px_-4px_rgba(4,120,87,0.62)]",
      copyBtnVisitFirst:
        "bg-[#059669]/[0.09] dark:bg-[#34D399]/[0.12] border-[#059669]/32 dark:border-[#34D399]/32 text-[#047857] dark:text-[#A7F3D0] font-semibold hover:bg-[#059669]/[0.16] dark:hover:bg-[#34D399]/[0.20]",
      copyBtnCopied:
        "bg-[#047857] dark:bg-[#34D399] border-[#047857] dark:border-[#6EE7B7] text-white dark:text-[#03261B] font-semibold shadow-[0_4px_12px_-3px_rgba(4,120,87,0.45)]",
      copyIconCopied: "text-[#A7F3D0] dark:text-[#03261B]",
      visitBtns: [
        "bg-gradient-to-r from-[#005D42] to-[#047857] dark:from-[#10B981] dark:to-[#34D399] border-[#047857]/70 dark:border-[#6EE7B7]/55 text-white dark:text-[#03261B] group-hover:from-[#004A34] group-hover:to-[#065F46] dark:group-hover:from-[#34D399] dark:group-hover:to-[#6EE7B7] shadow-[0_4px_12px_-3px_rgba(4,120,87,0.42)]",
      ],
      ordinalBadges: DEFAULT_ORDINAL_BADGES,
    },
    toast: {
      pill: "bg-light-on-surface text-light-surface dark:bg-[#172620] dark:text-[#F2F8F5] dark:border dark:border-white/15",
    },
    qrModal: {
      backdrop: "bg-light-on-surface/50 dark:bg-black/65",
      sheet:
        "bg-light-surface-container-lowest/95 dark:bg-[#0F1916]/94 border-light-surface-container-lowest dark:border-white/[0.12] text-light-on-surface dark:text-[#F2F8F5]",
      grabHandle: "bg-light-outline-variant/80 dark:bg-dark-outline-variant",
      title: "text-light-on-surface dark:text-dark-on-surface",
      subtitle:
        "text-light-on-surface-variant dark:text-dark-on-surface-variant",
      closeBtn:
        "bg-light-surface-container dark:bg-dark-surface-container-high text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary",
      qrFrame: "bg-light-surface-container-lowest border-light-outline-variant",
      domain: "text-light-on-surface-variant dark:text-dark-on-surface-variant",
      secondaryBtn:
        "bg-light-surface-container dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-highest",
      primaryBtn:
        "bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary",
      qrDarkColor: "#181D1A",
    },
  },

  halloween: {
    id: "halloween",
    label: "Halloween",
    season: "October E-commerce",
    preferredMode: "dark",
    themeColorLight: "#F5F0FA",
    themeColorDark: "#120820",
    showWallpaper: false,
    backdrop: {
      base: "bg-[#F5F0FA] dark:bg-[#120820]",
      gradient:
        "bg-[radial-gradient(ellipse_at_top,_#FFF5EC_0%,_#F5F0FA_52%,_#ECE4F6_100%)] dark:bg-[radial-gradient(ellipse_at_top,_#341857_0%,_#1A0D2E_48%,_#0D0619_100%)]",
      scrim: "bg-white/10 dark:bg-[#0B0414]/32",
    },
    header: {
      domainPill:
        "bg-white/82 dark:bg-[#2B1746]/80 border-[#DECFF2] dark:border-[#A78BFA]/30 hover:bg-white dark:hover:bg-[#391F5C]/92 focus-visible:ring-[#EA580C] dark:focus-visible:ring-[#FB923C]",
      domainText: "text-[#3B1863] dark:text-[#E9DDFF]",
      actionBtn:
        "bg-white/82 dark:bg-[#2B1746]/80 border-[#DECFF2] dark:border-[#A78BFA]/30 text-[#582B87] dark:text-[#D8C6F8] hover:text-[#2D104D] dark:hover:text-white hover:bg-white dark:hover:bg-[#391F5C]/92 focus-visible:ring-[#EA580C] dark:focus-visible:ring-[#FB923C]",
      sharedCheckIcon: "text-[#EA580C] dark:text-[#FB923C]",
    },
    hero: {
      card: "bg-gradient-to-br from-[#2B1248]/97 via-[#431C68]/95 to-[#612744]/95 border-[#FB923C]/60 shadow-[0_14px_34px_-10px_rgba(249,115,22,0.34)]",
      avatarRing:
        "bg-white border-[#FDBA74]/95 shadow-[0_0_18px_rgba(251,146,60,0.4)]",
      avatarFallbackText: "text-[#581C87]",
      title: "text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)]",
      tagline: "text-[#FDE8D2]/92",
      eyebrowLabel: "SPOOKY SEASON DEALS",
      eyebrowClass:
        "bg-gradient-to-r from-[#EA580C] to-[#F97316] border-[#FDBA74]/75 text-white shadow-[0_2px_12px_rgba(234,88,12,0.45)]",
    },
    guide: {
      card: "bg-white/95 dark:bg-[#221138]/92 border-[#DFD2F2] dark:border-[#A78BFA]/28 shadow-[0_8px_24px_-8px_rgba(59,24,99,0.12)] dark:shadow-[0_10px_28px_-8px_rgba(0,0,0,0.55)]",
      icon: "text-[#EA580C] dark:text-[#FB923C]",
      heading: "text-[#261040] dark:text-[#FFF7ED]",
      subtitle: "text-[#5C4478] dark:text-[#D4C4EC]",
      badgeVisitFirst:
        "bg-gradient-to-r from-[#EA580C] to-[#F97316] border-[#FDBA74]/60 text-white shadow-[0_2px_10px_rgba(234,88,12,0.35)]",
      badgeCopyFirst:
        "bg-[#EA580C]/12 dark:bg-[#F97316]/22 border-[#EA580C]/35 dark:border-[#FB923C]/50 text-[#C2410C] dark:text-[#FDBA74]",
      visitFirstBadgeLabel: "SPOOKY DEALS",
      desktopIconWrap:
        "bg-[#F97316]/14 dark:bg-[#F97316]/22 text-[#C2410C] dark:text-[#FDBA74]",
      actionText: "text-[#261040] dark:text-[#FFF7ED]",
    },
    sectionHeading: {
      text: "text-[#5B21B6] dark:text-[#FB923C]",
      arrow: "text-[#EA580C] dark:text-[#FDBA74]",
    },
    storeCard: {
      surfaces: [
        "bg-white/96 dark:bg-[#23123A]/92 border-[#F0D3BE] dark:border-[#FB923C]/32 hover:bg-white dark:hover:bg-[#2E184B]/96 hover:border-[#F97316]/70 dark:hover:border-[#FB923C]/70",
        "bg-white/96 dark:bg-[#211036]/92 border-[#DCD0F2] dark:border-[#A78BFA]/32 hover:bg-white dark:hover:bg-[#2B1647]/96 hover:border-[#7C3AED]/65 dark:hover:border-[#C4B5FD]/65",
      ],
      title: "text-[#240F3B] dark:text-[#FAF5FF]",
      domain: "text-[#7C3AED] dark:text-[#FDBA74]",
      subtitle: "text-[#503B69] dark:text-[#D5C6EB]",
      focusRing:
        "focus-visible:ring-[#EA580C] dark:focus-visible:ring-[#FB923C]",
      copyBtnDefault:
        "bg-gradient-to-r from-[#C2410C] via-[#EA580C] to-[#F97316] dark:from-[#EA580C] dark:via-[#F97316] dark:to-[#FB923C] border-[#FDBA74]/55 text-white dark:text-[#1A0802] font-semibold dark:font-bold shadow-[0_6px_18px_-4px_rgba(234,88,12,0.52)] hover:from-[#9A3412] hover:via-[#C2410C] hover:to-[#EA580C] dark:hover:from-[#F97316] dark:hover:via-[#FB923C] dark:hover:to-[#FDBA74]",
      copyBtnVisitFirst:
        "bg-[#F6F0FD] dark:bg-white/[0.08] border-[#D8C7EF] dark:border-[#A78BFA]/28 text-[#581C87] dark:text-[#E9D5FF] font-semibold hover:bg-[#ECE1FB] dark:hover:bg-white/[0.15]",
      copyBtnCopied:
        "bg-[#5B21B6] dark:bg-[#A855F7] border-[#7C3AED] dark:border-[#C084FC] text-white font-semibold",
      copyIconCopied: "text-[#FDE68A] dark:text-white",
      visitBtns: [
        "bg-gradient-to-r from-[#EA580C] to-[#F97316] border-[#FDBA74]/50 text-white group-hover:from-[#C2410C] group-hover:to-[#EA580C] shadow-[0_4px_12px_-2px_rgba(234,88,12,0.42)]",
        "bg-gradient-to-r from-[#5B21B6] to-[#7C3AED] border-[#A78BFA]/50 text-white group-hover:from-[#4C1D95] group-hover:to-[#6D28D9] shadow-[0_4px_12px_-2px_rgba(109,40,217,0.42)]",
      ],
      ordinalBadges: HALLOWEEN_ORDINAL_BADGES,
    },
    toast: {
      pill: "bg-[#2C1647] text-[#FFF7ED] border border-[#FB923C]/50",
    },
    qrModal: {
      backdrop: "bg-[#140824]/70 dark:bg-[#0B0414]/80",
      sheet:
        "bg-white/98 dark:bg-[#211235]/96 border-[#DFD2F2] dark:border-[#A78BFA]/30 text-[#240F3B] dark:text-[#FAF5FF]",
      grabHandle: "bg-[#C8B6E2] dark:bg-[#A78BFA]/45",
      title: "text-[#240F3B] dark:text-[#FFF7ED]",
      subtitle: "text-[#5C4478] dark:text-[#D4C4EC]",
      closeBtn:
        "bg-[#F3ECFB] dark:bg-[#341E52] text-[#581C87] dark:text-[#D8C6F8] hover:text-[#240F3B] dark:hover:text-white focus-visible:ring-[#EA580C]",
      qrFrame: "bg-white border-[#DFD2F2] dark:border-[#FDBA74]/60",
      domain: "text-[#7C3AED] dark:text-[#FDBA74]",
      secondaryBtn:
        "bg-[#F3ECFB] dark:bg-[#341E52] text-[#240F3B] dark:text-[#FAF5FF] hover:bg-[#E7DBF8] dark:hover:bg-[#422668]",
      primaryBtn:
        "bg-gradient-to-r from-[#EA580C] to-[#F97316] text-white hover:opacity-92",
      qrDarkColor: "#26123B",
    },
  },

  thanksgiving: {
    id: "thanksgiving",
    label: "Thanksgiving & Fall Harvest",
    season: "November E-commerce",
    preferredMode: "light",
    themeColorLight: "#FAF3E8",
    themeColorDark: "#1C0D06",
    showWallpaper: false,
    backdrop: {
      base: "bg-[#FAF3E8] dark:bg-[#1A0C06]",
      gradient:
        "bg-[radial-gradient(ellipse_at_top,_#FFF9F0_0%,_#F9EFE0_52%,_#F2E2CC_100%)] dark:bg-[radial-gradient(ellipse_at_top,_#4A1F0D_0%,_#271007_50%,_#150803_100%)]",
      scrim: "bg-white/12 dark:bg-[#140703]/30",
    },
    header: {
      domainPill:
        "bg-white/82 dark:bg-[#36180B]/80 border-[#E6CBA8] dark:border-[#F59E0B]/30 hover:bg-white dark:hover:bg-[#492110]/90 focus-visible:ring-[#B45309] dark:focus-visible:ring-[#FBBF24]",
      domainText: "text-[#5C2A12] dark:text-[#FFF3E2]",
      actionBtn:
        "bg-white/82 dark:bg-[#36180B]/80 border-[#E6CBA8] dark:border-[#F59E0B]/30 text-[#7C3A19] dark:text-[#F5D6B3] hover:text-[#451A03] dark:hover:text-white hover:bg-white dark:hover:bg-[#492110]/90 focus-visible:ring-[#B45309] dark:focus-visible:ring-[#FBBF24]",
      sharedCheckIcon: "text-[#B45309] dark:text-[#FDE68A]",
    },
    hero: {
      card: "bg-gradient-to-br from-[#5C200D]/96 via-[#7C2D12]/95 to-[#A14019]/95 border-[#F3BD6B]/65 shadow-[0_14px_32px_-8px_rgba(92,32,13,0.34)]",
      avatarRing:
        "bg-[#FFFBF4] border-[#F6C877] shadow-[0_0_16px_rgba(246,200,119,0.38)]",
      avatarFallbackText: "text-[#7C2D12]",
      title: "text-[#FFFDF9] drop-shadow-[0_2px_6px_rgba(45,14,4,0.42)]",
      tagline: "text-[#FDE8CE]/92",
      eyebrowLabel: "AUTUMN HARVEST",
      eyebrowClass: "bg-[#FFF8EC] border-[#E8BA7A] text-[#7C2D12] shadow-sm",
    },
    guide: {
      card: "bg-white/95 dark:bg-[#2F150B]/92 border-[#E6CCA8] dark:border-[#D97706]/32 shadow-[0_8px_24px_-8px_rgba(92,32,13,0.12)] dark:shadow-[0_10px_26px_-8px_rgba(0,0,0,0.45)]",
      icon: "text-[#4D7C0F] dark:text-[#A3E635]",
      heading: "text-[#3B1A0A] dark:text-[#FFF5E8]",
      subtitle: "text-[#6D4126] dark:text-[#E7C6A5]",
      badgeVisitFirst:
        "bg-[#4E7426] border-[#659632]/60 text-white shadow-[0_2px_8px_rgba(78,116,38,0.28)]",
      badgeCopyFirst:
        "bg-[#C2410C]/12 dark:bg-[#FB923C]/22 border-[#C2410C]/35 text-[#9A3412] dark:text-[#FED7AA]",
      visitFirstBadgeLabel: "HARVEST DEALS",
      desktopIconWrap:
        "bg-[#4E7426]/14 dark:bg-[#84CC16]/20 text-[#3F6212] dark:text-[#BEF264]",
      actionText: "text-[#3B1A0A] dark:text-[#FFF2E0]",
    },
    sectionHeading: {
      text: "text-[#7C2D12] dark:text-[#FDE08D]",
      arrow: "text-[#C2410C] dark:text-[#FBBF24]",
    },
    storeCard: {
      surfaces: [
        "bg-white/96 dark:bg-[#2C140A]/92 border-[#E7CCA7] dark:border-[#D97706]/30 hover:bg-[#FFFDF9] dark:hover:bg-[#3A1B0E]/96 hover:border-[#C2410C]/60 dark:hover:border-[#F59E0B]/60 shadow-[0_6px_20px_-8px_rgba(92,32,13,0.10)]",
      ],
      title: "text-[#3B1B0C] dark:text-[#FFF6EB]",
      domain: "text-[#A0471D] dark:text-[#FBBF77]",
      subtitle: "text-[#633C24] dark:text-[#E3C4A4]",
      focusRing:
        "focus-visible:ring-[#B45309] dark:focus-visible:ring-[#FBBF24]",
      copyBtnDefault:
        "bg-gradient-to-r from-[#9A3412] via-[#C2410C] to-[#D97706] dark:from-[#D97706] dark:via-[#F59E0B] dark:to-[#FBBF24] border-[#D97706]/55 dark:border-[#FDE68A]/55 text-white dark:text-[#1C0B04] font-semibold dark:font-bold shadow-[0_6px_18px_-4px_rgba(180,83,9,0.48)] dark:shadow-[0_6px_18px_-4px_rgba(245,158,11,0.45)] hover:from-[#7C2D12] hover:via-[#9A3412] hover:to-[#B45309] dark:hover:from-[#F59E0B] dark:hover:via-[#FBBF24] dark:hover:to-[#FDE68A]",
      copyBtnVisitFirst:
        "bg-[#F9EFE1] dark:bg-white/[0.08] border-[#E3C6A2] dark:border-[#F59E0B]/28 text-[#7C2D12] dark:text-[#FDE68A] font-semibold hover:bg-[#F2E2CC] dark:hover:bg-white/[0.15]",
      copyBtnCopied:
        "bg-[#4E7426] dark:bg-[#84CC16] border-[#4E7426] dark:border-[#BEF264] text-white dark:text-[#1A2E05] font-semibold",
      copyIconCopied: "text-[#D9F99D] dark:text-[#1A2E05]",
      visitBtns: [
        "bg-gradient-to-r from-[#9A3412] to-[#C2410C] border-[#D97706]/45 text-white group-hover:from-[#7C2D12] group-hover:to-[#9A3412] shadow-[0_3px_10px_-2px_rgba(124,45,18,0.4)]",
        "bg-gradient-to-r from-[#B45309] to-[#D97706] border-[#F59E0B]/45 text-white group-hover:from-[#92400E] group-hover:to-[#B45309] shadow-[0_3px_10px_-2px_rgba(180,83,9,0.4)]",
        "bg-gradient-to-r from-[#3F6212] to-[#4E7426] border-[#84CC16]/45 text-white group-hover:from-[#365314] group-hover:to-[#3F6212] shadow-[0_3px_10px_-2px_rgba(78,116,38,0.4)]",
      ],
      ordinalBadges: THANKSGIVING_ORDINAL_BADGES,
    },
    toast: {
      pill: "bg-[#4A1E0C] text-[#FFF8EE] border border-[#F4BC68]/45",
    },
    qrModal: {
      backdrop: "bg-[#240D04]/68",
      sheet:
        "bg-[#FFFDF9]/98 dark:bg-[#2B1309]/96 border-[#E6CCA8] dark:border-[#D97706]/35 text-[#3B1B0C] dark:text-[#FFF5E8]",
      grabHandle: "bg-[#D4A472]/70 dark:bg-[#F59E0B]/40",
      title: "text-[#3B1B0C] dark:text-[#FFF5E8]",
      subtitle: "text-[#6D4126] dark:text-[#E3C4A4]",
      closeBtn:
        "bg-[#F5E7D3] dark:bg-[#492212] text-[#6D4126] dark:text-[#F0D5B8] hover:text-[#3B1B0C] dark:hover:text-white focus-visible:ring-[#B45309]",
      qrFrame: "bg-white border-[#DFC2A0]",
      domain: "text-[#9A3412] dark:text-[#FBBF77]",
      secondaryBtn:
        "bg-[#F5E7D3] dark:bg-[#492212] text-[#3B1B0C] dark:text-[#FFF5E8] hover:bg-[#ECD7BE] dark:hover:bg-[#5D2C18]",
      primaryBtn:
        "bg-gradient-to-r from-[#9A3412] to-[#C2410C] dark:from-[#D97706] dark:to-[#F59E0B] text-white dark:text-[#1C0B04] font-semibold hover:opacity-92",
      qrDarkColor: "#3B1B0C",
    },
  },

  july4: {
    id: "july4",
    label: "4th of July / Independence Day",
    season: "July US Retail Event",
    preferredMode: "light",
    themeColorLight: "#1B3F7A",
    themeColorDark: "#0B1933",
    showWallpaper: false,
    backdrop: {
      base: "bg-[#EEF4FC] dark:bg-[#09142B]",
      gradient:
        "bg-[radial-gradient(ellipse_at_top,_#FFFFFF_0%,_#EEF4FC_55%,_#E3ECF8_100%)] dark:bg-[radial-gradient(ellipse_at_top,_#173369_0%,_#0D1E42_50%,_#071024_100%)]",
      scrim: "bg-transparent dark:bg-[#071024]/25",
      topBand:
        "bg-gradient-to-r from-[#143061] via-[#1E478A] to-[#143061] border-b-2 border-[#C82333]/90",
    },
    header: {
      domainPill:
        "bg-white/16 border-white/30 hover:bg-white/24 focus-visible:ring-white",
      domainText: "text-white",
      actionBtn:
        "bg-white/16 border-white/30 text-white/90 hover:text-white hover:bg-white/26 focus-visible:ring-white",
      sharedCheckIcon: "text-[#FCA5A5]",
    },
    hero: {
      card: "bg-gradient-to-br from-[#132F61] via-[#1B4284] to-[#23509B] border-white/32 shadow-[0_14px_30px_-8px_rgba(22,54,108,0.42)]",
      avatarRing:
        "bg-white border-white shadow-[0_0_0_2px_rgba(200,35,51,0.58)]",
      avatarFallbackText: "text-[#16366C]",
      title: "text-white drop-shadow-[0_2px_6px_rgba(10,25,58,0.4)]",
      tagline: "text-[#DCE9FF]/92",
      eyebrowLabel: "4TH OF JULY SALE",
      eyebrowClass:
        "bg-[#C82333] border-white/55 text-white shadow-[0_2px_10px_rgba(200,35,51,0.4)]",
    },
    guide: {
      card: "bg-white/96 dark:bg-[#112246]/92 border-[#C7D8EE] dark:border-[#3B82F6]/30 shadow-[0_8px_24px_-8px_rgba(22,54,108,0.14)]",
      icon: "text-[#1D4ED8] dark:text-[#60A5FA]",
      heading: "text-[#12284B] dark:text-[#F1F6FF]",
      subtitle: "text-[#475D7E] dark:text-[#B8CBE8]",
      badgeVisitFirst:
        "bg-gradient-to-r from-[#B91C1C] to-[#DC2626] border-[#FCA5A5]/45 text-white shadow-[0_2px_8px_rgba(200,35,51,0.32)]",
      badgeCopyFirst:
        "bg-[#C82333]/12 dark:bg-[#EF4444]/22 border-[#C82333]/35 text-[#B91C1C] dark:text-[#FCA5A5]",
      visitFirstBadgeLabel: "SUMMER DEALS",
      desktopIconWrap:
        "bg-[#1D4ED8]/12 dark:bg-[#3B82F6]/20 text-[#1E40AF] dark:text-[#93C5FD]",
      actionText: "text-[#12284B] dark:text-[#E5EFFF]",
    },
    sectionHeading: {
      text: "text-[#1A3D7A] dark:text-[#93C5FD]",
      arrow: "text-[#C82333] dark:text-[#F87171]",
    },
    storeCard: {
      surfaces: [
        "bg-white/97 dark:bg-[#102042]/92 border-[#C5D6EE] dark:border-[#3B82F6]/30 hover:bg-white dark:hover:bg-[#152A54]/96 hover:border-[#2563EB]/55 dark:hover:border-[#60A5FA]/60 shadow-[0_6px_20px_-8px_rgba(22,54,108,0.14)]",
      ],
      title: "text-[#12284B] dark:text-[#F2F7FF]",
      domain: "text-[#29559B] dark:text-[#93C5FD]",
      subtitle: "text-[#3E5372] dark:text-[#B8CBE8]",
      focusRing:
        "focus-visible:ring-[#1D4ED8] dark:focus-visible:ring-[#60A5FA]",
      copyBtnDefault:
        "bg-gradient-to-r from-[#B91C1C] via-[#DC2626] to-[#E11D48] border-[#FCA5A5]/45 text-white font-semibold shadow-[0_6px_18px_-4px_rgba(200,35,51,0.52)] hover:from-[#991B1B] hover:via-[#B91C1C] hover:to-[#BE123C]",
      copyBtnVisitFirst:
        "bg-[#EFF4FC] dark:bg-white/[0.08] border-[#C5D6EE] dark:border-[#60A5FA]/28 text-[#1E3A8A] dark:text-[#BFDBFE] font-semibold hover:bg-[#E2ECFA] dark:hover:bg-white/[0.15]",
      copyBtnCopied:
        "bg-[#1D4ED8] dark:bg-[#3B82F6] border-[#2563EB] dark:border-[#93C5FD] text-white font-semibold",
      copyIconCopied: "text-[#BFDBFE] dark:text-white",
      visitBtns: [
        "bg-gradient-to-r from-[#B91C1C] to-[#DC2626] border-[#F87171]/50 text-white group-hover:from-[#991B1B] group-hover:to-[#B91C1C] shadow-[0_3px_10px_-2px_rgba(200,35,51,0.4)]",
      ],
      ordinalBadges: JULY4_ORDINAL_BADGES,
    },
    toast: {
      pill: "bg-[#16366C] text-white border border-white/20",
    },
    qrModal: {
      backdrop: "bg-[#0B1933]/65",
      sheet:
        "bg-white/98 dark:bg-[#0F1F40]/96 border-[#C7D8EE] dark:border-[#3B82F6]/30 text-[#12284B] dark:text-[#F1F6FF]",
      grabHandle: "bg-[#B8CBE8] dark:bg-[#3B82F6]/40",
      title: "text-[#12284B] dark:text-[#F1F6FF]",
      subtitle: "text-[#475D7E] dark:text-[#B8CBE8]",
      closeBtn:
        "bg-[#EDF3FC] dark:bg-[#1B3160] text-[#334B6E] dark:text-[#C7D9F2] hover:text-[#12284B] dark:hover:text-white focus-visible:ring-[#1D4ED8]",
      qrFrame: "bg-white border-[#C7D8EE]",
      domain: "text-[#1E40AF] dark:text-[#93C5FD]",
      secondaryBtn:
        "bg-[#EDF3FC] dark:bg-[#1B3160] text-[#12284B] dark:text-[#F1F6FF] hover:bg-[#DFE9F9] dark:hover:bg-[#24407A]",
      primaryBtn:
        "bg-gradient-to-r from-[#B91C1C] to-[#DC2626] text-white hover:opacity-92",
      qrDarkColor: "#12284B",
    },
  },

  "black-friday": {
    id: "black-friday",
    label: "Black Friday",
    season: "Peak US Shopping Season",
    preferredMode: "dark",
    themeColorLight: "#F3F4F7",
    themeColorDark: "#05070B",
    showWallpaper: false,
    backdrop: {
      base: "bg-[#F2F3F7] dark:bg-[#07090F]",
      gradient:
        "bg-[radial-gradient(ellipse_at_top,_#FFFFFF_0%,_#F2F3F7_52%,_#E9ECF2_100%)] dark:bg-[radial-gradient(ellipse_at_top,_#171C2B_0%,_#0A0D14_50%,_#050609_100%)]",
      scrim: "bg-transparent dark:bg-[#050609]/30",
    },
    header: {
      domainPill:
        "bg-white/86 dark:bg-[#141824]/88 border-[#D4AF37]/48 dark:border-[#E5B84B]/32 hover:bg-white dark:hover:border-[#F6D37B]/60 dark:hover:bg-[#1B2030]/95 focus-visible:ring-[#D97706] dark:focus-visible:ring-[#F6D37B]",
      domainText: "text-[#1E293B] dark:text-[#E5E7EB]",
      actionBtn:
        "bg-white/86 dark:bg-[#141824]/88 border-[#D4AF37]/42 dark:border-[#E5B84B]/30 text-[#334155] dark:text-[#CBD5E1] hover:text-[#0F172A] dark:hover:text-[#F8D477] hover:bg-white dark:hover:border-[#F6D37B]/60 dark:hover:bg-[#1B2030]/95 focus-visible:ring-[#D97706] dark:focus-visible:ring-[#F6D37B]",
      sharedCheckIcon: "text-[#0891B2] dark:text-[#22D3EE]",
    },
    hero: {
      card: "bg-gradient-to-br from-[#10131C]/97 via-[#161B28]/96 to-[#0B0E16]/98 border-[#E5B84B]/72 shadow-[0_0_30px_-6px_rgba(229,184,75,0.35),inset_0_1px_0_rgba(248,212,119,0.3)]",
      avatarRing:
        "bg-white border-[#F6D37B] shadow-[0_0_18px_rgba(246,211,123,0.45)]",
      avatarFallbackText: "text-[#0F172A]",
      title: "text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)]",
      tagline: "text-[#CBD5E1]",
      eyebrowLabel: "BLACK FRIDAY • VIP DEALS",
      eyebrowClass:
        "bg-[#0B0E16] border-[#E5B84B]/85 text-[#F8D477] shadow-[0_0_14px_rgba(229,184,75,0.36)]",
    },
    guide: {
      card: "bg-white/95 dark:bg-[#111520]/94 border-[#E2E6EE] dark:border-white/[0.13] shadow-[0_8px_24px_-8px_rgba(15,23,42,0.12)] dark:shadow-[0_12px_30px_-8px_rgba(0,0,0,0.7)]",
      icon: "text-[#D97706] dark:text-[#F6D37B]",
      heading: "text-[#0F172A] dark:text-[#F8FAFC]",
      subtitle: "text-[#475569] dark:text-[#94A3B8]",
      badgeVisitFirst:
        "bg-gradient-to-r from-[#06B6D4] via-[#8B5CF6] to-[#EC4899] border-white/25 text-white font-bold tracking-wide shadow-[0_0_14px_rgba(236,72,153,0.35)]",
      badgeCopyFirst:
        "bg-[#F59E0B]/14 dark:bg-[#F59E0B]/18 border-[#D97706]/40 dark:border-[#FBBF24]/50 text-[#92400E] dark:text-[#FDE68A]",
      visitFirstBadgeLabel: "HOT DEALS",
      desktopIconWrap:
        "bg-[#0891B2]/12 dark:bg-[#22D3EE]/16 text-[#0E7490] dark:text-[#67E8F9]",
      actionText: "text-[#0F172A] dark:text-[#F1F5F9]",
    },
    sectionHeading: {
      text: "text-[#1E293B] dark:text-[#F6D37B]",
      arrow: "text-[#DB2777] dark:text-[#22D3EE]",
    },
    storeCard: {
      surfaces: [
        "bg-white/96 dark:bg-[#10141E]/95 border-[#DEC37A] dark:border-[#D4AF37]/50 hover:bg-white dark:hover:bg-[#161B29]/98 hover:border-[#CA8A04] dark:hover:border-[#F8D477]/85",
        "bg-white/96 dark:bg-[#10141E]/95 border-[#F3B4D3] dark:border-[#EC4899]/42 hover:bg-white dark:hover:bg-[#161B29]/98 hover:border-[#DB2777] dark:hover:border-[#F472B6]/80",
        "bg-white/96 dark:bg-[#10141E]/95 border-[#A5E8F5] dark:border-[#22D3EE]/42 hover:bg-white dark:hover:bg-[#161B29]/98 hover:border-[#0891B2] dark:hover:border-[#67E8F9]/80",
      ],
      title: "text-[#0F172A] dark:text-[#F8FAFC]",
      domain: "text-[#A16207] dark:text-[#DFC173]",
      subtitle: "text-[#475569] dark:text-[#9EA9BC]",
      focusRing:
        "focus-visible:ring-[#D97706] dark:focus-visible:ring-[#F6D37B]",
      copyBtnDefault:
        "bg-gradient-to-r from-[#0F172A] via-[#1A2033] to-[#0F172A] dark:from-[#CFA034] dark:via-[#F0C85A] dark:to-[#F8DF8C] border-[#D4AF37]/75 dark:border-[#FDE68A]/70 text-[#F8D477] dark:text-[#090B12] font-semibold dark:font-bold shadow-[0_6px_18px_-4px_rgba(15,23,42,0.45)] dark:shadow-[0_6px_22px_-4px_rgba(229,184,75,0.55)] hover:from-[#1E293B] hover:via-[#27324A] hover:to-[#1E293B] dark:hover:from-[#E5B84B] dark:hover:via-[#F6D37B] dark:hover:to-[#FEF0B8]",
      copyBtnVisitFirst:
        "bg-[#F4F6FA] dark:bg-[#E5B84B]/[0.11] border-[#D8DEE9] dark:border-[#E5B84B]/35 text-[#1E293B] dark:text-[#F8D477] font-semibold hover:bg-[#E8EDF5] dark:hover:bg-[#E5B84B]/[0.20]",
      copyBtnCopied:
        "bg-[#0891B2] dark:bg-[#22D3EE] border-[#0891B2] dark:border-[#67E8F9] text-white dark:text-[#051821] font-semibold",
      copyIconCopied: "text-[#CFFAFE] dark:text-[#051821]",
      visitBtns: [
        "bg-[#0F172A] dark:bg-[#0A1924]/92 border-[#0891B2]/65 dark:border-[#22D3EE]/80 text-[#67E8F9] shadow-[0_3px_10px_-2px_rgba(8,145,178,0.3)] dark:shadow-[0_0_12px_rgba(34,211,238,0.28)] group-hover:bg-[#164E63] dark:group-hover:bg-[#22D3EE]/20 group-hover:text-white",
        "bg-[#1F0B1A] dark:bg-[#220B1C]/92 border-[#DB2777]/65 dark:border-[#EC4899]/80 text-[#F9A8D4] shadow-[0_3px_10px_-2px_rgba(219,39,119,0.3)] dark:shadow-[0_0_12px_rgba(236,72,153,0.28)] group-hover:bg-[#831843] dark:group-hover:bg-[#EC4899]/20 group-hover:text-white",
      ],
      ordinalBadges: BLACK_FRIDAY_ORDINAL_BADGES,
    },
    toast: {
      pill: "bg-[#111520] text-[#F8D477] border border-[#E5B84B]/50 shadow-[0_8px_24px_rgba(0,0,0,0.45)]",
    },
    qrModal: {
      backdrop: "bg-[#0F172A]/60 dark:bg-black/80",
      sheet:
        "bg-white/98 dark:bg-[#10141E]/98 border-[#E2E6EE] dark:border-[#E5B84B]/40 text-[#0F172A] dark:text-[#F8FAFC]",
      grabHandle: "bg-[#CBD5E1] dark:bg-[#E5B84B]/45",
      title: "text-[#0F172A] dark:text-[#F8D477]",
      subtitle: "text-[#475569] dark:text-[#94A3B8]",
      closeBtn:
        "bg-[#F1F5F9] dark:bg-white/[0.08] text-[#475569] dark:text-[#CBD5E1] hover:text-[#0F172A] dark:hover:text-white focus-visible:ring-[#D97706] dark:focus-visible:ring-[#F6D37B]",
      qrFrame: "bg-white border-[#DEC37A] dark:border-[#E5B84B]/70",
      domain: "text-[#A16207] dark:text-[#F6D37B]",
      secondaryBtn:
        "bg-[#F1F5F9] dark:bg-white/[0.09] text-[#0F172A] dark:text-[#F8FAFC] hover:bg-[#E2E8F0] dark:hover:bg-white/[0.16]",
      primaryBtn:
        "bg-gradient-to-r from-[#E5B84B] to-[#F59E0B] text-[#0B0E14] font-bold hover:opacity-92",
      qrDarkColor: "#0B0E14",
    },
  },

  christmas: {
    id: "christmas",
    label: "Christmas & Holiday",
    season: "December Gift Season",
    preferredMode: "dark",
    themeColorLight: "#EDF5F0",
    themeColorDark: "#082118",
    showWallpaper: false,
    backdrop: {
      base: "bg-[#ECF4EF] dark:bg-[#071F17]",
      gradient:
        "bg-[radial-gradient(ellipse_at_top,_#FFFFFF_0%,_#EDF5F0_52%,_#E1EFE7_100%)] dark:bg-[radial-gradient(ellipse_at_top,_#164F3A_0%,_#0C2F22_50%,_#061811_100%)]",
      scrim: "bg-white/10 dark:bg-[#05140E]/28",
    },
    header: {
      domainPill:
        "bg-white/82 dark:bg-white/14 border-[#C5DEC9] dark:border-[#FDE68A]/32 hover:bg-white dark:hover:bg-white/22 focus-visible:ring-[#B91C1C] dark:focus-visible:ring-[#FDE68A]",
      domainText: "text-[#144331] dark:text-[#FFFDF5]",
      actionBtn:
        "bg-white/82 dark:bg-white/14 border-[#C5DEC9] dark:border-[#FDE68A]/32 text-[#1E5640] dark:text-[#FEF3C7] hover:text-[#0F3325] dark:hover:text-white hover:bg-white dark:hover:bg-white/24 focus-visible:ring-[#B91C1C] dark:focus-visible:ring-[#FDE68A]",
      sharedCheckIcon: "text-[#B91C1C] dark:text-[#FDE68A]",
    },
    hero: {
      card: "bg-gradient-to-br from-[#8B1622]/96 via-[#A81C2B]/94 to-[#7A1320]/96 border-[#F6CF75]/68 shadow-[0_14px_32px_-8px_rgba(122,19,32,0.34)] dark:shadow-[0_14px_32px_-8px_rgba(0,0,0,0.48)]",
      avatarRing:
        "bg-white border-[#F6CF75] shadow-[0_0_16px_rgba(246,207,117,0.42)]",
      avatarFallbackText: "text-[#8B1622]",
      title: "text-white drop-shadow-[0_2px_6px_rgba(60,6,12,0.45)]",
      tagline: "text-[#FEE2E2]/92",
      eyebrowLabel: "HOLIDAY GIFT GUIDE",
      eyebrowClass:
        "bg-[#0F3B2B] border-[#F6CF75]/80 text-[#FDE68A] shadow-[0_2px_10px_rgba(0,0,0,0.3)]",
    },
    guide: {
      card: "bg-white/95 dark:bg-[#0D2A20]/92 border-[#CBE0D2] dark:border-[#F6CF75]/28 shadow-[0_8px_24px_-8px_rgba(15,59,43,0.12)] dark:shadow-[0_10px_26px_-8px_rgba(0,0,0,0.35)]",
      icon: "text-[#15803D] dark:text-[#4ADE80]",
      heading: "text-[#113124] dark:text-[#FFFDF5]",
      subtitle: "text-[#3D5E4F] dark:text-[#B9D6C8]",
      badgeVisitFirst:
        "bg-gradient-to-r from-[#991B1B] to-[#C81E2B] border-[#F6CF75]/50 text-white shadow-[0_2px_8px_rgba(185,28,28,0.32)]",
      badgeCopyFirst:
        "bg-[#B91C1C]/12 dark:bg-[#EF4444]/22 border-[#B91C1C]/35 text-[#991B1B] dark:text-[#FCA5A5]",
      visitFirstBadgeLabel: "HOLIDAY PICKS",
      desktopIconWrap:
        "bg-[#15803D]/14 dark:bg-[#22C55E]/20 text-[#166534] dark:text-[#86EFAC]",
      actionText: "text-[#113124] dark:text-[#ECF8F1]",
    },
    sectionHeading: {
      text: "text-[#124532] dark:text-[#FDE68A]",
      arrow: "text-[#B91C1C] dark:text-[#FCA5A5]",
    },
    storeCard: {
      surfaces: [
        "bg-white/96 dark:bg-[#0C261D]/92 border-[#C8DED0] dark:border-[#F6CF75]/30 hover:bg-white dark:hover:bg-[#123629]/95 hover:border-[#B91C1C]/50 dark:hover:border-[#FDE68A]/60",
      ],
      title: "text-[#112E22] dark:text-[#FFFDF7]",
      domain: "text-[#991B1B] dark:text-[#FDE68A]",
      subtitle: "text-[#3C564A] dark:text-[#BCD6CA]",
      focusRing:
        "focus-visible:ring-[#B91C1C] dark:focus-visible:ring-[#FDE68A]",
      copyBtnDefault:
        "bg-gradient-to-r from-[#991B1B] via-[#B91C1C] to-[#DC2626] border-[#F6CF75]/55 text-white font-semibold shadow-[0_6px_18px_-4px_rgba(185,28,28,0.52)] hover:from-[#7F1D1D] hover:via-[#991B1B] hover:to-[#B91C1C]",
      copyBtnVisitFirst:
        "bg-[#EDF5F0] dark:bg-white/[0.09] border-[#C8DFD1] dark:border-[#F6CF75]/30 text-[#14532D] dark:text-[#FDE68A] font-semibold hover:bg-[#E0EFE6] dark:hover:bg-white/[0.16]",
      copyBtnCopied:
        "bg-[#15803D] dark:bg-[#22C55E] border-[#16A34A] dark:border-[#86EFAC] text-white dark:text-[#052E16] font-semibold",
      copyIconCopied: "text-[#BBF7D0] dark:text-[#052E16]",
      visitBtns: [
        "bg-gradient-to-r from-[#991B1B] to-[#C81E2B] border-[#F6CF75]/45 text-white group-hover:from-[#7F1D1D] group-hover:to-[#991B1B] shadow-[0_3px_10px_-2px_rgba(185,28,28,0.4)]",
        "bg-gradient-to-r from-[#14532D] to-[#166534] border-[#86EFAC]/40 text-white group-hover:from-[#0F3F22] group-hover:to-[#14532D] shadow-[0_3px_10px_-2px_rgba(22,101,52,0.4)]",
      ],
      ordinalBadges: CHRISTMAS_ORDINAL_BADGES,
    },
    toast: {
      pill: "bg-[#8B1622] text-[#FFFDF5] border border-[#F6CF75]/55",
    },
    qrModal: {
      backdrop: "bg-[#082118]/65 dark:bg-[#05140E]/75",
      sheet:
        "bg-white/98 dark:bg-[#0C261D]/96 border-[#CBE0D2] dark:border-[#F6CF75]/35 text-[#112E22] dark:text-[#FFFDF5]",
      grabHandle: "bg-[#B7D0C0] dark:bg-[#F6CF75]/40",
      title: "text-[#112E22] dark:text-[#FFFDF5]",
      subtitle: "text-[#3D5E4F] dark:text-[#B9D6C8]",
      closeBtn:
        "bg-[#EAF3ED] dark:bg-[#163D2F] text-[#2F4B3E] dark:text-[#D1E5DB] hover:text-[#112E22] dark:hover:text-white focus-visible:ring-[#B91C1C]",
      qrFrame: "bg-white border-[#CBE0D2]",
      domain: "text-[#991B1B] dark:text-[#FDE68A]",
      secondaryBtn:
        "bg-[#EAF3ED] dark:bg-[#163D2F] text-[#112E22] dark:text-[#FFFDF5] hover:bg-[#DCEBE1] dark:hover:bg-[#1D4E3D]",
      primaryBtn:
        "bg-gradient-to-r from-[#991B1B] to-[#B91C1C] text-white hover:opacity-92",
      qrDarkColor: "#112E22",
    },
  },

  valentine: {
    id: "valentine",
    label: "Valentine's Day",
    season: "February Gift Season",
    preferredMode: "light",
    themeColorLight: "#FFF0F4",
    themeColorDark: "#240914",
    showWallpaper: false,
    backdrop: {
      base: "bg-[#FFF0F4] dark:bg-[#220912]",
      gradient:
        "bg-[radial-gradient(ellipse_at_top,_#FFE0EA_0%,_#FFF1F5_52%,_#FFF8FA_100%)] dark:bg-[radial-gradient(ellipse_at_top,_#4C1026_0%,_#2A0A16_52%,_#18050C_100%)]",
      scrim: "bg-white/15 dark:bg-[#18050C]/28",
    },
    header: {
      domainPill:
        "bg-white/78 dark:bg-[#3A1120]/78 border-[#FBCFE8] dark:border-[#FB7185]/30 hover:bg-white dark:hover:bg-[#4D172B]/88 focus-visible:ring-[#E11D48]",
      domainText: "text-[#881337] dark:text-[#FFE4EC]",
      actionBtn:
        "bg-white/78 dark:bg-[#3A1120]/78 border-[#FBCFE8] dark:border-[#FB7185]/30 text-[#9F1239]/82 dark:text-[#FECDD3] hover:text-[#881337] dark:hover:text-white hover:bg-white dark:hover:bg-[#4D172B]/88 focus-visible:ring-[#E11D48]",
      sharedCheckIcon: "text-[#E11D48] dark:text-[#FB7185]",
    },
    hero: {
      card: "bg-gradient-to-br from-[#881337] via-[#BE123C] to-[#DB2777] border-[#FBCFE8]/60 shadow-[0_14px_32px_-8px_rgba(190,18,60,0.38)]",
      avatarRing:
        "bg-white border-[#FDE8EF] shadow-[0_0_16px_rgba(255,255,255,0.38)]",
      avatarFallbackText: "text-[#9F1239]",
      title: "text-white drop-shadow-[0_2px_6px_rgba(76,5,25,0.38)]",
      tagline: "text-[#FFE4EC]/92",
      eyebrowLabel: "VALENTINE'S PICKS",
      eyebrowClass: "bg-[#FFF1F5] border-[#FDA4AF] text-[#9F1239] shadow-sm",
    },
    guide: {
      card: "bg-white/95 dark:bg-[#32101D]/92 border-[#F9C6D6] dark:border-[#FB7185]/28 shadow-[0_8px_24px_-8px_rgba(190,18,60,0.12)]",
      icon: "text-[#E11D48] dark:text-[#FB7185]",
      heading: "text-[#4C0519] dark:text-[#FFF1F5]",
      subtitle: "text-[#7A354A] dark:text-[#F3BCCB]",
      badgeVisitFirst:
        "bg-gradient-to-r from-[#BE123C] to-[#E11D48] border-[#FDA4AF]/50 text-white shadow-[0_2px_8px_rgba(225,29,72,0.3)]",
      badgeCopyFirst:
        "bg-[#E11D48]/12 dark:bg-[#FB7185]/22 border-[#E11D48]/35 text-[#BE123C] dark:text-[#FECDD3]",
      visitFirstBadgeLabel: "SWEET DEALS",
      desktopIconWrap:
        "bg-[#E11D48]/12 dark:bg-[#FB7185]/20 text-[#BE123C] dark:text-[#FDA4AF]",
      actionText: "text-[#4C0519] dark:text-[#FFE4EC]",
    },
    sectionHeading: {
      text: "text-[#9F1239] dark:text-[#FDA4AF]",
      arrow: "text-[#E11D48] dark:text-[#FB7185]",
    },
    storeCard: {
      surfaces: [
        "bg-white/96 dark:bg-[#2E0E1A]/92 border-[#F8C4D4] dark:border-[#FB7185]/30 hover:bg-white dark:hover:bg-[#3D1323]/96 hover:border-[#E11D48]/55 dark:hover:border-[#FDA4AF]/60 shadow-[0_6px_20px_-8px_rgba(190,18,60,0.12)]",
      ],
      title: "text-[#4C0519] dark:text-[#FFF1F5]",
      domain: "text-[#BE123C] dark:text-[#FDA4AF]",
      subtitle: "text-[#6D3245] dark:text-[#EBB8C7]",
      focusRing:
        "focus-visible:ring-[#E11D48] dark:focus-visible:ring-[#FB7185]",
      copyBtnDefault:
        "bg-gradient-to-r from-[#BE123C] via-[#E11D48] to-[#EC4899] border-[#FDA4AF]/50 text-white font-semibold shadow-[0_6px_18px_-4px_rgba(225,29,72,0.48)] hover:from-[#9F1239] hover:via-[#BE123C] hover:to-[#DB2777]",
      copyBtnVisitFirst:
        "bg-[#FFF0F5] dark:bg-white/[0.08] border-[#F6C4D4] dark:border-[#FB7185]/28 text-[#9F1239] dark:text-[#FECDD3] font-semibold hover:bg-[#FFE2EC] dark:hover:bg-white/[0.15]",
      copyBtnCopied:
        "bg-[#881337] dark:bg-[#FB7185] border-[#9F1239] dark:border-[#FECDD3] text-white dark:text-[#3B0617] font-semibold",
      copyIconCopied: "text-[#FDA4AF] dark:text-[#3B0617]",
      visitBtns: [
        "bg-gradient-to-r from-[#BE123C] to-[#E11D48] border-[#FDA4AF]/45 text-white group-hover:from-[#9F1239] group-hover:to-[#BE123C] shadow-[0_3px_10px_-2px_rgba(225,29,72,0.38)]",
      ],
      ordinalBadges: VALENTINE_ORDINAL_BADGES,
    },
    toast: {
      pill: "bg-[#881337] text-[#FFF1F5] border border-[#FDA4AF]/45",
    },
    qrModal: {
      backdrop: "bg-[#310614]/65",
      sheet:
        "bg-white/98 dark:bg-[#2B0C18]/96 border-[#F8C4D4] dark:border-[#FB7185]/30 text-[#4C0519] dark:text-[#FFF1F5]",
      grabHandle: "bg-[#F4B4C7] dark:bg-[#FB7185]/40",
      title: "text-[#4C0519] dark:text-[#FFF1F5]",
      subtitle: "text-[#7A354A] dark:text-[#F3BCCB]",
      closeBtn:
        "bg-[#FFE8F0] dark:bg-[#471628] text-[#881337] dark:text-[#FECDD3] hover:text-[#4C0519] dark:hover:text-white focus-visible:ring-[#E11D48]",
      qrFrame: "bg-white border-[#F8C4D4]",
      domain: "text-[#BE123C] dark:text-[#FDA4AF]",
      secondaryBtn:
        "bg-[#FFE8F0] dark:bg-[#471628] text-[#4C0519] dark:text-[#FFF1F5] hover:bg-[#FDD8E5] dark:hover:bg-[#5C1D34]",
      primaryBtn:
        "bg-gradient-to-r from-[#BE123C] to-[#E11D48] text-white hover:opacity-92",
      qrDarkColor: "#4C0519",
    },
  },

  "flash-sale": {
    id: "flash-sale",
    label: "Flash Sale / Lightning Deals",
    season: "Anytime Promo Drops",
    preferredMode: "dark",
    themeColorLight: "#FBF5F2",
    themeColorDark: "#080A16",
    showWallpaper: false,
    backdrop: {
      base: "bg-[#FBF5F2] dark:bg-[#0B0E1D]",
      gradient:
        "bg-[radial-gradient(ellipse_at_top,_#FFF0E8_0%,_#FBF5F2_52%,_#F5ECE8_100%)] dark:bg-[radial-gradient(ellipse_at_top,_#2D132C_0%,_#11152B_48%,_#080A14_100%)]",
      scrim: "bg-transparent dark:bg-[#080A14]/25",
    },
    header: {
      domainPill:
        "bg-white/85 dark:bg-[#171C36]/85 border-[#FDBA74]/60 dark:border-[#F97316]/32 hover:bg-white dark:hover:bg-[#20274A]/92 focus-visible:ring-[#EA580C] dark:focus-visible:ring-[#FBBF24]",
      domainText: "text-[#431407] dark:text-[#F8FAFC]",
      actionBtn:
        "bg-white/85 dark:bg-[#171C36]/85 border-[#FDBA74]/60 dark:border-[#F97316]/32 text-[#7C2D12] dark:text-[#E2E8F0] hover:text-[#431407] dark:hover:text-[#FDE68A] hover:bg-white dark:hover:bg-[#20274A]/92 focus-visible:ring-[#EA580C] dark:focus-visible:ring-[#FBBF24]",
      sharedCheckIcon: "text-[#EA580C] dark:text-[#FBBF24]",
    },
    hero: {
      card: "bg-gradient-to-br from-[#2B1026]/96 via-[#4A1228]/94 to-[#7C1D1D]/94 border-[#F97316]/68 shadow-[0_14px_34px_-8px_rgba(239,68,68,0.42)]",
      avatarRing:
        "bg-white border-[#FBBF24] shadow-[0_0_18px_rgba(251,191,36,0.48)]",
      avatarFallbackText: "text-[#991B1B]",
      title: "text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.48)]",
      tagline: "text-[#FFE4D6]/92",
      eyebrowLabel: "FLASH SALE • LIMITED TIME",
      eyebrowClass:
        "bg-gradient-to-r from-[#EF4444] to-[#F59E0B] border-[#FDE68A]/70 text-white font-bold shadow-[0_2px_12px_rgba(239,68,68,0.45)]",
    },
    guide: {
      card: "bg-white/95 dark:bg-[#14182D]/94 border-[#FAD6C4] dark:border-[#F97316]/28 shadow-[0_8px_24px_-8px_rgba(194,65,12,0.12)] dark:shadow-[0_10px_28px_-8px_rgba(0,0,0,0.6)]",
      icon: "text-[#EA580C] dark:text-[#FBBF24]",
      heading: "text-[#1E1B2E] dark:text-[#F8FAFC]",
      subtitle: "text-[#5B4B58] dark:text-[#CBD5E1]",
      badgeVisitFirst:
        "bg-gradient-to-r from-[#EF4444] to-[#F97316] border-[#FDBA74]/55 text-white font-bold shadow-[0_2px_10px_rgba(239,68,68,0.38)]",
      badgeCopyFirst:
        "bg-[#F97316]/12 dark:bg-[#F59E0B]/20 border-[#EA580C]/35 dark:border-[#FBBF24]/50 text-[#C2410C] dark:text-[#FDE68A]",
      visitFirstBadgeLabel: "FLASH DEALS",
      desktopIconWrap:
        "bg-[#F97316]/14 dark:bg-[#F97316]/20 text-[#C2410C] dark:text-[#FDBA74]",
      actionText: "text-[#1E1B2E] dark:text-[#F8FAFC]",
    },
    sectionHeading: {
      text: "text-[#B91C1C] dark:text-[#FBBF24]",
      arrow: "text-[#EA580C] dark:text-[#FB7185]",
    },
    storeCard: {
      surfaces: [
        "bg-white/96 dark:bg-[#13182C]/94 border-[#F6D3C1] dark:border-[#F97316]/34 hover:bg-white dark:hover:bg-[#1A203A]/96 hover:border-[#F97316]/75 dark:hover:border-[#FBBF24]/70",
      ],
      title: "text-[#1E1B2E] dark:text-[#F8FAFC]",
      domain: "text-[#C2410C] dark:text-[#FDBA74]",
      subtitle: "text-[#574954] dark:text-[#B6C2D9]",
      focusRing:
        "focus-visible:ring-[#EA580C] dark:focus-visible:ring-[#F97316]",
      copyBtnDefault:
        "bg-gradient-to-r from-[#DC2626] via-[#EF4444] to-[#F97316] border-[#FDBA74]/55 text-white font-semibold shadow-[0_6px_20px_-4px_rgba(239,68,68,0.55)] hover:from-[#B91C1C] hover:via-[#DC2626] hover:to-[#EA580C]",
      copyBtnVisitFirst:
        "bg-[#FFF2EC] dark:bg-[#F97316]/[0.14] border-[#F5C5B0] dark:border-[#FB923C]/35 text-[#9A3412] dark:text-[#FDBA74] font-semibold hover:bg-[#FFE4D6] dark:hover:bg-[#F97316]/[0.24]",
      copyBtnCopied:
        "bg-[#15803D] dark:bg-[#22C55E] border-[#16A34A] dark:border-[#86EFAC] text-white dark:text-[#052E16] font-semibold",
      copyIconCopied: "text-[#BBF7D0] dark:text-[#052E16]",
      visitBtns: [
        "bg-gradient-to-r from-[#EF4444] to-[#F97316] border-[#FDBA74]/45 text-white group-hover:from-[#DC2626] group-hover:to-[#EA580C] shadow-[0_4px_14px_-2px_rgba(239,68,68,0.45)]",
      ],
      ordinalBadges: FLASH_SALE_ORDINAL_BADGES,
    },
    toast: {
      pill: "bg-[#1C213B] text-[#FDE68A] border border-[#F97316]/50",
    },
    qrModal: {
      backdrop: "bg-[#1E1B2E]/60 dark:bg-[#050712]/80",
      sheet:
        "bg-white/98 dark:bg-[#12162A]/98 border-[#FAD6C4] dark:border-[#F97316]/35 text-[#1E1B2E] dark:text-[#F8FAFC]",
      grabHandle: "bg-[#E7C2B1] dark:bg-[#F97316]/45",
      title: "text-[#1E1B2E] dark:text-[#F8FAFC]",
      subtitle: "text-[#5B4B58] dark:text-[#B6C2D9]",
      closeBtn:
        "bg-[#F7ECE6] dark:bg-white/[0.08] text-[#5B4B58] dark:text-[#CBD5E1] hover:text-[#1E1B2E] dark:hover:text-white focus-visible:ring-[#EA580C] dark:focus-visible:ring-[#FBBF24]",
      qrFrame: "bg-white border-[#F6D3C1] dark:border-[#F97316]/60",
      domain: "text-[#C2410C] dark:text-[#FDBA74]",
      secondaryBtn:
        "bg-[#F7ECE6] dark:bg-white/[0.09] text-[#1E1B2E] dark:text-[#F8FAFC] hover:bg-[#EFE0D7] dark:hover:bg-white/[0.16]",
      primaryBtn:
        "bg-gradient-to-r from-[#EF4444] to-[#F97316] text-white font-semibold hover:opacity-92",
      qrDarkColor: "#0D1022",
    },
  },

  "new-year": {
    id: "new-year",
    label: "New Year's Celebration",
    season: "January Gala & Kickoff",
    preferredMode: "dark",
    themeColorLight: "#FAF7F0",
    themeColorDark: "#060917",
    showWallpaper: false,
    backdrop: {
      base: "bg-[#FAF7F0] dark:bg-[#060917]",
      gradient:
        "bg-[radial-gradient(ellipse_at_top,_#FFFDF7_0%,_#FAF6EB_52%,_#F1EAD9_100%)] dark:bg-[radial-gradient(ellipse_at_top,_#16204A_0%,_#0A0F24_50%,_#040611_100%)]",
      scrim: "bg-white/10 dark:bg-[#040611]/28",
    },
    header: {
      domainPill:
        "bg-white/85 dark:bg-[#111938]/82 border-[#DFCFA5] dark:border-[#F5D076]/32 hover:bg-white dark:hover:bg-[#18234D]/92 focus-visible:ring-[#B8860B] dark:focus-visible:ring-[#F5D076]",
      domainText: "text-[#162044] dark:text-[#F8FAFC]",
      actionBtn:
        "bg-white/85 dark:bg-[#111938]/82 border-[#DFCFA5] dark:border-[#F5D076]/32 text-[#334155] dark:text-[#E2E8F0] hover:text-[#0F172A] dark:hover:text-[#F8DA82] hover:bg-white dark:hover:bg-[#18234D]/92 focus-visible:ring-[#B8860B] dark:focus-visible:ring-[#F5D076]",
      sharedCheckIcon: "text-[#B8860B] dark:text-[#F8DA82]",
    },
    hero: {
      card: "bg-gradient-to-br from-[#0B122E]/97 via-[#14204D]/96 to-[#1B2B63]/95 border-[#F5D076]/70 shadow-[0_14px_34px_-8px_rgba(12,18,46,0.45),inset_0_1px_0_rgba(248,218,130,0.3)]",
      avatarRing:
        "bg-white border-[#F8DA82] shadow-[0_0_18px_rgba(248,218,130,0.48)]",
      avatarFallbackText: "text-[#101A3E]",
      title: "text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.55)]",
      tagline: "text-[#E2E8F0]/92",
      eyebrowLabel: "HAPPY NEW YEAR",
      eyebrowClass:
        "bg-gradient-to-r from-[#CFA034] via-[#EBC45B] to-[#F8DF8C] border-[#FFF3C4]/80 text-[#090D1D] font-bold shadow-[0_2px_14px_rgba(235,196,91,0.42)]",
    },
    guide: {
      card: "bg-white/96 dark:bg-[#0E1530]/92 border-[#E6D9B8] dark:border-[#F5D076]/26 shadow-[0_8px_24px_-8px_rgba(20,32,77,0.10)] dark:shadow-[0_12px_30px_-8px_rgba(0,0,0,0.65)]",
      icon: "text-[#B8860B] dark:text-[#F8DA82]",
      heading: "text-[#101833] dark:text-[#FFFDF5]",
      subtitle: "text-[#4B5563] dark:text-[#CBD5E1]",
      badgeVisitFirst:
        "bg-gradient-to-r from-[#14204D] to-[#233876] border-[#F5D076]/60 text-[#F8DA82] shadow-[0_2px_10px_rgba(20,32,77,0.35)]",
      badgeCopyFirst:
        "bg-[#C8962E]/14 dark:bg-[#F5D076]/18 border-[#C8962E]/40 dark:border-[#F5D076]/45 text-[#8C5F10] dark:text-[#F8DA82]",
      visitFirstBadgeLabel: "NEW YEAR DEALS",
      desktopIconWrap:
        "bg-[#C8962E]/14 dark:bg-[#F5D076]/18 text-[#8C5F10] dark:text-[#F8DA82]",
      actionText: "text-[#101833] dark:text-[#F8FAFC]",
    },
    sectionHeading: {
      text: "text-[#162044] dark:text-[#F8DA82]",
      arrow: "text-[#C8962E] dark:text-[#93C5FD]",
    },
    storeCard: {
      surfaces: [
        "bg-white/96 dark:bg-[#0D142E]/94 border-[#E5D7B2] dark:border-[#F5D076]/34 hover:bg-white dark:hover:bg-[#131D40]/96 hover:border-[#C8962E]/75 dark:hover:border-[#F8DA82]/75",
        "bg-white/96 dark:bg-[#0E1633]/94 border-[#D2DCF0] dark:border-[#93C5FD]/30 hover:bg-white dark:hover:bg-[#152047]/96 hover:border-[#3B82F6]/60 dark:hover:border-[#BFDBFE]/65",
      ],
      title: "text-[#101833] dark:text-[#FFFDF7]",
      domain: "text-[#9A6B16] dark:text-[#F5D076]",
      subtitle: "text-[#4B5563] dark:text-[#BAC6DC]",
      focusRing:
        "focus-visible:ring-[#C8962E] dark:focus-visible:ring-[#F5D076]",
      copyBtnDefault:
        "bg-gradient-to-r from-[#111A3A] via-[#1B2B5C] to-[#111A3A] dark:from-[#CFA034] dark:via-[#EBC45B] dark:to-[#F8DF8C] border-[#DFB955]/75 dark:border-[#FEF0B8]/75 text-[#F8DA82] dark:text-[#090D1D] font-semibold dark:font-bold shadow-[0_6px_18px_-4px_rgba(17,26,58,0.48)] dark:shadow-[0_6px_22px_-4px_rgba(235,196,91,0.52)] hover:from-[#1B2B5C] hover:via-[#263C7A] hover:to-[#1B2B5C] dark:hover:from-[#E5B84B] dark:hover:via-[#F5D076] dark:hover:to-[#FEF3C7]",
      copyBtnVisitFirst:
        "bg-[#FBF6E8] dark:bg-[#F5D076]/[0.12] border-[#E3D1A0] dark:border-[#F5D076]/35 text-[#8C5F10] dark:text-[#F8DA82] font-semibold hover:bg-[#F5EBD0] dark:hover:bg-[#F5D076]/[0.20]",
      copyBtnCopied:
        "bg-[#1D4ED8] dark:bg-[#93C5FD] border-[#2563EB] dark:border-[#DBEAFE] text-white dark:text-[#0A132E] font-semibold",
      copyIconCopied: "text-[#DBEAFE] dark:text-[#0A132E]",
      visitBtns: [
        "bg-gradient-to-r from-[#14204D] to-[#1E3373] dark:from-[#CFA034] dark:to-[#EBC45B] border-[#F5D076]/55 text-[#F8DA82] dark:text-[#090D1D] group-hover:opacity-92 shadow-[0_4px_12px_-2px_rgba(20,32,77,0.42)] dark:shadow-[0_4px_14px_-2px_rgba(235,196,91,0.42)]",
      ],
      ordinalBadges: NEW_YEAR_ORDINAL_BADGES,
    },
    toast: {
      pill: "bg-[#0F1736] text-[#F8DA82] border border-[#F5D076]/50",
    },
    qrModal: {
      backdrop: "bg-[#060917]/72",
      sheet:
        "bg-white/98 dark:bg-[#0D142E]/98 border-[#E6D9B8] dark:border-[#F5D076]/38 text-[#101833] dark:text-[#FFFDF5]",
      grabHandle: "bg-[#D9C79B] dark:bg-[#F5D076]/45",
      title: "text-[#101833] dark:text-[#F8DA82]",
      subtitle: "text-[#4B5563] dark:text-[#CBD5E1]",
      closeBtn:
        "bg-[#F7F1E1] dark:bg-white/[0.08] text-[#4B5563] dark:text-[#CBD5E1] hover:text-[#101833] dark:hover:text-white focus-visible:ring-[#C8962E]",
      qrFrame: "bg-white border-[#E5D7B2] dark:border-[#F5D076]/65",
      domain: "text-[#9A6B16] dark:text-[#F8DA82]",
      secondaryBtn:
        "bg-[#F7F1E1] dark:bg-white/[0.09] text-[#101833] dark:text-[#F8FAFC] hover:bg-[#EFE5CC] dark:hover:bg-white/[0.16]",
      primaryBtn:
        "bg-gradient-to-r from-[#CFA034] to-[#EBC45B] text-[#090D1D] font-bold hover:opacity-92",
      qrDarkColor: "#0B122E",
    },
  },

  easter: {
    id: "easter",
    label: "Easter & Spring Bloom",
    season: "March – April Spring",
    preferredMode: "light",
    themeColorLight: "#F7F4FD",
    themeColorDark: "#151024",
    showWallpaper: false,
    backdrop: {
      base: "bg-[#F7F4FD] dark:bg-[#151024]",
      gradient:
        "bg-[radial-gradient(ellipse_at_top_left,_#F3E8FF_0%,_#F7FBF7_48%,_#FFF7EC_100%)] dark:bg-[radial-gradient(ellipse_at_top,_#2D1F4D_0%,_#181229_52%,_#0F0B1B_100%)]",
      scrim: "bg-white/15 dark:bg-[#0F0B1B]/28",
    },
    header: {
      domainPill:
        "bg-white/80 dark:bg-[#241A3D]/80 border-[#DDD0F7] dark:border-[#C4B5FD]/28 hover:bg-white dark:hover:bg-[#312352]/90 focus-visible:ring-[#7C3AED] dark:focus-visible:ring-[#C4B5FD]",
      domainText: "text-[#4C1D95] dark:text-[#EDE9FE]",
      actionBtn:
        "bg-white/80 dark:bg-[#241A3D]/80 border-[#DDD0F7] dark:border-[#C4B5FD]/28 text-[#6D28D9]/85 dark:text-[#DDD6FE] hover:text-[#4C1D95] dark:hover:text-white hover:bg-white dark:hover:bg-[#312352]/90 focus-visible:ring-[#7C3AED] dark:focus-visible:ring-[#C4B5FD]",
      sharedCheckIcon: "text-[#059669] dark:text-[#6EE7B7]",
    },
    hero: {
      card: "bg-gradient-to-br from-[#5B3596]/96 via-[#7346B5]/94 to-[#8F5BC4]/94 border-[#E9D5FF]/65 shadow-[0_14px_32px_-8px_rgba(109,40,217,0.3)]",
      avatarRing:
        "bg-white border-[#FEF08A] shadow-[0_0_16px_rgba(254,240,138,0.38)]",
      avatarFallbackText: "text-[#5B21B6]",
      title: "text-white drop-shadow-[0_2px_6px_rgba(46,16,101,0.38)]",
      tagline: "text-[#F3E8FF]/92",
      eyebrowLabel: "SPRING & EASTER",
      eyebrowClass: "bg-[#FEF9C3] border-[#FDE047] text-[#6B21A8] shadow-sm",
    },
    guide: {
      card: "bg-white/95 dark:bg-[#1E1633]/92 border-[#E2D6F7] dark:border-[#C4B5FD]/26 shadow-[0_8px_24px_-8px_rgba(109,40,217,0.10)]",
      icon: "text-[#7C3AED] dark:text-[#C4B5FD]",
      heading: "text-[#2E1065] dark:text-[#FAF5FF]",
      subtitle: "text-[#5B4878] dark:text-[#D5C9EB]",
      badgeVisitFirst:
        "bg-gradient-to-r from-[#6D28D9] to-[#8B5CF6] border-[#DDD6FE]/50 text-white shadow-[0_2px_8px_rgba(124,58,237,0.28)]",
      badgeCopyFirst:
        "bg-[#8B5CF6]/12 dark:bg-[#A78BFA]/20 border-[#8B5CF6]/32 text-[#6D28D9] dark:text-[#DDD6FE]",
      visitFirstBadgeLabel: "SPRING PICKS",
      desktopIconWrap:
        "bg-[#10B981]/14 dark:bg-[#34D399]/20 text-[#047857] dark:text-[#6EE7B7]",
      actionText: "text-[#2E1065] dark:text-[#F3E8FF]",
    },
    sectionHeading: {
      text: "text-[#5B21B6] dark:text-[#DDD6FE]",
      arrow: "text-[#10B981] dark:text-[#6EE7B7]",
    },
    storeCard: {
      surfaces: [
        "bg-white/96 dark:bg-[#1E1533]/92 border-[#E1D4F7] dark:border-[#C4B5FD]/28 hover:bg-white dark:hover:bg-[#281C42]/96 hover:border-[#8B5CF6]/60 dark:hover:border-[#C4B5FD]/60",
        "bg-white/96 dark:bg-[#191D2E]/92 border-[#CBEBD9] dark:border-[#6EE7B7]/26 hover:bg-white dark:hover:bg-[#20273B]/96 hover:border-[#10B981]/55 dark:hover:border-[#6EE7B7]/55",
        "bg-white/96 dark:bg-[#26162B]/92 border-[#F6D0E4] dark:border-[#F9A8D4]/26 hover:bg-white dark:hover:bg-[#321D38]/96 hover:border-[#EC4899]/50 dark:hover:border-[#F9A8D4]/55",
      ],
      title: "text-[#2A1454] dark:text-[#FAF5FF]",
      domain: "text-[#6D28D9] dark:text-[#C4B5FD]",
      subtitle: "text-[#57496E] dark:text-[#CFC4E3]",
      focusRing:
        "focus-visible:ring-[#7C3AED] dark:focus-visible:ring-[#C4B5FD]",
      copyBtnDefault:
        "bg-gradient-to-r from-[#6D28D9] via-[#7C3AED] to-[#9333EA] dark:from-[#A78BFA] dark:via-[#C084FC] dark:to-[#D8B4FE] border-[#C4B5FD]/55 dark:border-[#EDE9FE]/65 text-white dark:text-[#1D0A38] font-semibold dark:font-bold shadow-[0_6px_18px_-4px_rgba(124,58,237,0.46)] dark:shadow-[0_6px_18px_-4px_rgba(167,139,250,0.46)] hover:from-[#5B21B6] hover:via-[#6D28D9] hover:to-[#7E22CE] dark:hover:from-[#C4B5FD] dark:hover:via-[#D8B4FE] dark:hover:to-[#EDE9FE]",
      copyBtnVisitFirst:
        "bg-[#F5F0FE] dark:bg-white/[0.08] border-[#DDD0F7] dark:border-[#C4B5FD]/28 text-[#5B21B6] dark:text-[#DDD6FE] font-semibold hover:bg-[#EBE2FD] dark:hover:bg-white/[0.15]",
      copyBtnCopied:
        "bg-[#059669] dark:bg-[#34D399] border-[#10B981] dark:border-[#6EE7B7] text-white dark:text-[#042F20] font-semibold",
      copyIconCopied: "text-[#A7F3D0] dark:text-[#042F20]",
      visitBtns: [
        "bg-gradient-to-r from-[#6D28D9] to-[#8B5CF6] border-[#C4B5FD]/45 text-white group-hover:from-[#5B21B6] group-hover:to-[#7C3AED] shadow-[0_3px_10px_-2px_rgba(109,40,217,0.36)]",
        "bg-gradient-to-r from-[#047857] to-[#10B981] border-[#6EE7B7]/45 text-white group-hover:from-[#065F46] group-hover:to-[#059669] shadow-[0_3px_10px_-2px_rgba(5,150,105,0.35)]",
      ],
      ordinalBadges: EASTER_ORDINAL_BADGES,
    },
    toast: {
      pill: "bg-[#4C1D95] text-[#FAF5FF] border border-[#DDD6FE]/45",
    },
    qrModal: {
      backdrop: "bg-[#1F1238]/62",
      sheet:
        "bg-white/98 dark:bg-[#1C1430]/96 border-[#E2D6F7] dark:border-[#C4B5FD]/30 text-[#2A1454] dark:text-[#FAF5FF]",
      grabHandle: "bg-[#D1C0F0] dark:bg-[#C4B5FD]/40",
      title: "text-[#2A1454] dark:text-[#FAF5FF]",
      subtitle: "text-[#5B4878] dark:text-[#D5C9EB]",
      closeBtn:
        "bg-[#F3ECFD] dark:bg-[#2D214A] text-[#5B21B6] dark:text-[#DDD6FE] hover:text-[#2A1454] dark:hover:text-white focus-visible:ring-[#7C3AED]",
      qrFrame: "bg-white border-[#E2D6F7]",
      domain: "text-[#6D28D9] dark:text-[#C4B5FD]",
      secondaryBtn:
        "bg-[#F3ECFD] dark:bg-[#2D214A] text-[#2A1454] dark:text-[#FAF5FF] hover:bg-[#E8DCFB] dark:hover:bg-[#3A2B5E]",
      primaryBtn:
        "bg-gradient-to-r from-[#6D28D9] to-[#8B5CF6] text-white hover:opacity-92",
      qrDarkColor: "#2E1065",
    },
  },

  "mother-day": {
    id: "mother-day",
    label: "Mother's Day",
    season: "May Luxury Gift Season",
    preferredMode: "light",
    themeColorLight: "#FDF7F5",
    themeColorDark: "#1E0F15",
    showWallpaper: false,
    backdrop: {
      base: "bg-[#FDF7F5] dark:bg-[#1D0F15]",
      gradient:
        "bg-[radial-gradient(ellipse_at_top,_#FFFDFC_0%,_#FBF0EC_52%,_#F5E5E3_100%)] dark:bg-[radial-gradient(ellipse_at_top,_#3D1B28_0%,_#241018_52%,_#14080D_100%)]",
      scrim: "bg-white/12 dark:bg-[#14080D]/28",
    },
    header: {
      domainPill:
        "bg-white/82 dark:bg-[#321621]/80 border-[#EBD1CA] dark:border-[#E5A99C]/28 hover:bg-white dark:hover:bg-[#431E2D]/90 focus-visible:ring-[#9D2C4D] dark:focus-visible:ring-[#F48FB1]",
      domainText: "text-[#6E263C] dark:text-[#FCE7EF]",
      actionBtn:
        "bg-white/82 dark:bg-[#321621]/80 border-[#EBD1CA] dark:border-[#E5A99C]/28 text-[#8C3B53] dark:text-[#F5C6D4] hover:text-[#5C1D30] dark:hover:text-white hover:bg-white dark:hover:bg-[#431E2D]/90 focus-visible:ring-[#9D2C4D] dark:focus-visible:ring-[#F48FB1]",
      sharedCheckIcon: "text-[#9D2C4D] dark:text-[#F48FB1]",
    },
    hero: {
      card: "bg-gradient-to-br from-[#6B243B]/96 via-[#8D3450]/95 to-[#B04B67]/94 border-[#F2CDBB]/65 shadow-[0_14px_32px_-8px_rgba(141,52,80,0.34)]",
      avatarRing:
        "bg-[#FFFBF9] border-[#F4D3C2] shadow-[0_0_16px_rgba(244,211,194,0.4)]",
      avatarFallbackText: "text-[#7A2842]",
      title: "text-[#FFFDFB] drop-shadow-[0_2px_6px_rgba(58,14,28,0.4)]",
      tagline: "text-[#FCE7EE]/92",
      eyebrowLabel: "MOTHER'S DAY GIFTS",
      eyebrowClass: "bg-[#FFF8F5] border-[#E7B9A6] text-[#7A2842] shadow-sm",
    },
    guide: {
      card: "bg-white/95 dark:bg-[#2B131D]/92 border-[#EED3CC] dark:border-[#E5A99C]/26 shadow-[0_8px_24px_-8px_rgba(141,52,80,0.10)]",
      icon: "text-[#3F7A68] dark:text-[#86C7B3]",
      heading: "text-[#471625] dark:text-[#FFF5F7]",
      subtitle: "text-[#784A58] dark:text-[#E5BDC9]",
      badgeVisitFirst:
        "bg-gradient-to-r from-[#8D3450] to-[#B84A69] border-[#F2CDBB]/50 text-white shadow-[0_2px_8px_rgba(141,52,80,0.28)]",
      badgeCopyFirst:
        "bg-[#BE3E63]/12 dark:bg-[#E8648B]/20 border-[#BE3E63]/32 text-[#8D3450] dark:text-[#FBCFE8]",
      visitFirstBadgeLabel: "CURATED GIFTS",
      desktopIconWrap:
        "bg-[#3F7A68]/12 dark:bg-[#5FA892]/20 text-[#2E5E4F] dark:text-[#A7DFCD]",
      actionText: "text-[#471625] dark:text-[#FCE7EE]",
    },
    sectionHeading: {
      text: "text-[#7A2842] dark:text-[#F5C6D4]",
      arrow: "text-[#C2855A] dark:text-[#ECC19C]",
    },
    storeCard: {
      surfaces: [
        "bg-white/96 dark:bg-[#28111B]/92 border-[#EED4CE] dark:border-[#E5A99C]/28 hover:bg-[#FFFDFC] dark:hover:bg-[#351724]/96 hover:border-[#BE3E63]/55 dark:hover:border-[#F48FB1]/55 shadow-[0_6px_20px_-8px_rgba(141,52,80,0.10)]",
      ],
      title: "text-[#471625] dark:text-[#FFF6F8]",
      domain: "text-[#9D2C4D] dark:text-[#F4A7BE]",
      subtitle: "text-[#6E4451] dark:text-[#DFBCC7]",
      focusRing:
        "focus-visible:ring-[#9D2C4D] dark:focus-visible:ring-[#F48FB1]",
      copyBtnDefault:
        "bg-gradient-to-r from-[#8C2644] via-[#B23659] to-[#CE4D70] dark:from-[#C94169] dark:via-[#E05880] dark:to-[#F0759A] border-[#F2CDBB]/55 dark:border-[#FBCFE8]/55 text-white font-semibold shadow-[0_6px_18px_-4px_rgba(157,44,77,0.48)] hover:from-[#701D36] hover:via-[#8C2644] hover:to-[#A83153] dark:hover:from-[#D94B75] dark:hover:via-[#EC678E] dark:hover:to-[#F589A9]",
      copyBtnVisitFirst:
        "bg-[#FDF2F0] dark:bg-white/[0.08] border-[#ECCBC4] dark:border-[#E5A99C]/28 text-[#7A2842] dark:text-[#F8CFD9] font-semibold hover:bg-[#F8E5E1] dark:hover:bg-white/[0.15]",
      copyBtnCopied:
        "bg-[#3F7A68] dark:bg-[#5FA892] border-[#3F7A68] dark:border-[#A7DFCD] text-white dark:text-[#0B241C] font-semibold",
      copyIconCopied: "text-[#C6EFE2] dark:text-[#0B241C]",
      visitBtns: [
        "bg-gradient-to-r from-[#8C2644] to-[#B84062] border-[#F2CDBB]/45 text-white group-hover:from-[#701D36] group-hover:to-[#962D4C] shadow-[0_3px_10px_-2px_rgba(140,38,68,0.36)]",
      ],
      ordinalBadges: MOTHER_DAY_ORDINAL_BADGES,
    },
    toast: {
      pill: "bg-[#6B243B] text-[#FFF6F8] border border-[#F2CDBB]/50",
    },
    qrModal: {
      backdrop: "bg-[#2C0E18]/64",
      sheet:
        "bg-[#FFFDFC]/98 dark:bg-[#26101A]/96 border-[#EED3CC] dark:border-[#E5A99C]/30 text-[#471625] dark:text-[#FFF5F7]",
      grabHandle: "bg-[#E2BEB5] dark:bg-[#E5A99C]/40",
      title: "text-[#471625] dark:text-[#FFF5F7]",
      subtitle: "text-[#784A58] dark:text-[#E5BDC9]",
      closeBtn:
        "bg-[#F9ECE8] dark:bg-[#3D1A28] text-[#7A2842] dark:text-[#F5C6D4] hover:text-[#471625] dark:hover:text-white focus-visible:ring-[#9D2C4D]",
      qrFrame: "bg-white border-[#EED3CC]",
      domain: "text-[#9D2C4D] dark:text-[#F4A7BE]",
      secondaryBtn:
        "bg-[#F9ECE8] dark:bg-[#3D1A28] text-[#471625] dark:text-[#FFF5F7] hover:bg-[#F2DFD9] dark:hover:bg-[#4F2234]",
      primaryBtn:
        "bg-gradient-to-r from-[#8C2644] to-[#B84062] text-white hover:opacity-92",
      qrDarkColor: "#471625",
    },
  },

  "father-day": {
    id: "father-day",
    label: "Father's Day",
    season: "June Tailored Gift Season",
    preferredMode: "dark",
    themeColorLight: "#F2F4F7",
    themeColorDark: "#0B121E",
    showWallpaper: false,
    backdrop: {
      base: "bg-[#F2F4F7] dark:bg-[#0B121E]",
      gradient:
        "bg-[radial-gradient(ellipse_at_top,_#FFFFFF_0%,_#EFF2F6_52%,_#E4E9F0_100%)] dark:bg-[radial-gradient(ellipse_at_top,_#1A2942_0%,_#0E1726_52%,_#070C14_100%)]",
      scrim: "bg-transparent dark:bg-[#070C14]/28",
    },
    header: {
      domainPill:
        "bg-white/85 dark:bg-[#152136]/84 border-[#CBD5E1] dark:border-[#D9822B]/32 hover:bg-white dark:hover:bg-[#1C2C47]/94 focus-visible:ring-[#1E3A5F] dark:focus-visible:ring-[#E5A254]",
      domainText: "text-[#162742] dark:text-[#E2E8F0]",
      actionBtn:
        "bg-white/85 dark:bg-[#152136]/84 border-[#CBD5E1] dark:border-[#D9822B]/32 text-[#334155] dark:text-[#CBD5E1] hover:text-[#0F172A] dark:hover:text-[#FBD39A] hover:bg-white dark:hover:bg-[#1C2C47]/94 focus-visible:ring-[#1E3A5F] dark:focus-visible:ring-[#E5A254]",
      sharedCheckIcon: "text-[#B45309] dark:text-[#F3B05C]",
    },
    hero: {
      card: "bg-gradient-to-br from-[#0F1A2C]/97 via-[#182944]/96 to-[#223552]/95 border-[#D98834]/62 shadow-[0_14px_34px_-8px_rgba(11,18,30,0.48),inset_0_1px_0_rgba(243,176,92,0.22)]",
      avatarRing:
        "bg-white border-[#E5A254] shadow-[0_0_16px_rgba(229,162,84,0.36)]",
      avatarFallbackText: "text-[#162742]",
      title: "text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.52)]",
      tagline: "text-[#CBD5E1]/92",
      eyebrowLabel: "FATHER'S DAY PICKS",
      eyebrowClass:
        "bg-[#121E33] border-[#E5A254]/80 text-[#FBD39A] shadow-[0_2px_10px_rgba(0,0,0,0.35)]",
    },
    guide: {
      card: "bg-white/96 dark:bg-[#121D30]/94 border-[#D6DEE8] dark:border-[#94A3B8]/22 shadow-[0_8px_24px_-8px_rgba(15,26,44,0.10)] dark:shadow-[0_12px_30px_-8px_rgba(0,0,0,0.62)]",
      icon: "text-[#B45309] dark:text-[#F3B05C]",
      heading: "text-[#101C2E] dark:text-[#F8FAFC]",
      subtitle: "text-[#475569] dark:text-[#94A3B8]",
      badgeVisitFirst:
        "bg-gradient-to-r from-[#B45309] to-[#D97706] border-[#F3B05C]/55 text-white shadow-[0_2px_8px_rgba(180,83,9,0.32)]",
      badgeCopyFirst:
        "bg-[#C2691A]/12 dark:bg-[#E59238]/20 border-[#C2691A]/35 dark:border-[#F3B05C]/45 text-[#9A5110] dark:text-[#FBD39A]",
      visitFirstBadgeLabel: "GIFT GUIDE",
      desktopIconWrap:
        "bg-[#1E3A5F]/12 dark:bg-[#60A5FA]/18 text-[#1E3A5F] dark:text-[#93C5FD]",
      actionText: "text-[#101C2E] dark:text-[#E2E8F0]",
    },
    sectionHeading: {
      text: "text-[#162742] dark:text-[#F3B05C]",
      arrow: "text-[#C2691A] dark:text-[#93C5FD]",
    },
    storeCard: {
      surfaces: [
        "bg-white/96 dark:bg-[#111C2E]/94 border-[#D5DDE8] dark:border-[#D98834]/30 hover:bg-white dark:hover:bg-[#17253C]/96 hover:border-[#C2691A]/60 dark:hover:border-[#F3B05C]/65",
      ],
      title: "text-[#101C2E] dark:text-[#F8FAFC]",
      domain: "text-[#9A5110] dark:text-[#F3B05C]",
      subtitle: "text-[#475569] dark:text-[#A8B6CA]",
      focusRing:
        "focus-visible:ring-[#C2691A] dark:focus-visible:ring-[#F3B05C]",
      copyBtnDefault:
        "bg-gradient-to-r from-[#13223A] via-[#1C3357] to-[#24416E] dark:from-[#C86D18] dark:via-[#E2892B] dark:to-[#F3A647] border-[#D98834]/60 dark:border-[#FBD39A]/65 text-white dark:text-[#0B1320] font-semibold dark:font-bold shadow-[0_6px_18px_-4px_rgba(19,34,58,0.44)] dark:shadow-[0_6px_20px_-4px_rgba(226,137,43,0.48)] hover:from-[#0E1A2D] hover:via-[#162845] hover:to-[#1D355A] dark:hover:from-[#DE7C20] dark:hover:via-[#F09A3A] dark:hover:to-[#F9BC68]",
      copyBtnVisitFirst:
        "bg-[#F1F5F9] dark:bg-white/[0.08] border-[#CBD5E1] dark:border-[#E5A254]/28 text-[#1E3A5F] dark:text-[#FBD39A] font-semibold hover:bg-[#E2E8F0] dark:hover:bg-white/[0.15]",
      copyBtnCopied:
        "bg-[#0F766E] dark:bg-[#2DD4BF] border-[#0D9488] dark:border-[#5EEAD4] text-white dark:text-[#042F2E] font-semibold",
      copyIconCopied: "text-[#99F6E4] dark:text-[#042F2E]",
      visitBtns: [
        "bg-gradient-to-r from-[#B45309] to-[#D97706] border-[#F3B05C]/45 text-white group-hover:from-[#92400E] group-hover:to-[#B45309] shadow-[0_3px_10px_-2px_rgba(180,83,9,0.4)]",
      ],
      ordinalBadges: FATHER_DAY_ORDINAL_BADGES,
    },
    toast: {
      pill: "bg-[#121E33] text-[#FBD39A] border border-[#E5A254]/45",
    },
    qrModal: {
      backdrop: "bg-[#070C14]/72",
      sheet:
        "bg-white/98 dark:bg-[#111C2E]/98 border-[#D6DEE8] dark:border-[#D98834]/36 text-[#101C2E] dark:text-[#F8FAFC]",
      grabHandle: "bg-[#CBD5E1] dark:bg-[#E5A254]/45",
      title: "text-[#101C2E] dark:text-[#FBD39A]",
      subtitle: "text-[#475569] dark:text-[#94A3B8]",
      closeBtn:
        "bg-[#F1F5F9] dark:bg-white/[0.08] text-[#475569] dark:text-[#CBD5E1] hover:text-[#101C2E] dark:hover:text-white focus-visible:ring-[#C2691A]",
      qrFrame: "bg-white border-[#D6DEE8] dark:border-[#E5A254]/60",
      domain: "text-[#9A5110] dark:text-[#F3B05C]",
      secondaryBtn:
        "bg-[#F1F5F9] dark:bg-white/[0.09] text-[#101C2E] dark:text-[#F8FAFC] hover:bg-[#E2E8F0] dark:hover:bg-white/[0.16]",
      primaryBtn:
        "bg-gradient-to-r from-[#C86D18] to-[#E2892B] text-white font-semibold hover:opacity-92",
      qrDarkColor: "#0F1A2C",
    },
  },

  "back-to-school": {
    id: "back-to-school",
    label: "Back to School",
    season: "August – September Campus",
    preferredMode: "light",
    themeColorLight: "#F5F8FD",
    themeColorDark: "#0B1322",
    showWallpaper: false,
    backdrop: {
      base: "bg-[#F5F8FD] dark:bg-[#0B1322]",
      gradient:
        "bg-[radial-gradient(ellipse_at_top_left,_#FFFFFF_0%,_#F0F5FC_50%,_#FDF9EE_100%)] dark:bg-[radial-gradient(ellipse_at_top,_#172B4D_0%,_#0D182C_50%,_#070D19_100%)]",
      scrim: "bg-transparent dark:bg-[#070D19]/26",
    },
    header: {
      domainPill:
        "bg-white/86 dark:bg-[#14233D]/84 border-[#C7D8F2] dark:border-[#60A5FA]/28 hover:bg-white dark:hover:bg-[#1B2F52]/92 focus-visible:ring-[#2563EB] dark:focus-visible:ring-[#FBBF24]",
      domainText: "text-[#17356E] dark:text-[#EFF6FF]",
      actionBtn:
        "bg-white/86 dark:bg-[#14233D]/84 border-[#C7D8F2] dark:border-[#60A5FA]/28 text-[#335085] dark:text-[#CBD5E1] hover:text-[#17356E] dark:hover:text-[#FDE68A] hover:bg-white dark:hover:bg-[#1B2F52]/92 focus-visible:ring-[#2563EB] dark:focus-visible:ring-[#FBBF24]",
      sharedCheckIcon: "text-[#2563EB] dark:text-[#FBBF24]",
    },
    hero: {
      card: "bg-gradient-to-br from-[#163673]/97 via-[#1D4796]/95 to-[#165C63]/95 border-[#FBBF24]/65 shadow-[0_14px_32px_-8px_rgba(29,78,216,0.34)]",
      avatarRing:
        "bg-white border-[#FDE047] shadow-[0_0_16px_rgba(253,224,71,0.38)]",
      avatarFallbackText: "text-[#1D4ED8]",
      title: "text-white drop-shadow-[0_2px_6px_rgba(12,26,64,0.42)]",
      tagline: "text-[#DBEAFE]/92",
      eyebrowLabel: "BACK TO SCHOOL",
      eyebrowClass:
        "bg-[#FEF3C7] border-[#F59E0B] text-[#1E3A8A] font-bold shadow-sm",
    },
    guide: {
      card: "bg-white/96 dark:bg-[#121F36]/94 border-[#CCDDF4] dark:border-[#60A5FA]/26 shadow-[0_8px_24px_-8px_rgba(29,78,216,0.10)]",
      icon: "text-[#2563EB] dark:text-[#FBBF24]",
      heading: "text-[#112447] dark:text-[#F8FAFC]",
      subtitle: "text-[#475B7D] dark:text-[#B6C7E0]",
      badgeVisitFirst:
        "bg-gradient-to-r from-[#1D4ED8] to-[#2563EB] border-[#93C5FD]/50 text-white shadow-[0_2px_8px_rgba(37,99,235,0.3)]",
      badgeCopyFirst:
        "bg-[#D97706]/12 dark:bg-[#F59E0B]/20 border-[#D97706]/36 text-[#92400E] dark:text-[#FDE68A]",
      visitFirstBadgeLabel: "CAMPUS DEALS",
      desktopIconWrap:
        "bg-[#2563EB]/12 dark:bg-[#3B82F6]/20 text-[#1D4ED8] dark:text-[#93C5FD]",
      actionText: "text-[#112447] dark:text-[#EFF6FF]",
    },
    sectionHeading: {
      text: "text-[#173A7A] dark:text-[#93C5FD]",
      arrow: "text-[#D97706] dark:text-[#FBBF24]",
    },
    storeCard: {
      surfaces: [
        "bg-white/97 dark:bg-[#101C33]/94 border-[#CADBF2] dark:border-[#60A5FA]/28 hover:bg-white dark:hover:bg-[#162745]/96 hover:border-[#2563EB]/60 dark:hover:border-[#FBBF24]/60 shadow-[0_6px_20px_-8px_rgba(29,78,216,0.10)]",
      ],
      title: "text-[#112447] dark:text-[#F8FAFC]",
      domain: "text-[#1D4ED8] dark:text-[#93C5FD]",
      subtitle: "text-[#465978] dark:text-[#B5C6DF]",
      focusRing:
        "focus-visible:ring-[#2563EB] dark:focus-visible:ring-[#FBBF24]",
      copyBtnDefault:
        "bg-gradient-to-r from-[#1D4ED8] via-[#2563EB] to-[#3B82F6] dark:from-[#D97706] dark:via-[#F59E0B] dark:to-[#FBBF24] border-[#60A5FA]/55 dark:border-[#FDE68A]/60 text-white dark:text-[#0B1424] font-semibold dark:font-bold shadow-[0_6px_18px_-4px_rgba(37,99,235,0.48)] dark:shadow-[0_6px_18px_-4px_rgba(245,158,11,0.46)] hover:from-[#1E40AF] hover:via-[#1D4ED8] hover:to-[#2563EB] dark:hover:from-[#F59E0B] dark:hover:via-[#FBBF24] dark:hover:to-[#FDE68A]",
      copyBtnVisitFirst:
        "bg-[#EFF5FE] dark:bg-white/[0.08] border-[#C7DBF7] dark:border-[#60A5FA]/28 text-[#1D4ED8] dark:text-[#BFDBFE] font-semibold hover:bg-[#E1EDFD] dark:hover:bg-white/[0.15]",
      copyBtnCopied:
        "bg-[#0F766E] dark:bg-[#14B8A6] border-[#0D9488] dark:border-[#5EEAD4] text-white dark:text-[#042F2E] font-semibold",
      copyIconCopied: "text-[#99F6E4] dark:text-[#042F2E]",
      visitBtns: [
        "bg-gradient-to-r from-[#1D4ED8] to-[#2563EB] border-[#93C5FD]/45 text-white group-hover:from-[#1E40AF] group-hover:to-[#1D4ED8] shadow-[0_3px_10px_-2px_rgba(37,99,235,0.38)]",
        "bg-gradient-to-r from-[#0F766E] to-[#0D9488] border-[#5EEAD4]/40 text-white group-hover:from-[#115E59] group-hover:to-[#0F766E] shadow-[0_3px_10px_-2px_rgba(15,118,110,0.38)]",
      ],
      ordinalBadges: BACK_TO_SCHOOL_ORDINAL_BADGES,
    },
    toast: {
      pill: "bg-[#17356E] text-white border border-[#FBBF24]/50",
    },
    qrModal: {
      backdrop: "bg-[#0B1322]/65",
      sheet:
        "bg-white/98 dark:bg-[#101C33]/96 border-[#CCDDF4] dark:border-[#60A5FA]/30 text-[#112447] dark:text-[#F8FAFC]",
      grabHandle: "bg-[#BBD0EE] dark:bg-[#60A5FA]/40",
      title: "text-[#112447] dark:text-[#F8FAFC]",
      subtitle: "text-[#475B7D] dark:text-[#B6C7E0]",
      closeBtn:
        "bg-[#EEF4FC] dark:bg-[#1A2D4F] text-[#1D4ED8] dark:text-[#CBD5E1] hover:text-[#112447] dark:hover:text-white focus-visible:ring-[#2563EB]",
      qrFrame: "bg-white border-[#CCDDF4]",
      domain: "text-[#1D4ED8] dark:text-[#93C5FD]",
      secondaryBtn:
        "bg-[#EEF4FC] dark:bg-[#1A2D4F] text-[#112447] dark:text-[#F8FAFC] hover:bg-[#E1ECFA] dark:hover:bg-[#233B66]",
      primaryBtn:
        "bg-gradient-to-r from-[#1D4ED8] to-[#2563EB] text-white hover:opacity-92",
      qrDarkColor: "#112447",
    },
  },

  "labor-day": {
    id: "labor-day",
    label: "Labor Day / End of Summer",
    season: "September Long Weekend",
    preferredMode: "light",
    themeColorLight: "#FCF7F1",
    themeColorDark: "#0A1921",
    showWallpaper: false,
    backdrop: {
      base: "bg-[#FCF7F1] dark:bg-[#0A1921]",
      gradient:
        "bg-[radial-gradient(ellipse_at_top_left,_#FFF3E6_0%,_#FAF6F0_48%,_#EAF4F7_100%)] dark:bg-[radial-gradient(ellipse_at_top,_#143847_0%,_#0C222D_50%,_#061218_100%)]",
      scrim: "bg-white/10 dark:bg-[#061218]/28",
    },
    header: {
      domainPill:
        "bg-white/82 dark:bg-[#122D3A]/82 border-[#E9D2BE] dark:border-[#F07148]/30 hover:bg-white dark:hover:bg-[#183C4D]/92 focus-visible:ring-[#DC5338] dark:focus-visible:ring-[#F59573]",
      domainText: "text-[#124554] dark:text-[#F0F9FB]",
      actionBtn:
        "bg-white/82 dark:bg-[#122D3A]/82 border-[#E9D2BE] dark:border-[#F07148]/30 text-[#235F70] dark:text-[#CFE8EE] hover:text-[#0E3642] dark:hover:text-white hover:bg-white dark:hover:bg-[#183C4D]/92 focus-visible:ring-[#DC5338] dark:focus-visible:ring-[#F59573]",
      sharedCheckIcon: "text-[#DC5338] dark:text-[#F59573]",
    },
    hero: {
      card: "bg-gradient-to-br from-[#0F3847]/97 via-[#185266]/95 to-[#8C3D34]/95 border-[#F5B971]/65 shadow-[0_14px_32px_-8px_rgba(15,56,71,0.36)]",
      avatarRing:
        "bg-[#FFFDF9] border-[#F8C872] shadow-[0_0_16px_rgba(248,200,114,0.38)]",
      avatarFallbackText: "text-[#0F3847]",
      title: "text-white drop-shadow-[0_2px_6px_rgba(8,28,36,0.42)]",
      tagline: "text-[#FBECE0]/92",
      eyebrowLabel: "LABOR DAY SALE",
      eyebrowClass:
        "bg-gradient-to-r from-[#DC5338] to-[#EA8038] border-[#FDE0A6]/70 text-white shadow-[0_2px_10px_rgba(220,83,56,0.36)]",
    },
    guide: {
      card: "bg-white/96 dark:bg-[#102631]/92 border-[#EBD5C3] dark:border-[#56CBE0]/24 shadow-[0_8px_24px_-8px_rgba(15,56,71,0.10)]",
      icon: "text-[#0E6476] dark:text-[#56CBE0]",
      heading: "text-[#0F2F3B] dark:text-[#F5FBFC]",
      subtitle: "text-[#4C6570] dark:text-[#B8D4DC]",
      badgeVisitFirst:
        "bg-gradient-to-r from-[#C24129] to-[#E66343] border-[#FDBA9F]/50 text-white shadow-[0_2px_8px_rgba(220,83,56,0.3)]",
      badgeCopyFirst:
        "bg-[#DC5338]/12 dark:bg-[#F07148]/20 border-[#DC5338]/34 text-[#B83B23] dark:text-[#FDBA9F]",
      visitFirstBadgeLabel: "WEEKEND DEALS",
      desktopIconWrap:
        "bg-[#0E6476]/12 dark:bg-[#22A8C2]/20 text-[#0B5566] dark:text-[#8BE0EE]",
      actionText: "text-[#0F2F3B] dark:text-[#E8F6F9]",
    },
    sectionHeading: {
      text: "text-[#104757] dark:text-[#F8C872]",
      arrow: "text-[#DC5338] dark:text-[#F59573]",
    },
    storeCard: {
      surfaces: [
        "bg-white/96 dark:bg-[#0F242F]/92 border-[#EBD6C5] dark:border-[#F07148]/28 hover:bg-[#FFFDFB] dark:hover:bg-[#153140]/96 hover:border-[#DC5338]/55 dark:hover:border-[#F59573]/60 shadow-[0_6px_20px_-8px_rgba(15,56,71,0.10)]",
      ],
      title: "text-[#0F2F3B] dark:text-[#F5FBFC]",
      domain: "text-[#B83B23] dark:text-[#F8B692]",
      subtitle: "text-[#4A626D] dark:text-[#B4CED6]",
      focusRing:
        "focus-visible:ring-[#DC5338] dark:focus-visible:ring-[#F59573]",
      copyBtnDefault:
        "bg-gradient-to-r from-[#B83B23] via-[#DC5338] to-[#EE6C4D] border-[#FDBA9F]/50 text-white font-semibold shadow-[0_6px_18px_-4px_rgba(220,83,56,0.48)] hover:from-[#9A2E1A] hover:via-[#B83B23] hover:to-[#DC5338]",
      copyBtnVisitFirst:
        "bg-[#FDF3EC] dark:bg-white/[0.08] border-[#EED0BC] dark:border-[#F07148]/28 text-[#B83B23] dark:text-[#FDBA9F] font-semibold hover:bg-[#F9E6D8] dark:hover:bg-white/[0.15]",
      copyBtnCopied:
        "bg-[#0E6476] dark:bg-[#22A8C2] border-[#0E6476] dark:border-[#8BE0EE] text-white dark:text-[#041F26] font-semibold",
      copyIconCopied: "text-[#A7E8F3] dark:text-[#041F26]",
      visitBtns: [
        "bg-gradient-to-r from-[#C24129] to-[#E66343] border-[#FDBA9F]/45 text-white group-hover:from-[#A3331E] group-hover:to-[#C8492E] shadow-[0_3px_10px_-2px_rgba(220,83,56,0.38)]",
        "bg-gradient-to-r from-[#0E5666] to-[#147487] border-[#8BE0EE]/40 text-white group-hover:from-[#0A414D] group-hover:to-[#0E5D6D] shadow-[0_3px_10px_-2px_rgba(14,100,118,0.38)]",
      ],
      ordinalBadges: LABOR_DAY_ORDINAL_BADGES,
    },
    toast: {
      pill: "bg-[#0F3847] text-[#FFF8F2] border border-[#F8C872]/45",
    },
    qrModal: {
      backdrop: "bg-[#081A22]/66",
      sheet:
        "bg-[#FFFDFB]/98 dark:bg-[#0E222C]/96 border-[#EBD5C3] dark:border-[#56CBE0]/28 text-[#0F2F3B] dark:text-[#F5FBFC]",
      grabHandle: "bg-[#DBC1AE] dark:bg-[#56CBE0]/40",
      title: "text-[#0F2F3B] dark:text-[#F5FBFC]",
      subtitle: "text-[#4C6570] dark:text-[#B8D4DC]",
      closeBtn:
        "bg-[#F7ECE3] dark:bg-[#173645] text-[#0E5666] dark:text-[#CFE8EE] hover:text-[#0F2F3B] dark:hover:text-white focus-visible:ring-[#DC5338]",
      qrFrame: "bg-white border-[#EBD5C3]",
      domain: "text-[#B83B23] dark:text-[#F8B692]",
      secondaryBtn:
        "bg-[#F7ECE3] dark:bg-[#173645] text-[#0F2F3B] dark:text-[#F5FBFC] hover:bg-[#EFE0D3] dark:hover:bg-[#20485C]",
      primaryBtn:
        "bg-gradient-to-r from-[#C24129] to-[#E66343] text-white hover:opacity-92",
      qrDarkColor: "#0F2F3B",
    },
  },

  "cyber-monday": {
    id: "cyber-monday",
    label: "Cyber Monday",
    season: "Cyber Week Tech & Online Deals",
    preferredMode: "dark",
    themeColorLight: "#F2F6FF",
    themeColorDark: "#050816",
    showWallpaper: false,
    backdrop: {
      base: "bg-[#F2F6FF] dark:bg-[#050816]",
      gradient:
        "bg-[radial-gradient(ellipse_at_top,_#FFFFFF_0%,_#EEF3FF_52%,_#E6ECFD_100%)] dark:bg-[radial-gradient(ellipse_at_top,_#141D4F_0%,_#090E29_50%,_#040612_100%)]",
      scrim: "bg-transparent dark:bg-[#040612]/26",
    },
    header: {
      domainPill:
        "bg-white/86 dark:bg-[#0F1738]/84 border-[#C7D2FE] dark:border-[#22D3EE]/32 hover:bg-white dark:hover:bg-[#16214F]/94 focus-visible:ring-[#4F46E5] dark:focus-visible:ring-[#22D3EE]",
      domainText: "text-[#1E1B4B] dark:text-[#E0F2FE]",
      actionBtn:
        "bg-white/86 dark:bg-[#0F1738]/84 border-[#C7D2FE] dark:border-[#22D3EE]/32 text-[#3730A3] dark:text-[#BAE6FD] hover:text-[#1E1B4B] dark:hover:text-[#67E8F9] hover:bg-white dark:hover:bg-[#16214F]/94 focus-visible:ring-[#4F46E5] dark:focus-visible:ring-[#22D3EE]",
      sharedCheckIcon: "text-[#0891B2] dark:text-[#22D3EE]",
    },
    hero: {
      card: "bg-gradient-to-br from-[#0A102E]/97 via-[#141D52]/96 to-[#231654]/96 border-[#22D3EE]/68 shadow-[0_0_32px_-6px_rgba(34,211,238,0.35),inset_0_1px_0_rgba(103,232,249,0.28)]",
      avatarRing:
        "bg-white border-[#67E8F9] shadow-[0_0_18px_rgba(34,211,238,0.48)]",
      avatarFallbackText: "text-[#1E1B4B]",
      title: "text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.58)]",
      tagline: "text-[#CBD5E1]",
      eyebrowLabel: "CYBER MONDAY DEALS",
      eyebrowClass:
        "bg-gradient-to-r from-[#06B6D4] via-[#3B82F6] to-[#8B5CF6] border-[#A5F3FC]/70 text-white font-bold shadow-[0_0_16px_rgba(34,211,238,0.45)]",
    },
    guide: {
      card: "bg-white/96 dark:bg-[#0C1330]/94 border-[#CFD9FB] dark:border-[#22D3EE]/26 shadow-[0_8px_24px_-8px_rgba(79,70,229,0.12)] dark:shadow-[0_12px_30px_-8px_rgba(0,0,0,0.7)]",
      icon: "text-[#0891B2] dark:text-[#22D3EE]",
      heading: "text-[#0F172A] dark:text-[#F8FAFC]",
      subtitle: "text-[#475569] dark:text-[#A5B4CE]",
      badgeVisitFirst:
        "bg-gradient-to-r from-[#0891B2] via-[#4F46E5] to-[#7C3AED] border-[#A5F3FC]/40 text-white font-bold shadow-[0_0_14px_rgba(79,70,229,0.38)]",
      badgeCopyFirst:
        "bg-[#0891B2]/12 dark:bg-[#06B6D4]/20 border-[#0891B2]/35 dark:border-[#22D3EE]/50 text-[#0E7490] dark:text-[#67E8F9]",
      visitFirstBadgeLabel: "CYBER DEALS",
      desktopIconWrap:
        "bg-[#4F46E5]/12 dark:bg-[#22D3EE]/18 text-[#4338CA] dark:text-[#67E8F9]",
      actionText: "text-[#0F172A] dark:text-[#F1F5F9]",
    },
    sectionHeading: {
      text: "text-[#312E81] dark:text-[#67E8F9]",
      arrow: "text-[#0891B2] dark:text-[#A78BFA]",
    },
    storeCard: {
      surfaces: [
        "bg-white/97 dark:bg-[#0B112B]/95 border-[#BEEAF5] dark:border-[#22D3EE]/42 hover:bg-white dark:hover:bg-[#111A3F]/98 hover:border-[#0891B2] dark:hover:border-[#67E8F9]/85",
        "bg-white/97 dark:bg-[#0D112E]/95 border-[#C7D2FE] dark:border-[#818CF8]/42 hover:bg-white dark:hover:bg-[#141A45]/98 hover:border-[#4F46E5] dark:hover:border-[#A5B4FC]/85",
      ],
      title: "text-[#0F172A] dark:text-[#F8FAFC]",
      domain: "text-[#4338CA] dark:text-[#67E8F9]",
      subtitle: "text-[#475569] dark:text-[#A5B4CE]",
      focusRing:
        "focus-visible:ring-[#4F46E5] dark:focus-visible:ring-[#22D3EE]",
      copyBtnDefault:
        "bg-gradient-to-r from-[#4338CA] via-[#2563EB] to-[#0891B2] dark:from-[#06B6D4] dark:via-[#22D3EE] dark:to-[#67E8F9] border-[#67E8F9]/55 dark:border-[#CFFAFE]/75 text-white dark:text-[#041423] font-semibold dark:font-bold shadow-[0_6px_18px_-4px_rgba(37,99,235,0.48)] dark:shadow-[0_0_22px_-3px_rgba(34,211,238,0.58)] hover:from-[#3730A3] hover:via-[#1D4ED8] hover:to-[#0E7490] dark:hover:from-[#22D3EE] dark:hover:via-[#67E8F9] dark:hover:to-[#A5F3FC]",
      copyBtnVisitFirst:
        "bg-[#EEF4FF] dark:bg-[#22D3EE]/[0.11] border-[#C7D2FE] dark:border-[#22D3EE]/35 text-[#3730A3] dark:text-[#67E8F9] font-semibold hover:bg-[#E0E7FF] dark:hover:bg-[#22D3EE]/[0.20]",
      copyBtnCopied:
        "bg-[#7C3AED] dark:bg-[#A855F7] border-[#8B5CF6] dark:border-[#D8B4FE] text-white font-semibold",
      copyIconCopied: "text-[#EDE9FE] dark:text-white",
      visitBtns: [
        "bg-gradient-to-r from-[#4338CA] to-[#0891B2] dark:from-[#0E7490] dark:to-[#06B6D4] border-[#67E8F9]/55 text-white group-hover:opacity-92 shadow-[0_3px_12px_-2px_rgba(6,182,212,0.42)]",
        "bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] border-[#A78BFA]/55 text-white group-hover:opacity-92 shadow-[0_3px_12px_-2px_rgba(124,58,237,0.42)]",
      ],
      ordinalBadges: CYBER_MONDAY_ORDINAL_BADGES,
    },
    toast: {
      pill: "bg-[#0B112B] text-[#67E8F9] border border-[#22D3EE]/50 shadow-[0_8px_24px_rgba(0,0,0,0.5)]",
    },
    qrModal: {
      backdrop: "bg-[#050816]/76",
      sheet:
        "bg-white/98 dark:bg-[#0B112B]/98 border-[#CFD9FB] dark:border-[#22D3EE]/38 text-[#0F172A] dark:text-[#F8FAFC]",
      grabHandle: "bg-[#C7D2FE] dark:bg-[#22D3EE]/45",
      title: "text-[#0F172A] dark:text-[#67E8F9]",
      subtitle: "text-[#475569] dark:text-[#A5B4CE]",
      closeBtn:
        "bg-[#EEF3FF] dark:bg-white/[0.08] text-[#3730A3] dark:text-[#BAE6FD] hover:text-[#0F172A] dark:hover:text-white focus-visible:ring-[#4F46E5]",
      qrFrame: "bg-white border-[#C7D2FE] dark:border-[#22D3EE]/65",
      domain: "text-[#4338CA] dark:text-[#67E8F9]",
      secondaryBtn:
        "bg-[#EEF3FF] dark:bg-white/[0.09] text-[#0F172A] dark:text-[#F8FAFC] hover:bg-[#E0E7FF] dark:hover:bg-white/[0.16]",
      primaryBtn:
        "bg-gradient-to-r from-[#06B6D4] to-[#4F46E5] text-white font-semibold hover:opacity-92",
      qrDarkColor: "#0A102E",
    },
  },

  "prime-day": {
    id: "prime-day",
    label: "Prime Day",
    season: "July & October Big Deal Days",
    preferredMode: "dark",
    themeColorLight: "#F2F8FD",
    themeColorDark: "#071426",
    showWallpaper: false,
    backdrop: {
      base: "bg-[#F2F8FD] dark:bg-[#071426]",
      gradient:
        "bg-[radial-gradient(ellipse_at_top,_#FFFFFF_0%,_#ECF5FC_52%,_#E2EFF9_100%)] dark:bg-[radial-gradient(ellipse_at_top,_#0E345E_0%,_#091E38_50%,_#05101F_100%)]",
      scrim: "bg-transparent dark:bg-[#05101F]/26",
    },
    header: {
      domainPill:
        "bg-white/86 dark:bg-[#0E2440]/84 border-[#BFE0F7] dark:border-[#38BDF8]/32 hover:bg-white dark:hover:bg-[#143157]/92 focus-visible:ring-[#0284C7] dark:focus-visible:ring-[#38BDF8]",
      domainText: "text-[#0D2B4E] dark:text-[#E0F2FE]",
      actionBtn:
        "bg-white/86 dark:bg-[#0E2440]/84 border-[#BFE0F7] dark:border-[#38BDF8]/32 text-[#0F426E] dark:text-[#BAE6FD] hover:text-[#08223D] dark:hover:text-[#FDE68A] hover:bg-white dark:hover:bg-[#143157]/92 focus-visible:ring-[#0284C7] dark:focus-visible:ring-[#38BDF8]",
      sharedCheckIcon: "text-[#0284C7] dark:text-[#38BDF8]",
    },
    hero: {
      card: "bg-gradient-to-br from-[#091E38]/97 via-[#0D325E]/96 to-[#0B4B7D]/95 border-[#38BDF8]/65 shadow-[0_14px_34px_-8px_rgba(0,168,225,0.36),inset_0_1px_0_rgba(125,211,252,0.28)]",
      avatarRing:
        "bg-white border-[#FFAD1F] shadow-[0_0_18px_rgba(255,173,31,0.42)]",
      avatarFallbackText: "text-[#0B2A4D]",
      title: "text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)]",
      tagline: "text-[#DBEAFE]/92",
      eyebrowLabel: "PRIME DAY • BIG DEALS",
      eyebrowClass:
        "bg-gradient-to-r from-[#00A8E1] to-[#38BDF8] border-[#BAE6FD]/80 text-[#04182B] font-bold shadow-[0_2px_12px_rgba(0,168,225,0.45)]",
    },
    guide: {
      card: "bg-white/96 dark:bg-[#0B203B]/94 border-[#C3DFF5] dark:border-[#38BDF8]/26 shadow-[0_8px_24px_-8px_rgba(11,42,77,0.12)] dark:shadow-[0_12px_30px_-8px_rgba(0,0,0,0.65)]",
      icon: "text-[#0284C7] dark:text-[#38BDF8]",
      heading: "text-[#0B223D] dark:text-[#F8FAFC]",
      subtitle: "text-[#46617D] dark:text-[#B0CAE3]",
      badgeVisitFirst:
        "bg-gradient-to-r from-[#D97706] to-[#F59E0B] border-[#FDE68A]/60 text-[#08172B] font-bold shadow-[0_2px_10px_rgba(245,158,11,0.35)]",
      badgeCopyFirst:
        "bg-[#0284C7]/12 dark:bg-[#00A8E1]/20 border-[#0284C7]/35 dark:border-[#38BDF8]/48 text-[#0369A1] dark:text-[#7DD3FC]",
      visitFirstBadgeLabel: "PRIME DEALS",
      desktopIconWrap:
        "bg-[#0284C7]/12 dark:bg-[#00A8E1]/20 text-[#0369A1] dark:text-[#7DD3FC]",
      actionText: "text-[#0B223D] dark:text-[#F0F7FF]",
    },
    sectionHeading: {
      text: "text-[#0B3561] dark:text-[#7DD3FC]",
      arrow: "text-[#EA8A00] dark:text-[#FFAD1F]",
    },
    storeCard: {
      surfaces: [
        "bg-white/97 dark:bg-[#0A1D36]/94 border-[#C2DFF5] dark:border-[#38BDF8]/34 hover:bg-white dark:hover:bg-[#10294A]/96 hover:border-[#0284C7]/65 dark:hover:border-[#38BDF8]/75 shadow-[0_6px_20px_-8px_rgba(11,42,77,0.10)]",
      ],
      title: "text-[#0B223D] dark:text-[#F8FAFC]",
      domain: "text-[#0369A1] dark:text-[#7DD3FC]",
      subtitle: "text-[#455F7A] dark:text-[#B0C8E0]",
      focusRing:
        "focus-visible:ring-[#0284C7] dark:focus-visible:ring-[#38BDF8]",
      copyBtnDefault:
        "bg-gradient-to-r from-[#E08200] via-[#F59E0B] to-[#FFB52E] border-[#FDE68A]/70 text-[#08172B] font-bold shadow-[0_6px_20px_-4px_rgba(245,158,11,0.52)] hover:from-[#CC7400] hover:via-[#E88F00] hover:to-[#FFA812]",
      copyBtnVisitFirst:
        "bg-[#EDF6FD] dark:bg-[#38BDF8]/[0.12] border-[#BFE0F7] dark:border-[#38BDF8]/32 text-[#0369A1] dark:text-[#7DD3FC] font-semibold hover:bg-[#DEF0FC] dark:hover:bg-[#38BDF8]/[0.20]",
      copyBtnCopied:
        "bg-[#0284C7] dark:bg-[#38BDF8] border-[#0EA5E9] dark:border-[#BAE6FD] text-white dark:text-[#04182B] font-semibold",
      copyIconCopied: "text-[#E0F2FE] dark:text-[#04182B]",
      visitBtns: [
        "bg-gradient-to-r from-[#E08200] to-[#F59E0B] border-[#FDE68A]/55 text-[#08172B] font-bold group-hover:from-[#CC7400] group-hover:to-[#E88F00] shadow-[0_3px_10px_-2px_rgba(245,158,11,0.42)]",
      ],
      ordinalBadges: PRIME_DAY_ORDINAL_BADGES,
    },
    toast: {
      pill: "bg-[#091E38] text-[#FDE68A] border border-[#38BDF8]/50",
    },
    qrModal: {
      backdrop: "bg-[#05101F]/74",
      sheet:
        "bg-white/98 dark:bg-[#0A1D36]/98 border-[#C3DFF5] dark:border-[#38BDF8]/35 text-[#0B223D] dark:text-[#F8FAFC]",
      grabHandle: "bg-[#B5D6F0] dark:bg-[#38BDF8]/45",
      title: "text-[#0B223D] dark:text-[#F8FAFC]",
      subtitle: "text-[#46617D] dark:text-[#B0CAE3]",
      closeBtn:
        "bg-[#EDF6FD] dark:bg-[#132E52] text-[#0369A1] dark:text-[#BAE6FD] hover:text-[#0B223D] dark:hover:text-white focus-visible:ring-[#0284C7]",
      qrFrame: "bg-white border-[#C3DFF5] dark:border-[#38BDF8]/60",
      domain: "text-[#0369A1] dark:text-[#7DD3FC]",
      secondaryBtn:
        "bg-[#EDF6FD] dark:bg-[#132E52] text-[#0B223D] dark:text-[#F8FAFC] hover:bg-[#DFEFFB] dark:hover:bg-[#1A3D6B]",
      primaryBtn:
        "bg-gradient-to-r from-[#E08200] to-[#F59E0B] text-[#08172B] font-bold hover:opacity-92",
      qrDarkColor: "#091E38",
    },
  },

  "super-bowl": {
    id: "super-bowl",
    label: "Super Bowl / Game Day",
    season: "February Championship Event",
    preferredMode: "dark",
    themeColorLight: "#F3F6F4",
    themeColorDark: "#07110D",
    showWallpaper: false,
    backdrop: {
      base: "bg-[#F3F6F4] dark:bg-[#07110D]",
      gradient:
        "bg-[radial-gradient(ellipse_at_top,_#FFFFFF_0%,_#EFF5F1_52%,_#E5EEE8_100%)] dark:bg-[radial-gradient(ellipse_at_top,_#143828_0%,_#0B1A15_50%,_#060B0E_100%)]",
      scrim: "bg-transparent dark:bg-[#060B0E]/28",
    },
    header: {
      domainPill:
        "bg-white/86 dark:bg-[#11241C]/84 border-[#C4DACB] dark:border-[#FACC15]/30 hover:bg-white dark:hover:bg-[#183328]/92 focus-visible:ring-[#15803D] dark:focus-visible:ring-[#FACC15]",
      domainText: "text-[#123322] dark:text-[#F1F5F9]",
      actionBtn:
        "bg-white/86 dark:bg-[#11241C]/84 border-[#C4DACB] dark:border-[#FACC15]/30 text-[#1E4D35] dark:text-[#CBD5E1] hover:text-[#0E291B] dark:hover:text-[#FDE047] hover:bg-white dark:hover:bg-[#183328]/92 focus-visible:ring-[#15803D] dark:focus-visible:ring-[#FACC15]",
      sharedCheckIcon: "text-[#15803D] dark:text-[#4ADE80]",
    },
    hero: {
      card: "bg-gradient-to-br from-[#0B1712]/97 via-[#122D21]/96 to-[#1A2636]/96 border-[#EAB308]/68 shadow-[0_14px_34px_-8px_rgba(16,185,129,0.28),inset_0_1px_0_rgba(250,204,21,0.28)]",
      avatarRing:
        "bg-white border-[#FACC15] shadow-[0_0_18px_rgba(250,204,21,0.42)]",
      avatarFallbackText: "text-[#14532D]",
      title: "text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.58)]",
      tagline: "text-[#E2E8F0]/92",
      eyebrowLabel: "GAME DAY • CHAMPIONSHIP DEALS",
      eyebrowClass:
        "bg-gradient-to-r from-[#CA8A04] via-[#EAB308] to-[#FACC15] border-[#FEF08A]/75 text-[#0A140F] font-bold shadow-[0_2px_12px_rgba(234,179,8,0.42)]",
    },
    guide: {
      card: "bg-white/96 dark:bg-[#0E1E17]/94 border-[#C9DED0] dark:border-[#4ADE80]/24 shadow-[0_8px_24px_-8px_rgba(20,83,45,0.10)] dark:shadow-[0_12px_30px_-8px_rgba(0,0,0,0.65)]",
      icon: "text-[#15803D] dark:text-[#4ADE80]",
      heading: "text-[#0F261A] dark:text-[#F8FAFC]",
      subtitle: "text-[#425B4E] dark:text-[#B4C8BE]",
      badgeVisitFirst:
        "bg-gradient-to-r from-[#14532D] to-[#16A34A] border-[#86EFAC]/50 text-white font-bold shadow-[0_2px_10px_rgba(22,163,74,0.35)]",
      badgeCopyFirst:
        "bg-[#CA8A04]/12 dark:bg-[#EAB308]/20 border-[#CA8A04]/38 dark:border-[#FACC15]/48 text-[#854D0E] dark:text-[#FDE047]",
      visitFirstBadgeLabel: "GAME DAY PICKS",
      desktopIconWrap:
        "bg-[#15803D]/12 dark:bg-[#22C55E]/20 text-[#14532D] dark:text-[#86EFAC]",
      actionText: "text-[#0F261A] dark:text-[#ECFDF5]",
    },
    sectionHeading: {
      text: "text-[#14532D] dark:text-[#FDE047]",
      arrow: "text-[#CA8A04] dark:text-[#4ADE80]",
    },
    storeCard: {
      surfaces: [
        "bg-white/97 dark:bg-[#0D1C16]/94 border-[#C8DDD0] dark:border-[#4ADE80]/28 hover:bg-white dark:hover:bg-[#132920]/96 hover:border-[#15803D]/65 dark:hover:border-[#FACC15]/65 shadow-[0_6px_20px_-8px_rgba(20,83,45,0.10)]",
      ],
      title: "text-[#0F261A] dark:text-[#F8FAFC]",
      domain: "text-[#15803D] dark:text-[#86EFAC]",
      subtitle: "text-[#425B4E] dark:text-[#B0C4BA]",
      focusRing:
        "focus-visible:ring-[#15803D] dark:focus-visible:ring-[#FACC15]",
      copyBtnDefault:
        "bg-gradient-to-r from-[#14532D] via-[#15803D] to-[#16A34A] dark:from-[#CA8A04] dark:via-[#EAB308] dark:to-[#FACC15] border-[#4ADE80]/45 dark:border-[#FEF08A]/70 text-white dark:text-[#09140E] font-semibold dark:font-bold shadow-[0_6px_18px_-4px_rgba(21,128,61,0.48)] dark:shadow-[0_6px_22px_-4px_rgba(234,179,8,0.52)] hover:from-[#0F3F22] hover:via-[#14532D] hover:to-[#15803D] dark:hover:from-[#EAB308] dark:hover:via-[#FACC15] dark:hover:to-[#FEF08A]",
      copyBtnVisitFirst:
        "bg-[#EEF6F0] dark:bg-white/[0.08] border-[#C5DEC9] dark:border-[#FACC15]/28 text-[#14532D] dark:text-[#FDE047] font-semibold hover:bg-[#E1EFE5] dark:hover:bg-white/[0.15]",
      copyBtnCopied:
        "bg-[#0F172A] dark:bg-[#4ADE80] border-[#334155] dark:border-[#86EFAC] text-[#FDE047] dark:text-[#052E16] font-semibold",
      copyIconCopied: "text-[#FDE047] dark:text-[#052E16]",
      visitBtns: [
        "bg-gradient-to-r from-[#14532D] to-[#16A34A] dark:from-[#CA8A04] dark:to-[#EAB308] border-[#86EFAC]/45 dark:border-[#FEF08A]/55 text-white dark:text-[#09140E] font-bold group-hover:opacity-92 shadow-[0_3px_10px_-2px_rgba(22,163,74,0.4)]",
      ],
      ordinalBadges: SUPER_BOWL_ORDINAL_BADGES,
    },
    toast: {
      pill: "bg-[#0E241A] text-[#FDE047] border border-[#FACC15]/45",
    },
    qrModal: {
      backdrop: "bg-[#060E0B]/74",
      sheet:
        "bg-white/98 dark:bg-[#0D1C16]/98 border-[#C9DED0] dark:border-[#FACC15]/32 text-[#0F261A] dark:text-[#F8FAFC]",
      grabHandle: "bg-[#B7D1C0] dark:bg-[#FACC15]/45",
      title: "text-[#0F261A] dark:text-[#FDE047]",
      subtitle: "text-[#425B4E] dark:text-[#B4C8BE]",
      closeBtn:
        "bg-[#EDF5F0] dark:bg-[#163025] text-[#14532D] dark:text-[#CBD5E1] hover:text-[#0F261A] dark:hover:text-white focus-visible:ring-[#15803D]",
      qrFrame: "bg-white border-[#C9DED0] dark:border-[#FACC15]/60",
      domain: "text-[#15803D] dark:text-[#86EFAC]",
      secondaryBtn:
        "bg-[#EDF5F0] dark:bg-[#163025] text-[#0F261A] dark:text-[#F8FAFC] hover:bg-[#E0ECE4] dark:hover:bg-[#1E4233]",
      primaryBtn:
        "bg-gradient-to-r from-[#15803D] to-[#16A34A] dark:from-[#CA8A04] dark:to-[#EAB308] text-white dark:text-[#09140E] font-bold hover:opacity-92",
      qrDarkColor: "#0D2117",
    },
  },
};

const THEME_KEY_ALIASES: Record<string, ThemeTemplateId> = {
  // Default / turn off
  default: "default",
  off: "default",
  none: "default",
  mint: "default",
  classic: "default",
  normal: "default",
  standard: "default",

  // Halloween (October)
  halloween: "halloween",
  spooky: "halloween",
  october: "halloween",
  trickortreat: "halloween",
  pumpkin: "halloween",

  // Thanksgiving & Fall Harvest (November)
  thanksgiving: "thanksgiving",
  fall: "thanksgiving",
  autumn: "thanksgiving",
  harvest: "thanksgiving",
  fallharvest: "thanksgiving",
  november: "thanksgiving",

  // 4th of July / Independence Day
  july4: "july4",
  "4thofjuly": "july4",
  fourthofjuly: "july4",
  july4th: "july4",
  independenceday: "july4",
  summersale: "july4",
  summer: "july4",
  usa: "july4",
  patriotic: "july4",
  memorialday: "july4",

  // Black Friday
  blackfriday: "black-friday",
  bfcm: "black-friday",
  cyberweek: "black-friday",
  bf: "black-friday",

  // Christmas & Holiday Season (December)
  christmas: "christmas",
  xmas: "christmas",
  holiday: "christmas",
  holidays: "christmas",
  winter: "christmas",

  // Valentine's Day (February)
  valentine: "valentine",
  valentines: "valentine",
  valentinesday: "valentine",
  love: "valentine",

  // Flash Sale / Promo Drops
  flashsale: "flash-sale",
  flash: "flash-sale",
  sale: "flash-sale",
  deals: "flash-sale",
  hotdeals: "flash-sale",
  promo: "flash-sale",
  clearance: "flash-sale",
  lightning: "flash-sale",

  // New Year (January)
  newyear: "new-year",
  newyears: "new-year",
  newyearseve: "new-year",
  newyearsday: "new-year",
  happynewyear: "new-year",
  nye: "new-year",
  nyd: "new-year",
  january: "new-year",

  // Easter & Spring (March - April)
  easter: "easter",
  eastersunday: "easter",
  spring: "easter",
  springsale: "easter",
  bunny: "easter",
  pastel: "easter",

  // Mother's Day (May)
  motherday: "mother-day",
  mothersday: "mother-day",
  mothers: "mother-day",
  mom: "mother-day",
  moms: "mother-day",
  mama: "mother-day",

  // Father's Day (June)
  fatherday: "father-day",
  fathersday: "father-day",
  fathers: "father-day",
  dad: "father-day",
  dads: "father-day",
  papa: "father-day",

  // Back to School (August - September)
  backtoschool: "back-to-school",
  bts: "back-to-school",
  school: "back-to-school",
  campus: "back-to-school",
  college: "back-to-school",
  student: "back-to-school",
  study: "back-to-school",
  august: "back-to-school",

  // Labor Day (September)
  laborday: "labor-day",
  labordaysale: "labor-day",
  endofsummer: "labor-day",
  longweekend: "labor-day",
  september: "labor-day",

  // Cyber Monday (November / December)
  cybermonday: "cyber-monday",
  cyber: "cyber-monday",
  cm: "cyber-monday",
  cyberdeals: "cyber-monday",
  techsale: "cyber-monday",

  // Prime Day (July / October)
  primeday: "prime-day",
  prime: "prime-day",
  primedeals: "prime-day",
  bigdealdays: "prime-day",
  amazonprime: "prime-day",

  // Super Bowl / Game Day (February)
  superbowl: "super-bowl",
  gameday: "super-bowl",
  football: "super-bowl",
  biggame: "super-bowl",
  tailgate: "super-bowl",
  nfl: "super-bowl",
  sb: "super-bowl",
};

/**
 * Parses a raw theme key string (from Google Sheet Row 1 Col 3 or URL query `?theme=`).
 * Case-insensitive and tolerant of spaces, hyphens, underscores, and apostrophes.
 * Returns `null` if blank or unrecognized.
 */
export function parseThemeTemplateKey(
  raw: string | null | undefined,
): ThemeTemplateId | null {
  if (!raw) return null;
  const normalized = raw
    .trim()
    .toLowerCase()
    .replace(/['"`]/g, "")
    .replace(/[^a-z0-9]+/g, "");
  if (!normalized) return null;
  return THEME_KEY_ALIASES[normalized] ?? null;
}

/**
 * Resolves a raw theme key string to a guaranteed valid ThemeTemplateId,
 * falling back to `"default"`.
 */
export function resolveThemeTemplateId(
  raw: string | null | undefined,
): ThemeTemplateId {
  return parseThemeTemplateKey(raw) ?? "default";
}

export function getThemeTemplateConfig(
  themeId: ThemeTemplateId | string | null | undefined,
): ThemeTemplateConfig {
  const resolved = resolveThemeTemplateId(themeId);
  return THEME_TEMPLATES[resolved];
}

export const GLOBAL_COLOR_MODE_STORAGE_KEY = "yourlink-theme";

export function getThemeColorModeStorageKey(themeId: ThemeTemplateId): string {
  return themeId === "default"
    ? GLOBAL_COLOR_MODE_STORAGE_KEY
    : `${GLOBAL_COLOR_MODE_STORAGE_KEY}:${themeId}`;
}

export function getThemeColorModeSupport(
  themeId: ThemeTemplateId | string | null | undefined,
): ThemeColorModeSupport {
  const resolved = resolveThemeTemplateId(themeId);
  return THEME_COLOR_MODE_CONFIG[resolved] ?? "both";
}

export function isThemeModeToggleable(
  themeId: ThemeTemplateId | string | null | undefined,
): boolean {
  return getThemeColorModeSupport(themeId) === "both";
}

/**
 * Generates a minimal inline pre-paint script so the page opens immediately in the
 * theme's configured color mode:
 * - If `THEME_COLOR_MODE_CONFIG[themeId]` is `"dark"` or `"light"`, forces that mode unconditionally.
 * - If `"both"`, opens in that seasonal theme's harmonious `preferredMode` unless the visitor
 *   explicitly toggled dark/light mode for that specific theme.
 */
export function buildSeasonalModeInitScript(
  themeId: ThemeTemplateId,
): string | null {
  const modeSupport = getThemeColorModeSupport(themeId);
  const safeThemeId = JSON.stringify(themeId);

  if (modeSupport === "dark" || modeSupport === "light") {
    const forcedDark = modeSupport === "dark" ? "true" : "false";
    return `(function(){try{document.documentElement.classList.toggle('dark',${forcedDark});document.documentElement.dataset.shopTheme=${safeThemeId};}catch(e){}})();`;
  }

  if (themeId === "default") return null;
  const config = getThemeTemplateConfig(themeId);
  if (config.preferredMode === "system") return null;

  const storageKey = JSON.stringify(getThemeColorModeStorageKey(themeId));
  const defaultDark = config.preferredMode === "dark" ? "true" : "false";

  return `(function(){try{var s=localStorage.getItem(${storageKey});var d=s==='dark'?true:s==='light'?false:${defaultDark};document.documentElement.classList.toggle('dark',d);document.documentElement.dataset.shopTheme=${safeThemeId};}catch(e){}})();`;
}

export function getThemeOrdinalBadge(
  config: ThemeTemplateConfig,
  seed: string,
  index: number,
): OrdinalBadgeStyle {
  const palette = config.storeCard.ordinalBadges;
  if (config.id === "default") {
    let hash = 2166136261;
    for (let i = 0; i < seed.length; i++) {
      hash ^= seed.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }
    const paletteIndex = (Math.abs(hash) + index * 5) % palette.length;
    return palette[paletteIndex];
  }
  return palette[index % palette.length];
}
