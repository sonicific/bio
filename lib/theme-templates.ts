export const THEME_TEMPLATE_IDS = [
  "default",
  "halloween",
  "thanksgiving",
  "july4",
  "black-friday",
  "christmas",
  "valentine",
  "flash-sale",
] as const;

export type ThemeTemplateId = (typeof THEME_TEMPLATE_IDS)[number];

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
    copyBtnDefault: string;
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
    box: "bg-[#F97316]/16 dark:bg-[#F97316]/24 border-[#EA580C]/40 dark:border-[#FB923C]/45 group-hover:border-[#EA580C]/75",
    text: "text-[#C2410C] dark:text-[#FDBA74]",
  },
  {
    box: "bg-[#7C3AED]/15 dark:bg-[#8B5CF6]/24 border-[#7C3AED]/40 dark:border-[#A78BFA]/45 group-hover:border-[#6D28D9]/75",
    text: "text-[#5B21B6] dark:text-[#DDD6FE]",
  },
  {
    box: "bg-[#9333EA]/15 dark:bg-[#A855F7]/24 border-[#9333EA]/40 dark:border-[#C084FC]/45 group-hover:border-[#7E22CE]/75",
    text: "text-[#6B21A8] dark:text-[#E9D5FF]",
  },
  {
    box: "bg-[#D97706]/16 dark:bg-[#F59E0B]/24 border-[#D97706]/40 dark:border-[#FBBF24]/45 group-hover:border-[#B45309]/75",
    text: "text-[#B45309] dark:text-[#FDE68A]",
  },
] as const;

const THANKSGIVING_ORDINAL_BADGES: readonly OrdinalBadgeStyle[] = [
  {
    box: "bg-[#B45309]/14 dark:bg-[#F59E0B]/22 border-[#B45309]/38 dark:border-[#FBBF24]/42 group-hover:border-[#92400E]/70",
    text: "text-[#9A3412] dark:text-[#FDE68A]",
  },
  {
    box: "bg-[#C2410C]/14 dark:bg-[#FB923C]/22 border-[#C2410C]/38 dark:border-[#FB923C]/42 group-hover:border-[#9A3412]/70",
    text: "text-[#9A3412] dark:text-[#FED7AA]",
  },
  {
    box: "bg-[#4D7C0F]/14 dark:bg-[#84CC16]/22 border-[#4D7C0F]/38 dark:border-[#A3E635]/42 group-hover:border-[#3F6212]/70",
    text: "text-[#3F6212] dark:text-[#D9F99D]",
  },
  {
    box: "bg-[#92400E]/14 dark:bg-[#D97706]/24 border-[#92400E]/38 dark:border-[#F59E0B]/45 group-hover:border-[#78350F]/70",
    text: "text-[#78350F] dark:text-[#FCD34D]",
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
    box: "bg-[#F59E0B]/12 dark:bg-[#F59E0B]/14 border-[#D97706]/40 dark:border-[#E5B84B]/50 group-hover:border-[#B45309]/75 dark:group-hover:border-[#FCD34D]/85 dark:shadow-[0_0_10px_rgba(229,184,75,0.16)]",
    text: "text-[#92400E] dark:text-[#F8D477]",
  },
  {
    box: "bg-[#EC4899]/10 dark:bg-[#EC4899]/14 border-[#DB2777]/38 dark:border-[#EC4899]/50 group-hover:border-[#BE185D]/75 dark:group-hover:border-[#F472B6]/85 dark:shadow-[0_0_10px_rgba(236,72,153,0.18)]",
    text: "text-[#BE185D] dark:text-[#F9A8D4]",
  },
  {
    box: "bg-[#06B6D4]/10 dark:bg-[#06B6D4]/14 border-[#0891B2]/38 dark:border-[#22D3EE]/50 group-hover:border-[#0E7490]/75 dark:group-hover:border-[#67E8F9]/85 dark:shadow-[0_0_10px_rgba(34,211,238,0.18)]",
    text: "text-[#0E7490] dark:text-[#67E8F9]",
  },
  {
    box: "bg-[#F59E0B]/12 dark:bg-[#F59E0B]/14 border-[#D97706]/40 dark:border-[#FBBF24]/50 group-hover:border-[#B45309]/75 dark:group-hover:border-[#FDE68A]/85 dark:shadow-[0_0_10px_rgba(251,191,36,0.16)]",
    text: "text-[#92400E] dark:text-[#FCD34D]",
  },
] as const;

const CHRISTMAS_ORDINAL_BADGES: readonly OrdinalBadgeStyle[] = [
  {
    box: "bg-[#B91C1C]/12 dark:bg-[#EF4444]/20 border-[#B91C1C]/35 dark:border-[#F87171]/42 group-hover:border-[#991B1B]/70",
    text: "text-[#991B1B] dark:text-[#FCA5A5]",
  },
  {
    box: "bg-[#15803D]/12 dark:bg-[#22C55E]/20 border-[#15803D]/35 dark:border-[#4ADE80]/42 group-hover:border-[#166534]/70",
    text: "text-[#166534] dark:text-[#86EFAC]",
  },
  {
    box: "bg-[#CA8A04]/14 dark:bg-[#EAB308]/20 border-[#CA8A04]/38 dark:border-[#FACC15]/42 group-hover:border-[#A16207]/70",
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
    box: "bg-[#9F1239]/10 dark:bg-[#FB7185]/20 border-[#9F1239]/30 dark:border-[#FDA4AF]/40 group-hover:border-[#881337]/65",
    text: "text-[#881337] dark:text-[#FECDD3]",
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
        "bg-light-surface-container-lowest/60 dark:bg-[#111B17]/65 border-light-surface-container-lowest/75 dark:border-white/[0.11] hover:bg-light-surface-container-lowest/85 dark:hover:bg-[#182621]/85 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary",
      domainText: "text-light-on-surface-variant/85 dark:text-[#B4C7BE]",
      actionBtn:
        "bg-light-surface-container-lowest/60 dark:bg-[#111B17]/65 border-light-surface-container-lowest/75 dark:border-white/[0.11] text-light-on-surface-variant/70 dark:text-[#A4B9AE] hover:text-light-on-surface dark:hover:text-[#F2F8F5] hover:bg-light-surface-container-lowest/85 dark:hover:bg-[#182621]/85 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary",
      sharedCheckIcon: "text-accent",
    },
    hero: {
      card: "bg-light-surface-container-lowest/75 dark:bg-[#111B17]/70 border-light-surface-container-lowest/85 dark:border-white/[0.11]",
      avatarRing:
        "bg-white/95 dark:bg-white/90 border-white dark:border-white/95",
      avatarFallbackText: "text-light-primary dark:text-dark-primary",
      title:
        "text-shadow-shop bg-gradient-to-r from-light-primary via-light-primary-container to-accent dark:from-[#ECFFF7] dark:via-[#86E6BF] dark:to-[#34D399] bg-clip-text text-transparent",
      tagline: "text-light-on-surface-variant dark:text-[#A8BEB3]",
    },
    guide: {
      card: "bg-light-surface-container-lowest/80 dark:bg-[#111B17]/72 border-light-surface-container-lowest/90 dark:border-white/[0.11]",
      icon: "text-[#007B55] dark:text-[#34D399]",
      heading: "text-light-on-surface dark:text-[#F2F8F5]",
      subtitle: "text-light-on-surface-variant dark:text-[#A4B9AE]",
      badgeVisitFirst:
        "bg-[#10B981]/12 dark:bg-[#10B981]/18 border-[#10B981]/30 text-[#047857] dark:text-[#6EE7B7]",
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
        "bg-light-surface-container-lowest/75 dark:bg-[#111B17]/68 border-light-surface-container-lowest/85 dark:border-white/[0.11] hover:bg-light-surface-container-lowest/92 dark:hover:bg-[#172620]/84 dark:hover:border-white/[0.18]",
      ],
      title: "text-light-on-surface dark:text-[#F2F8F5]",
      domain: "text-light-primary/85 dark:text-[#7BD8B1]/90",
      subtitle: "text-light-on-surface-variant dark:text-[#9EB5AA]",
      focusRing:
        "focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary",
      copyBtnDefault:
        "bg-light-surface-container/75 dark:bg-white/[0.06] border-light-outline-variant/45 dark:border-white/[0.10] text-light-on-surface-variant dark:text-[#B4C7BE] hover:bg-light-surface-container dark:hover:bg-white/[0.12] hover:text-light-on-surface dark:hover:text-[#F2F8F5]",
      copyBtnVisitFirst:
        "bg-light-surface-container/75 dark:bg-white/[0.06] border-light-outline-variant/45 dark:border-white/[0.10] text-light-on-surface-variant dark:text-[#B4C7BE] hover:bg-light-surface-container dark:hover:bg-white/[0.12] hover:text-light-on-surface dark:hover:text-[#F2F8F5]",
      copyBtnCopied:
        "bg-[#10B981]/20 dark:bg-[#10B981]/28 border-[#10B981]/55 text-[#047857] dark:text-[#6EE7B7] font-semibold",
      copyIconCopied: "text-accent",
      visitBtns: [
        "bg-[#10B981]/14 dark:bg-[#10B981]/20 border-[#10B981]/40 dark:border-[#34D399]/35 text-[#047857] dark:text-[#6EE7B7] group-hover:bg-[#10B981]/22 dark:group-hover:bg-[#10B981]/30",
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
      subtitle: "text-light-on-surface-variant dark:text-dark-on-surface-variant",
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
    preferredMode: "light",
    themeColorLight: "#1D1030",
    themeColorDark: "#120820",
    showWallpaper: false,
    backdrop: {
      base: "bg-[#1D1030] dark:bg-[#120820]",
      gradient:
        "bg-[radial-gradient(ellipse_at_top,_#3B1D5E_0%,_#1F1133_46%,_#120920_100%)] dark:bg-[radial-gradient(ellipse_at_top,_#2D154A_0%,_#170B29_48%,_#0D0618_100%)]",
      scrim: "bg-[#120920]/22 dark:bg-[#0B0414]/35",
    },
    header: {
      domainPill:
        "bg-[#2F1B4B]/78 border-[#A78BFA]/28 hover:bg-[#3C2260]/90 focus-visible:ring-[#FB923C]",
      domainText: "text-[#E9DDFF]",
      actionBtn:
        "bg-[#2F1B4B]/78 border-[#A78BFA]/28 text-[#D8C6F8] hover:text-white hover:bg-[#3C2260]/90 focus-visible:ring-[#FB923C]",
      sharedCheckIcon: "text-[#FB923C]",
    },
    hero: {
      card: "bg-gradient-to-br from-[#341A55]/95 via-[#4B236E]/92 to-[#692C45]/92 border-[#FB923C]/55 shadow-[0_14px_34px_-10px_rgba(249,115,22,0.34)]",
      avatarRing:
        "bg-white border-[#FDBA74]/90 shadow-[0_0_16px_rgba(251,146,60,0.38)]",
      avatarFallbackText: "text-[#581C87]",
      title:
        "text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)]",
      tagline: "text-[#FDE8D2]/90",
    },
    guide: {
      card: "bg-[#25143B]/92 border-[#A78BFA]/26 shadow-[0_10px_28px_-8px_rgba(0,0,0,0.55)]",
      icon: "text-[#4ADE80]",
      heading: "text-[#FFF7ED]",
      subtitle: "text-[#D4C4EC]",
      badgeVisitFirst:
        "bg-[#EA580C] border-[#FB923C]/70 text-white shadow-[0_2px_10px_rgba(234,88,12,0.38)]",
      badgeCopyFirst:
        "bg-[#F97316]/22 border-[#FB923C]/55 text-[#FDBA74]",
      desktopIconWrap: "bg-[#F97316]/20 text-[#FDBA74]",
      actionText: "text-[#FFF7ED]",
    },
    sectionHeading: {
      text: "text-[#FB923C]",
      arrow: "text-[#FDBA74]",
    },
    storeCard: {
      surfaces: [
        "bg-gradient-to-br from-[#FFF4E6] to-[#FBE8D5] dark:from-[#2A1842]/94 dark:to-[#221236]/94 border-[#F5CBA7]/90 dark:border-[#FB923C]/30 hover:border-[#F97316]/75 dark:hover:border-[#FB923C]/65",
        "bg-gradient-to-br from-[#F4ECFF] to-[#EBDFFB] dark:from-[#26153E]/94 dark:to-[#1E1032]/94 border-[#D6C1F7]/90 dark:border-[#A78BFA]/30 hover:border-[#7C3AED]/65 dark:hover:border-[#A78BFA]/65",
      ],
      title: "text-[#26123B] dark:text-[#FAF5FF]",
      domain: "text-[#6D3F8F] dark:text-[#FDBA74]",
      subtitle: "text-[#47335C] dark:text-[#D5C6EB]",
      focusRing: "focus-visible:ring-[#EA580C]",
      copyBtnDefault:
        "bg-[#6B21A8]/12 dark:bg-[#F97316]/20 border-[#6B21A8]/35 dark:border-[#FB923C]/45 text-[#581C87] dark:text-[#FDBA74] font-semibold hover:bg-[#6B21A8]/20",
      copyBtnVisitFirst:
        "bg-white/70 dark:bg-white/[0.07] border-[#C9B6DF]/75 dark:border-white/[0.14] text-[#432B5C] dark:text-[#DFD2F2] hover:bg-white dark:hover:bg-white/[0.14]",
      copyBtnCopied:
        "bg-[#EA580C]/16 dark:bg-[#F97316]/28 border-[#EA580C]/55 text-[#C2410C] dark:text-[#FDBA74] font-semibold",
      copyIconCopied: "text-[#EA580C] dark:text-[#FB923C]",
      visitBtns: [
        "bg-[#5B2E8A] border-[#7C3AED]/45 text-white group-hover:bg-[#4C2377] shadow-[0_3px_10px_-2px_rgba(91,46,138,0.45)]",
      ],
      ordinalBadges: HALLOWEEN_ORDINAL_BADGES,
    },
    toast: {
      pill: "bg-[#2C1647] text-[#FFF7ED] border border-[#FB923C]/45",
    },
    qrModal: {
      backdrop: "bg-[#0E061A]/75",
      sheet:
        "bg-[#211235]/96 border-[#A78BFA]/28 text-[#FAF5FF]",
      grabHandle: "bg-[#A78BFA]/40",
      title: "text-[#FFF7ED]",
      subtitle: "text-[#D4C4EC]",
      closeBtn:
        "bg-[#341E52] text-[#D8C6F8] hover:text-white focus-visible:ring-[#FB923C]",
      qrFrame: "bg-white border-[#FDBA74]/60",
      domain: "text-[#FDBA74]",
      secondaryBtn:
        "bg-[#341E52] text-[#FAF5FF] hover:bg-[#422668]",
      primaryBtn: "bg-[#EA580C] text-white hover:bg-[#C2410C]",
      qrDarkColor: "#26123B",
    },
  },

  thanksgiving: {
    id: "thanksgiving",
    label: "Thanksgiving & Fall Harvest",
    season: "November E-commerce",
    preferredMode: "light",
    themeColorLight: "#B65322",
    themeColorDark: "#2E150A",
    showWallpaper: false,
    backdrop: {
      base: "bg-[#B85422] dark:bg-[#2A1308]",
      gradient:
        "bg-[radial-gradient(ellipse_at_top,_#D97834_0%,_#B45020_48%,_#8A3613_100%)] dark:bg-[radial-gradient(ellipse_at_top,_#5C240E_0%,_#351509_52%,_#1F0B04_100%)]",
      scrim: "bg-[#7A2F10]/10 dark:bg-[#190903]/30",
    },
    header: {
      domainPill:
        "bg-[#FFF4E4]/22 dark:bg-[#3C1B0D]/75 border-[#FFE0B8]/38 dark:border-[#F59E0B]/28 hover:bg-[#FFF4E4]/32 dark:hover:bg-[#4F2411]/85 focus-visible:ring-[#FDE68A]",
      domainText: "text-[#FFF8EE]",
      actionBtn:
        "bg-[#FFF4E4]/22 dark:bg-[#3C1B0D]/75 border-[#FFE0B8]/38 dark:border-[#F59E0B]/28 text-[#FFF5E6] hover:text-white hover:bg-[#FFF4E4]/34 dark:hover:bg-[#4F2411]/85 focus-visible:ring-[#FDE68A]",
      sharedCheckIcon: "text-[#FDE68A]",
    },
    hero: {
      card: "bg-gradient-to-br from-[#6B260F]/96 via-[#843314]/94 to-[#9E421B]/94 border-[#F4BC68]/65 shadow-[0_14px_32px_-8px_rgba(68,20,5,0.45)]",
      avatarRing:
        "bg-[#FFF9F0] border-[#F6C46D] shadow-[0_0_16px_rgba(246,196,109,0.35)]",
      avatarFallbackText: "text-[#7C2D12]",
      title: "text-[#FFFDF9] drop-shadow-[0_2px_6px_rgba(45,14,4,0.42)]",
      tagline: "text-[#FDE6CA]/92",
    },
    guide: {
      card: "bg-[#FFF8EC]/96 dark:bg-[#361A0E]/92 border-[#E6BE8E] dark:border-[#D97706]/32 shadow-[0_10px_26px_-8px_rgba(68,22,6,0.28)]",
      icon: "text-[#4D7C0F] dark:text-[#A3E635]",
      heading: "text-[#3D1C0B] dark:text-[#FFF5E8]",
      subtitle: "text-[#6E3B20] dark:text-[#E7C6A5]",
      badgeVisitFirst:
        "bg-[#4E7426] border-[#659632]/60 text-white shadow-[0_2px_8px_rgba(78,116,38,0.32)]",
      badgeCopyFirst:
        "bg-[#C2410C]/16 dark:bg-[#FB923C]/22 border-[#C2410C]/40 text-[#9A3412] dark:text-[#FED7AA]",
      desktopIconWrap:
        "bg-[#4E7426]/14 dark:bg-[#84CC16]/20 text-[#3F6212] dark:text-[#BEF264]",
      actionText: "text-[#3D1C0B] dark:text-[#FFF2E0]",
    },
    sectionHeading: {
      text: "text-[#FFF4E0]",
      arrow: "text-[#FDE08D]",
    },
    storeCard: {
      surfaces: [
        "bg-[#FFF9F0]/96 dark:bg-[#33180D]/92 border-[#E6BC8A]/90 dark:border-[#D97706]/28 hover:bg-[#FFFDF8] dark:hover:bg-[#3F1E10]/95 hover:border-[#C2410C]/65 dark:hover:border-[#F59E0B]/55",
      ],
      title: "text-[#3B1B0C] dark:text-[#FFF6EB]",
      domain: "text-[#A0471D] dark:text-[#FBBF77]",
      subtitle: "text-[#5E351E] dark:text-[#E3C4A4]",
      focusRing: "focus-visible:ring-[#B45309]",
      copyBtnDefault:
        "bg-[#B45309]/12 dark:bg-[#F59E0B]/20 border-[#B45309]/35 dark:border-[#FBBF24]/40 text-[#92400E] dark:text-[#FDE68A] font-semibold hover:bg-[#B45309]/20",
      copyBtnVisitFirst:
        "bg-[#F4E6D4]/85 dark:bg-white/[0.08] border-[#DFC2A0] dark:border-white/[0.14] text-[#5B321B] dark:text-[#F0D5B8] hover:bg-[#ECD7BE] dark:hover:bg-white/[0.14]",
      copyBtnCopied:
        "bg-[#4E7426]/16 dark:bg-[#84CC16]/24 border-[#4E7426]/50 text-[#3F6212] dark:text-[#D9F99D] font-semibold",
      copyIconCopied: "text-[#4E7426] dark:text-[#A3E635]",
      visitBtns: [
        "bg-[#9E421B] border-[#B45309]/50 text-white group-hover:bg-[#823414] shadow-[0_3px_10px_-2px_rgba(124,45,18,0.4)]",
        "bg-[#C4621C] border-[#D97706]/50 text-white group-hover:bg-[#A64E13] shadow-[0_3px_10px_-2px_rgba(180,83,9,0.4)]",
        "bg-[#4E7426] border-[#65A30D]/50 text-white group-hover:bg-[#3F5F1E] shadow-[0_3px_10px_-2px_rgba(78,116,38,0.4)]",
      ],
      ordinalBadges: THANKSGIVING_ORDINAL_BADGES,
    },
    toast: {
      pill: "bg-[#4A1E0C] text-[#FFF8EE] border border-[#F4BC68]/45",
    },
    qrModal: {
      backdrop: "bg-[#240D04]/70",
      sheet:
        "bg-[#FFF8EE]/97 dark:bg-[#2F150B]/96 border-[#E6BC8A] dark:border-[#D97706]/35 text-[#3B1B0C] dark:text-[#FFF5E8]",
      grabHandle: "bg-[#D4A472]/70 dark:bg-[#F59E0B]/40",
      title: "text-[#3B1B0C] dark:text-[#FFF5E8]",
      subtitle: "text-[#6E3B20] dark:text-[#E3C4A4]",
      closeBtn:
        "bg-[#F3E2CD] dark:bg-[#492212] text-[#6E3B20] dark:text-[#F0D5B8] hover:text-[#3B1B0C] dark:hover:text-white focus-visible:ring-[#B45309]",
      qrFrame: "bg-white border-[#DFC2A0]",
      domain: "text-[#9A3412] dark:text-[#FBBF77]",
      secondaryBtn:
        "bg-[#F3E2CD] dark:bg-[#492212] text-[#3B1B0C] dark:text-[#FFF5E8] hover:bg-[#E8D1B5] dark:hover:bg-[#5D2C18]",
      primaryBtn:
        "bg-[#9E421B] dark:bg-[#D97706] text-white hover:bg-[#823414] dark:hover:bg-[#B45309]",
      qrDarkColor: "#3B1B0C",
    },
  },

  july4: {
    id: "july4",
    label: "4th of July / Summer Sale",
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
        "bg-gradient-to-r from-[#17366B] via-[#214B8F] to-[#17366B] border-b-2 border-[#C82333]/85",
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
      card: "bg-gradient-to-br from-[#16366C] via-[#1E478A] to-[#2757A3] border-white/30 shadow-[0_14px_30px_-8px_rgba(22,54,108,0.42)]",
      avatarRing:
        "bg-white border-white shadow-[0_0_0_2px_rgba(200,35,51,0.55)]",
      avatarFallbackText: "text-[#16366C]",
      title: "text-white drop-shadow-[0_2px_6px_rgba(10,25,58,0.4)]",
      tagline: "text-[#DCE9FF]/92",
    },
    guide: {
      card: "bg-white/96 dark:bg-[#112246]/92 border-[#C7D8EE] dark:border-[#3B82F6]/28 shadow-[0_8px_24px_-8px_rgba(22,54,108,0.14)]",
      icon: "text-[#15803D] dark:text-[#4ADE80]",
      heading: "text-[#12284B] dark:text-[#F1F6FF]",
      subtitle: "text-[#475D7E] dark:text-[#B8CBE8]",
      badgeVisitFirst:
        "bg-[#C82333] border-[#E11D48]/50 text-white shadow-[0_2px_8px_rgba(200,35,51,0.3)]",
      badgeCopyFirst:
        "bg-[#C82333]/12 dark:bg-[#EF4444]/22 border-[#C82333]/35 text-[#B91C1C] dark:text-[#FCA5A5]",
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
        "bg-white/97 dark:bg-[#102042]/92 border-[#C5D6EE] dark:border-[#3B82F6]/28 hover:bg-white dark:hover:bg-[#152A54]/95 hover:border-[#2563EB]/55 dark:hover:border-[#60A5FA]/55 shadow-[0_6px_20px_-8px_rgba(22,54,108,0.14)]",
      ],
      title: "text-[#12284B] dark:text-[#F2F7FF]",
      domain: "text-[#29559B] dark:text-[#93C5FD]",
      subtitle: "text-[#3E5372] dark:text-[#B8CBE8]",
      focusRing: "focus-visible:ring-[#1D4ED8]",
      copyBtnDefault:
        "bg-[#1D4ED8]/10 dark:bg-[#3B82F6]/20 border-[#1D4ED8]/30 dark:border-[#60A5FA]/40 text-[#1E3A8A] dark:text-[#BFDBFE] font-semibold hover:bg-[#1D4ED8]/18",
      copyBtnVisitFirst:
        "bg-[#F1F5FB] dark:bg-white/[0.07] border-[#CBD8EB] dark:border-white/[0.14] text-[#334B6E] dark:text-[#C7D9F2] hover:bg-[#E4ECF8] dark:hover:bg-white/[0.14]",
      copyBtnCopied:
        "bg-[#15803D]/14 dark:bg-[#22C55E]/22 border-[#15803D]/45 text-[#166534] dark:text-[#86EFAC] font-semibold",
      copyIconCopied: "text-[#15803D] dark:text-[#4ADE80]",
      visitBtns: [
        "bg-[#C82333] border-[#DC2626]/50 text-white group-hover:bg-[#A71D2A] shadow-[0_3px_10px_-2px_rgba(200,35,51,0.38)]",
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
      primaryBtn: "bg-[#C82333] text-white hover:bg-[#A71D2A]",
      qrDarkColor: "#12284B",
    },
  },

  "black-friday": {
    id: "black-friday",
    label: "Black Friday / Cyber Week",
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
        "bg-white/85 dark:bg-[#141824]/88 border-[#D4AF37]/45 dark:border-[#E5B84B]/30 hover:bg-white dark:hover:border-[#F6D37B]/55 dark:hover:bg-[#1B2030]/95 focus-visible:ring-[#D97706] dark:focus-visible:ring-[#F6D37B]",
      domainText: "text-[#1E293B] dark:text-[#E5E7EB]",
      actionBtn:
        "bg-white/85 dark:bg-[#141824]/88 border-[#D4AF37]/40 dark:border-[#E5B84B]/28 text-[#334155] dark:text-[#CBD5E1] hover:text-[#0F172A] dark:hover:text-[#F8D477] hover:bg-white dark:hover:border-[#F6D37B]/55 dark:hover:bg-[#1B2030]/95 focus-visible:ring-[#D97706] dark:focus-visible:ring-[#F6D37B]",
      sharedCheckIcon: "text-[#0891B2] dark:text-[#22D3EE]",
    },
    hero: {
      card: "bg-gradient-to-br from-[#12151F]/96 via-[#171C29]/95 to-[#0C0F17]/98 border-[#E5B84B]/70 shadow-[0_0_28px_-6px_rgba(229,184,75,0.32),inset_0_1px_0_rgba(248,212,119,0.28)]",
      avatarRing:
        "bg-white border-[#F6D37B] shadow-[0_0_18px_rgba(246,211,123,0.42)]",
      avatarFallbackText: "text-[#0F172A]",
      title: "text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)]",
      tagline: "text-[#CBD5E1]",
      eyebrowLabel: "BLACK FRIDAY / CYBER WEEK",
      eyebrowClass:
        "bg-[#0B0E16] border-[#E5B84B]/80 text-[#F8D477] shadow-[0_0_14px_rgba(229,184,75,0.34)]",
    },
    guide: {
      card: "bg-white/95 dark:bg-[#111520]/94 border-[#E2E6EE] dark:border-white/[0.13] shadow-[0_8px_24px_-8px_rgba(15,23,42,0.12)] dark:shadow-[0_12px_30px_-8px_rgba(0,0,0,0.7)]",
      icon: "text-[#059669] dark:text-[#34D399]",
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
        "bg-white/96 dark:bg-[#10141E]/95 border-[#F3B4D3] dark:border-[#EC4899]/40 hover:bg-white dark:hover:bg-[#161B29]/98 hover:border-[#DB2777] dark:hover:border-[#F472B6]/80",
        "bg-white/96 dark:bg-[#10141E]/95 border-[#A5E8F5] dark:border-[#22D3EE]/40 hover:bg-white dark:hover:bg-[#161B29]/98 hover:border-[#0891B2] dark:hover:border-[#67E8F9]/80",
      ],
      title: "text-[#0F172A] dark:text-[#F8FAFC]",
      domain: "text-[#A16207] dark:text-[#DFC173]",
      subtitle: "text-[#475569] dark:text-[#9EA9BC]",
      focusRing: "focus-visible:ring-[#D97706] dark:focus-visible:ring-[#F6D37B]",
      copyBtnDefault:
        "bg-[#F1F5F9] dark:bg-[#F59E0B]/15 border-[#CBD5E1] dark:border-[#E5B84B]/48 text-[#334155] dark:text-[#F8D477] font-semibold hover:bg-[#E2E8F0] dark:hover:bg-[#F59E0B]/25",
      copyBtnVisitFirst:
        "bg-[#F4F6FA] dark:bg-white/[0.06] border-[#D8DEE9] dark:border-white/[0.14] text-[#334155] dark:text-[#CBD5E1] hover:bg-[#E8EDF5] dark:hover:bg-white/[0.13] dark:hover:text-white",
      copyBtnCopied:
        "bg-[#06B6D4]/14 dark:bg-[#06B6D4]/22 border-[#0891B2]/50 dark:border-[#22D3EE]/65 text-[#0E7490] dark:text-[#67E8F9] font-semibold",
      copyIconCopied: "text-[#0891B2] dark:text-[#22D3EE]",
      visitBtns: [
        "bg-[#0F172A] dark:bg-[#0A1924]/90 border-[#0891B2]/65 dark:border-[#22D3EE]/80 text-[#67E8F9] shadow-[0_3px_10px_-2px_rgba(8,145,178,0.3)] dark:shadow-[0_0_12px_rgba(34,211,238,0.28)] group-hover:bg-[#164E63] dark:group-hover:bg-[#22D3EE]/18 group-hover:text-white",
        "bg-[#1F0B1A] dark:bg-[#220B1C]/90 border-[#DB2777]/65 dark:border-[#EC4899]/80 text-[#F9A8D4] shadow-[0_3px_10px_-2px_rgba(219,39,119,0.3)] dark:shadow-[0_0_12px_rgba(236,72,153,0.28)] group-hover:bg-[#831843] dark:group-hover:bg-[#EC4899]/18 group-hover:text-white",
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
      card: "bg-gradient-to-br from-[#8B1622]/96 via-[#A81C2B]/94 to-[#7A1320]/96 border-[#F6CF75]/65 shadow-[0_14px_32px_-8px_rgba(122,19,32,0.34)] dark:shadow-[0_14px_32px_-8px_rgba(0,0,0,0.48)]",
      avatarRing:
        "bg-white border-[#F6CF75] shadow-[0_0_16px_rgba(246,207,117,0.4)]",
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
        "bg-[#B91C1C] border-[#EF4444]/50 text-white shadow-[0_2px_8px_rgba(185,28,28,0.32)]",
      badgeCopyFirst:
        "bg-[#B91C1C]/12 dark:bg-[#EF4444]/22 border-[#B91C1C]/35 text-[#991B1B] dark:text-[#FCA5A5]",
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
      focusRing: "focus-visible:ring-[#B91C1C] dark:focus-visible:ring-[#FDE68A]",
      copyBtnDefault:
        "bg-[#EDF3EE] dark:bg-white/[0.08] border-[#C9DBD0] dark:border-[#F6CF75]/30 text-[#1E4736] dark:text-[#E5F2EB] font-semibold hover:bg-[#E1ECE4] dark:hover:bg-white/[0.15]",
      copyBtnVisitFirst:
        "bg-[#F1F6F2] dark:bg-white/[0.08] border-[#CEDFD4] dark:border-white/[0.14] text-[#2B4B3D] dark:text-[#D1E5DB] hover:bg-[#E4EFE7] dark:hover:bg-white/[0.14]",
      copyBtnCopied:
        "bg-[#15803D]/14 dark:bg-[#22C55E]/24 border-[#15803D]/45 text-[#166534] dark:text-[#86EFAC] font-semibold",
      copyIconCopied: "text-[#15803D] dark:text-[#4ADE80]",
      visitBtns: [
        "bg-[#B91C1C] border-[#DC2626]/50 text-white group-hover:bg-[#991B1B] shadow-[0_3px_10px_-2px_rgba(185,28,28,0.4)]",
        "bg-[#166534] border-[#22C55E]/40 text-white group-hover:bg-[#14532D] shadow-[0_3px_10px_-2px_rgba(22,101,52,0.4)]",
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
      primaryBtn: "bg-[#B91C1C] text-white hover:bg-[#991B1B]",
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
        "bg-white/75 dark:bg-[#3A1120]/75 border-[#FBCFE8] dark:border-[#FB7185]/28 hover:bg-white dark:hover:bg-[#4D172B]/85 focus-visible:ring-[#E11D48]",
      domainText: "text-[#881337] dark:text-[#FFE4EC]",
      actionBtn:
        "bg-white/75 dark:bg-[#3A1120]/75 border-[#FBCFE8] dark:border-[#FB7185]/28 text-[#9F1239]/80 dark:text-[#FECDD3] hover:text-[#881337] dark:hover:text-white hover:bg-white dark:hover:bg-[#4D172B]/85 focus-visible:ring-[#E11D48]",
      sharedCheckIcon: "text-[#E11D48] dark:text-[#FB7185]",
    },
    hero: {
      card: "bg-gradient-to-br from-[#881337] via-[#BE123C] to-[#DB2777] border-[#FBCFE8]/55 shadow-[0_14px_32px_-8px_rgba(190,18,60,0.38)]",
      avatarRing:
        "bg-white border-[#FDE8EF] shadow-[0_0_16px_rgba(255,255,255,0.35)]",
      avatarFallbackText: "text-[#9F1239]",
      title: "text-white drop-shadow-[0_2px_6px_rgba(76,5,25,0.38)]",
      tagline: "text-[#FFE4EC]/92",
      eyebrowLabel: "VALENTINE'S PICKS",
      eyebrowClass:
        "bg-[#FFF1F5] border-[#FDA4AF] text-[#9F1239] shadow-sm",
    },
    guide: {
      card: "bg-white/95 dark:bg-[#32101D]/92 border-[#F9C6D6] dark:border-[#FB7185]/26 shadow-[0_8px_24px_-8px_rgba(190,18,60,0.12)]",
      icon: "text-[#E11D48] dark:text-[#FB7185]",
      heading: "text-[#4C0519] dark:text-[#FFF1F5]",
      subtitle: "text-[#7A354A] dark:text-[#F3BCCB]",
      badgeVisitFirst:
        "bg-[#E11D48] border-[#F43F5E]/50 text-white shadow-[0_2px_8px_rgba(225,29,72,0.28)]",
      badgeCopyFirst:
        "bg-[#E11D48]/12 dark:bg-[#FB7185]/22 border-[#E11D48]/35 text-[#BE123C] dark:text-[#FECDD3]",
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
        "bg-white/96 dark:bg-[#2E0E1A]/92 border-[#F8C4D4] dark:border-[#FB7185]/28 hover:bg-white dark:hover:bg-[#3D1323]/95 hover:border-[#E11D48]/55 dark:hover:border-[#FDA4AF]/55 shadow-[0_6px_20px_-8px_rgba(190,18,60,0.12)]",
      ],
      title: "text-[#4C0519] dark:text-[#FFF1F5]",
      domain: "text-[#BE123C] dark:text-[#FDA4AF]",
      subtitle: "text-[#6D3245] dark:text-[#EBB8C7]",
      focusRing: "focus-visible:ring-[#E11D48]",
      copyBtnDefault:
        "bg-[#E11D48]/10 dark:bg-[#FB7185]/20 border-[#E11D48]/32 dark:border-[#FDA4AF]/40 text-[#BE123C] dark:text-[#FECDD3] font-semibold hover:bg-[#E11D48]/18",
      copyBtnVisitFirst:
        "bg-[#FFF1F5] dark:bg-white/[0.08] border-[#F6C4D4] dark:border-white/[0.14] text-[#7A354A] dark:text-[#F5C6D4] hover:bg-[#FFE4EC] dark:hover:bg-white/[0.14]",
      copyBtnCopied:
        "bg-[#E11D48]/16 dark:bg-[#FB7185]/25 border-[#E11D48]/50 text-[#BE123C] dark:text-[#FECDD3] font-semibold",
      copyIconCopied: "text-[#E11D48] dark:text-[#FB7185]",
      visitBtns: [
        "bg-[#E11D48] border-[#F43F5E]/50 text-white group-hover:bg-[#BE123C] shadow-[0_3px_10px_-2px_rgba(225,29,72,0.36)]",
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
      primaryBtn: "bg-[#E11D48] text-white hover:bg-[#BE123C]",
      qrDarkColor: "#4C0519",
    },
  },

  "flash-sale": {
    id: "flash-sale",
    label: "Flash Sale / Lightning Deals",
    season: "Anytime Promo & Prime Day",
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
      card: "bg-gradient-to-br from-[#2B1026]/96 via-[#4A1228]/94 to-[#7C1D1D]/94 border-[#F97316]/65 shadow-[0_14px_34px_-8px_rgba(239,68,68,0.4)]",
      avatarRing:
        "bg-white border-[#FBBF24] shadow-[0_0_16px_rgba(251,191,36,0.45)]",
      avatarFallbackText: "text-[#991B1B]",
      title: "text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.48)]",
      tagline: "text-[#FFE4D6]/92",
      eyebrowLabel: "FLASH SALE • LIMITED TIME",
      eyebrowClass:
        "bg-gradient-to-r from-[#EF4444] to-[#F59E0B] border-[#FDE68A]/70 text-white font-bold shadow-[0_2px_12px_rgba(239,68,68,0.45)]",
    },
    guide: {
      card: "bg-white/95 dark:bg-[#14182D]/94 border-[#FAD6C4] dark:border-[#F97316]/26 shadow-[0_8px_24px_-8px_rgba(194,65,12,0.12)] dark:shadow-[0_10px_28px_-8px_rgba(0,0,0,0.6)]",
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
        "bg-white/96 dark:bg-[#13182C]/94 border-[#F6D3C1] dark:border-[#F97316]/32 hover:bg-white dark:hover:bg-[#1A203A]/96 hover:border-[#F97316]/75 dark:hover:border-[#FBBF24]/68",
      ],
      title: "text-[#1E1B2E] dark:text-[#F8FAFC]",
      domain: "text-[#C2410C] dark:text-[#FDBA74]",
      subtitle: "text-[#574954] dark:text-[#B6C2D9]",
      focusRing: "focus-visible:ring-[#EA580C] dark:focus-visible:ring-[#F97316]",
      copyBtnDefault:
        "bg-[#FFF2EC] dark:bg-[#F97316]/18 border-[#F5C5B0] dark:border-[#FB923C]/48 text-[#9A3412] dark:text-[#FDBA74] font-semibold hover:bg-[#FFE4D6] dark:hover:bg-[#F97316]/28",
      copyBtnVisitFirst:
        "bg-[#F7F1EE] dark:bg-white/[0.07] border-[#E7D4CB] dark:border-white/[0.14] text-[#4C3C47] dark:text-[#CBD5E1] hover:bg-[#EFE4DE] dark:hover:bg-white/[0.14] dark:hover:text-white",
      copyBtnCopied:
        "bg-[#15803D]/14 dark:bg-[#22C55E]/20 border-[#15803D]/45 dark:border-[#4ADE80]/55 text-[#166534] dark:text-[#86EFAC] font-semibold",
      copyIconCopied: "text-[#15803D] dark:text-[#4ADE80]",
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

  // 4th of July / Summer Sale / US Patriotic Holidays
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
  laborday: "july4",

  // Black Friday / Cyber Monday / Cyber Week
  blackfriday: "black-friday",
  bfcm: "black-friday",
  cybermonday: "black-friday",
  cyberweek: "black-friday",
  bf: "black-friday",

  // Christmas & Holiday Season (December)
  christmas: "christmas",
  xmas: "christmas",
  holiday: "christmas",
  holidays: "christmas",
  winter: "christmas",
  newyear: "christmas",

  // Valentine's Day / Mother's Day
  valentine: "valentine",
  valentines: "valentine",
  valentinesday: "valentine",
  love: "valentine",
  mothersday: "valentine",

  // Flash Sale / Prime Day / Promo Drops
  flashsale: "flash-sale",
  flash: "flash-sale",
  sale: "flash-sale",
  deals: "flash-sale",
  hotdeals: "flash-sale",
  primeday: "flash-sale",
  promo: "flash-sale",
  clearance: "flash-sale",
  lightning: "flash-sale",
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

/**
 * Generates a minimal inline pre-paint script for seasonal themes so the page opens
 * immediately in that theme's harmonious default color mode (e.g. dark for Christmas /
 * Black Friday, light for 4th of July / Thanksgiving) unless the visitor explicitly toggled
 * dark/light mode for that specific theme.
 */
export function buildSeasonalModeInitScript(
  themeId: ThemeTemplateId,
): string | null {
  if (themeId === "default") return null;
  const config = getThemeTemplateConfig(themeId);
  if (config.preferredMode === "system") return null;

  const storageKey = JSON.stringify(getThemeColorModeStorageKey(themeId));
  const defaultDark = config.preferredMode === "dark" ? "true" : "false";
  const safeThemeId = JSON.stringify(themeId);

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
