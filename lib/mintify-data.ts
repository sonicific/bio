import type { CategoryIconType } from "@/lib/category-icons";
import { ChannelPlatform } from "@/lib/channel-platforms";
import type { ThemeTemplateId } from "@/lib/theme-templates";

export type ChannelIconType = ChannelPlatform;

export interface ShopProfile {
  tabName: string;
  name: string;
  domain: string;
  fullUrl: string;
  email: string;
  tagline: string;
  bio: string;
  /** Optional custom title for the guide / hottest deals section (Row 1, Col 2) */
  guideTitle?: string;
  wallpaperUrl: string;
  avatarUrl: string;
  theme: ThemeTemplateId;
}

export interface SocialLinkItem {
  id: string;
  icon: ChannelPlatform;
  label: string;
  handle: string;
  href: string;
  accentColor?: string;
}

export interface RichTextSegment {
  text: string;
  /** Light-mode hex color (e.g. "#ff0000"); omitted for default text color */
  color?: string;
  /** Contrast-adapted hex color for dark surfaces */
  darkColor?: string;
  bold?: boolean;
  italic?: boolean;
  underline?: boolean;
  strikethrough?: boolean;
}

export interface ChannelLinkItem {
  id: string;
  icon: ChannelPlatform;
  title: string;
  subtitle: string;
  /** Optional rich-text segments parsed from Google Sheets cell formatting (Col 2, Row 2+) */
  subtitleRich?: RichTextSegment[];
  /** Optional link item thumbnail/avatar image URL parsed from Google Sheets (Col 3, Row 2+) */
  imageUrl?: string;
  /** Optional category icon type parsed from Google Sheets (Col 4, Row 2+) */
  category?: CategoryIconType;
  displayDomain?: string;
  href: string;
  actionType: "link" | "contact";
  accentColor?: string;
}

export interface ShopData {
  profile: ShopProfile;
  socials: SocialLinkItem[];
  channels: ChannelLinkItem[];
  source: "google-sheet" | "attached-sheet" | "fallback";
}

export const DEFAULT_WALLPAPER_URL =
  "https://lh3.googleusercontent.com/aida/ALJJyrAwca130XdvwCqedPfTIdRfT2rLG8bYjLJ8jCzrOFw28edA93vAeQBB15u07kcs1Cw3JJRKoALidNNR1nsQonSynsDBgJdVlB900rrMCVwi37kz3tC4zzPUPQCYLfGx6G6rbL5RWmdJ5-EH_p_3FlXDDLmvfxU9XHt26usK-CnpuWfx1FatIO4XdJVQMoRlmHZV-IdZLTFLcSdw56dx9W5-gFsWkjrzraB72jLHLptBj6UBDu2Rjoxq";

export const DEFAULT_AVATAR_URL =
  "https://lh3.googleusercontent.com/aida/ALJJyrDcvE8PqRHl5v1uad7dQITwbersGF26quJOmVoAXFdHOgfV5rPZDo0jDaLn82I_0Iaop3lsFXNYeTb5UnYILoof1r7-18qtUITyDgc5oOKSbCcFBEVzcWdE-UtAJWQbvKGJaqOH71C55erN51renno8_jzFRGHpMNE2NStWGyPnPDinBDuB6aSopNwAaUATvV0z6rhNY43A5aQ2ClRm8gvKNN3cvklbGoiUOOgBoupP26W9wjwkEs80Rk94";

export const CONTACT_EMAIL = "thuongtruongofficial@gmail.com";
export const DESKTOP_CONTACT_URL = "https://mail.google.com/mail/u/0/";

export function buildContactMailHref({
  isMobile,
  email = CONTACT_EMAIL,
  shopName,
}: {
  isMobile: boolean;
  email?: string;
  shopName?: string;
}): string {
  const cleanEmail = email.replace(/^mailto:/i, "").trim() || CONTACT_EMAIL;
  const targetName = shopName?.trim() || PROFILE.name;
  const subject = `[${targetName}] Inquiry / Partnership`;
  const body = [
    `Hi ${targetName} Team,`,
    "",
    "Topic: [Partnership / Store Inquiry / Support]",
    "Name / Brand: ",
    "Message: ",
    "",
    "Thanks!",
  ].join("\n");

  const encTo = encodeURIComponent(cleanEmail);
  const encSubject = encodeURIComponent(subject);
  const encBody = encodeURIComponent(body);

  if (isMobile) {
    return `mailto:${cleanEmail}?subject=${encSubject}&body=${encBody}`;
  }

  return `${DESKTOP_CONTACT_URL}?view=cm&fs=1&to=${encTo}&su=${encSubject}&body=${encBody}`;
}

export function getAppBaseUrl(): string {
  const raw = (
    process.env.APP_URL ||
    process.env.NEXT_PUBLIC_APP_URL ||
    process.env.VERCEL_PROJECT_PRODUCTION_URL ||
    process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL ||
    process.env.VERCEL_URL ||
    process.env.NEXT_PUBLIC_VERCEL_URL ||
    ""
  ).trim();
  if (raw && !raw.includes("MY_APP_URL")) {
    const withProtocol = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
    try {
      return new URL(withProtocol).origin;
    } catch {
      // Fall through to safe local fallback
    }
  }
  return "http://localhost:3000";
}

function getDefaultDisplayDomain(baseUrl: string): string {
  try {
    const host = new URL(baseUrl).hostname.replace(/^www\./i, "");
    if (host && host !== "localhost" && host !== "127.0.0.1") {
      return host;
    }
  } catch {
    // Ignore parse errors
  }
  return "biostore";
}

const DEFAULT_APP_URL = getAppBaseUrl();

export const PROFILE: ShopProfile = {
  tabName: "",
  name: "Bio Store",
  domain: getDefaultDisplayDomain(DEFAULT_APP_URL),
  fullUrl: DEFAULT_APP_URL,
  email: CONTACT_EMAIL,
  tagline: "Curated Stores · Lifestyle · Essentials",
  bio: "Discover our curated collection of specialty stores — home espresso tools, cozy crochet kits, compact fitness gear, ergonomic accessories, and bento meal-prep essentials.",
  wallpaperUrl: DEFAULT_WALLPAPER_URL,
  avatarUrl: DEFAULT_AVATAR_URL,
  theme: "default",
};

export const DEFAULT_CHANNEL_LINKS: ChannelLinkItem[] = [
  {
    id: "sheet-store-0",
    icon: ChannelPlatform.Coffee,
    category: "coffee",
    title: "EspressoCraft",
    subtitle: "Home espresso tools & barista gear",
    displayDomain: "EspressoCraft.site",
    href: "https://espressocraft.site/",
    actionType: "link",
  },
  {
    id: "sheet-store-1",
    icon: ChannelPlatform.Craft,
    category: "craft",
    title: "CrochetAura",
    subtitle: "Cozy crochet kits, yarns & handmade crafts",
    displayDomain: "CrochetAura.site",
    href: "https://crochetaura.site/",
    actionType: "link",
  },
  {
    id: "sheet-store-2",
    icon: ChannelPlatform.Fitness,
    category: "fitness",
    title: "FitCompact",
    subtitle: "Compact home fitness & smart workout gear",
    displayDomain: "FitCompact.space",
    href: "https://fitcompact.space/",
    actionType: "link",
  },
  {
    id: "sheet-store-3",
    icon: ChannelPlatform.Ergonomic,
    category: "home",
    title: "ComfortGrip",
    subtitle: "Ergonomic grip & everyday comfort accessories",
    displayDomain: "ComfortGrip.site",
    href: "https://comfortgrip.site/",
    actionType: "link",
  },
  {
    id: "sheet-store-4",
    icon: ChannelPlatform.Lunch,
    category: "food",
    title: "LunchNest",
    subtitle: "Insulated bento boxes & meal-prep essentials",
    displayDomain: "LunchNest.space",
    href: "https://lunchnest.space/",
    actionType: "link",
  },
];

export function getDefaultShopData(tabName?: string): ShopData {
  const cleanTab = tabName?.trim() || PROFILE.tabName;
  return {
    profile: {
      ...PROFILE,
      tabName: cleanTab,
    },
    socials: [],
    channels: DEFAULT_CHANNEL_LINKS,
    source: "fallback",
  };
}
