import { ChannelPlatform, normalizeCategoryKey } from "@/lib/channel-platforms";

export interface CategoryIconMeta {
  /** Human-readable category label */
  label: string;
  /** Circular badge background & border gradient classes */
  badgeBg: string;
  /** Subtle dark card image fallback gradient when item image URL is missing */
  fallbackBg: string;
  /** Accent ring/glow color for fallback visuals */
  fallbackAccent: string;
  /** Normalized alias strings accepted from Google Sheets Col 4 (Row 2+) */
  aliases: readonly string[];
}

/**
 * Authoritative object mapping category types (selected in Google Sheet Column 4, Row 2+)
 * to their circular badge styling, fallback visuals, and matching aliases.
 */
export const CATEGORY_ICON_MAP = {
  tech: {
    label: "Tech",
    badgeBg: "bg-gradient-to-br from-[#3B82F6] to-[#1D4ED8]",
    fallbackBg: "from-[#172554] via-[#1E3A8A]/80 to-[#0F172A]",
    fallbackAccent: "text-[#60A5FA]",
    aliases: [
      "tech",
      "technology",
      "phone",
      "smartphone",
      "mobile",
      "gadget",
      "gadgets",
      "electronics",
      "creator",
      "congnghe",
      "dienthoai",
      "dientu",
    ],
  },
  craft: {
    label: "Craft",
    badgeBg: "bg-gradient-to-br from-[#A855F7] to-[#7E22CE]",
    fallbackBg: "from-[#3B0764] via-[#581C87]/80 to-[#140B24]",
    fallbackAccent: "text-[#D8B4FE]",
    aliases: [
      "craft",
      "crafts",
      "crochet",
      "knitting",
      "yarn",
      "handmade",
      "diy",
      "hobby",
      "hobbies",
      "sewing",
      "thucong",
      "danlen",
    ],
  },
  coffee: {
    label: "Coffee",
    badgeBg: "bg-gradient-to-br from-[#B45309] to-[#78350F]",
    fallbackBg: "from-[#451A03] via-[#78350F]/75 to-[#1C1008]",
    fallbackAccent: "text-[#FCD34D]",
    aliases: [
      "coffee",
      "espresso",
      "cafe",
      "barista",
      "tea",
      "drink",
      "drinks",
      "drinkware",
      "mug",
      "tumbler",
      "caphe",
      "tra",
      "douong",
    ],
  },
  home: {
    label: "Home",
    badgeBg: "bg-gradient-to-br from-[#22C55E] to-[#15803D]",
    fallbackBg: "from-[#052E16] via-[#14532D]/80 to-[#0A1710]",
    fallbackAccent: "text-[#86EFAC]",
    aliases: [
      "home",
      "homedecor",
      "decor",
      "living",
      "furniture",
      "comfort",
      "ergonomic",
      "ergo",
      "grip",
      "pillow",
      "bedding",
      "sleep",
      "cleaning",
      "lighting",
      "smarthome",
      "tools",
      "giadung",
      "nhacua",
      "noithat",
      "congthaihoc",
    ],
  },
  food: {
    label: "Food",
    badgeBg: "bg-gradient-to-br from-[#EC4899] to-[#BE185D]",
    fallbackBg: "from-[#500724] via-[#831843]/80 to-[#1A0914]",
    fallbackAccent: "text-[#F9A8D4]",
    aliases: [
      "food",
      "lunch",
      "lunchbox",
      "bento",
      "kitchen",
      "cooking",
      "cookware",
      "mealprep",
      "dining",
      "snack",
      "snacks",
      "bakery",
      "doan",
      "amthuc",
      "nhabep",
      "dobep",
      "hopcom",
    ],
  },
  fitness: {
    label: "Fitness",
    badgeBg: "bg-gradient-to-br from-[#8B5CF6] to-[#5B21B6]",
    fallbackBg: "from-[#2E1065] via-[#4C1D95]/80 to-[#120A24]",
    fallbackAccent: "text-[#C4B5FD]",
    aliases: [
      "fitness",
      "gym",
      "workout",
      "pilates",
      "yoga",
      "training",
      "health",
      "thehinh",
      "suckhoe",
    ],
  },
  beauty: {
    label: "Beauty",
    badgeBg: "bg-gradient-to-br from-[#10B981] to-[#047857]",
    fallbackBg: "from-[#022C22] via-[#065F46]/80 to-[#071814]",
    fallbackAccent: "text-[#6EE7B7]",
    aliases: [
      "beauty",
      "skincare",
      "selfcare",
      "wellness",
      "spa",
      "cosmetics",
      "makeup",
      "perfume",
      "garden",
      "nature",
      "zen",
      "aroma",
      "lamdep",
      "mypham",
      "chamsocda",
      "caycanh",
    ],
  },
  gift: {
    label: "Gift",
    badgeBg: "bg-gradient-to-br from-[#F43F5E] to-[#BE123C]",
    fallbackBg: "from-[#4C0519] via-[#881337]/80 to-[#190910]",
    fallbackAccent: "text-[#FDA4AF]",
    aliases: [
      "gift",
      "gifts",
      "romance",
      "romantic",
      "love",
      "heart",
      "valentine",
      "present",
      "souvenir",
      "quatang",
    ],
  },
  sports: {
    label: "Sports",
    badgeBg: "bg-gradient-to-br from-[#0EA5E9] to-[#0369A1]",
    fallbackBg: "from-[#082F49] via-[#0C4A6E]/80 to-[#081522]",
    fallbackAccent: "text-[#7DD3FC]",
    aliases: [
      "sports",
      "sport",
      "pickleball",
      "tennis",
      "paddle",
      "golf",
      "running",
      "cycling",
      "outdoor",
      "outdoors",
      "camping",
      "travel",
      "thethao",
      "dangoai",
      "dulich",
    ],
  },
  gaming: {
    label: "Gaming",
    badgeBg: "bg-gradient-to-br from-[#7C3AED] to-[#4338CA]",
    fallbackBg: "from-[#1E1B4B] via-[#312E81]/80 to-[#0C0B22]",
    fallbackAccent: "text-[#A5B4FC]",
    aliases: [
      "gaming",
      "game",
      "games",
      "dice",
      "dices",
      "dnd",
      "rpg",
      "boardgame",
      "esports",
      "toys",
      "toy",
      "collectibles",
      "dochoi",
    ],
  },
  fashion: {
    label: "Fashion",
    badgeBg: "bg-gradient-to-br from-[#D946EF] to-[#A21CAF]",
    fallbackBg: "from-[#4A044E] via-[#701A75]/80 to-[#18071C]",
    fallbackAccent: "text-[#F0ABFC]",
    aliases: [
      "fashion",
      "clothing",
      "clothes",
      "apparel",
      "shoes",
      "sneakers",
      "bags",
      "jewelry",
      "watches",
      "eyewear",
      "accessories",
      "thoitrang",
      "quanao",
      "giaydep",
      "trangsuc",
      "tuixach",
    ],
  },
  desk: {
    label: "Desk",
    badgeBg: "bg-gradient-to-br from-[#06B6D4] to-[#0E7490]",
    fallbackBg: "from-[#083344] via-[#155E75]/80 to-[#07161E]",
    fallbackAccent: "text-[#67E8F9]",
    aliases: [
      "desk",
      "office",
      "workspace",
      "setup",
      "laptop",
      "computer",
      "pc",
      "camera",
      "digital",
      "software",
      "vanphong",
      "mayanh",
    ],
  },
  pets: {
    label: "Pets",
    badgeBg: "bg-gradient-to-br from-[#F97316] to-[#C2410C]",
    fallbackBg: "from-[#431407] via-[#7C2D12]/80 to-[#190C07]",
    fallbackAccent: "text-[#FDBA74]",
    aliases: ["pets", "pet", "dog", "cat", "paw", "thucung", "chomeo"],
  },
  baby: {
    label: "Baby",
    badgeBg: "bg-gradient-to-br from-[#38BDF8] to-[#0284C7]",
    fallbackBg: "from-[#082F49] via-[#075985]/80 to-[#091522]",
    fallbackAccent: "text-[#BAE6FD]",
    aliases: ["baby", "kids", "family", "mom", "nursery", "mevabe", "treem"],
  },
  books: {
    label: "Books",
    badgeBg: "bg-gradient-to-br from-[#6366F1] to-[#3730A3]",
    fallbackBg: "from-[#1E1B4B] via-[#3730A3]/80 to-[#0C0B22]",
    fallbackAccent: "text-[#C7D2FE]",
    aliases: [
      "books",
      "book",
      "reading",
      "art",
      "stationery",
      "journal",
      "education",
      "course",
      "sach",
      "giaoduc",
      "nghethuat",
    ],
  },
  music: {
    label: "Music",
    badgeBg: "bg-gradient-to-br from-[#EC4899] to-[#9D174D]",
    fallbackBg: "from-[#500724] via-[#9D174D]/75 to-[#1B0812]",
    fallbackAccent: "text-[#FBCFE8]",
    aliases: ["music", "audio", "headphone", "headphones", "speaker", "amnhac", "amthanh"],
  },
  auto: {
    label: "Auto",
    badgeBg: "bg-gradient-to-br from-[#64748B] to-[#334155]",
    fallbackBg: "from-[#0F172A] via-[#1E293B]/85 to-[#090D16]",
    fallbackAccent: "text-[#CBD5E1]",
    aliases: ["auto", "car", "cars", "automotive", "bike", "moto", "oto", "xehoi"],
  },
  deals: {
    label: "Deals",
    badgeBg: "bg-gradient-to-br from-[#FF7A18] to-[#DC2626]",
    fallbackBg: "from-[#450A0A] via-[#7C2D12]/80 to-[#180A0C]",
    fallbackAccent: "text-[#FDBA74]",
    aliases: [
      "deals",
      "deal",
      "sale",
      "flash",
      "flashsale",
      "promo",
      "discount",
      "store",
      "shop",
      "website",
      "other",
      "khuyenmai",
      "giamgia",
    ],
  },
} as const satisfies Record<string, CategoryIconMeta>;

export type CategoryIconType = keyof typeof CATEGORY_ICON_MAP;

export const CATEGORY_ICON_TYPES = Object.keys(
  CATEGORY_ICON_MAP,
) as CategoryIconType[];

const CATEGORY_ALIAS_LOOKUP: Record<string, CategoryIconType> = (() => {
  const map: Record<string, CategoryIconType> = {};
  for (const key of CATEGORY_ICON_TYPES) {
    map[key] = key;
    for (const alias of CATEGORY_ICON_MAP[key].aliases) {
      map[normalizeCategoryKey(alias)] = key;
    }
  }
  return map;
})();

const CHANNEL_PLATFORM_TO_CATEGORY: Partial<Record<ChannelPlatform, CategoryIconType>> = {
  [ChannelPlatform.Tech]: "tech",
  [ChannelPlatform.Camera]: "tech",
  [ChannelPlatform.Craft]: "craft",
  [ChannelPlatform.Coffee]: "coffee",
  [ChannelPlatform.Drinkware]: "coffee",
  [ChannelPlatform.Home]: "home",
  [ChannelPlatform.Ergonomic]: "home",
  [ChannelPlatform.Lighting]: "home",
  [ChannelPlatform.Cleaning]: "home",
  [ChannelPlatform.Tools]: "home",
  [ChannelPlatform.Bedding]: "home",
  [ChannelPlatform.SmartHome]: "home",
  [ChannelPlatform.RealEstate]: "home",
  [ChannelPlatform.Food]: "food",
  [ChannelPlatform.Lunch]: "food",
  [ChannelPlatform.Kitchen]: "food",
  [ChannelPlatform.Fitness]: "fitness",
  [ChannelPlatform.Health]: "fitness",
  [ChannelPlatform.Beauty]: "beauty",
  [ChannelPlatform.Skincare]: "beauty",
  [ChannelPlatform.Garden]: "beauty",
  [ChannelPlatform.Gift]: "gift",
  [ChannelPlatform.Sports]: "sports",
  [ChannelPlatform.Outdoor]: "sports",
  [ChannelPlatform.Travel]: "sports",
  [ChannelPlatform.Gaming]: "gaming",
  [ChannelPlatform.Toys]: "gaming",
  [ChannelPlatform.Fashion]: "fashion",
  [ChannelPlatform.Jewelry]: "fashion",
  [ChannelPlatform.Shoes]: "fashion",
  [ChannelPlatform.Watches]: "fashion",
  [ChannelPlatform.Bags]: "fashion",
  [ChannelPlatform.Eyewear]: "fashion",
  [ChannelPlatform.Desk]: "desk",
  [ChannelPlatform.Digital]: "desk",
  [ChannelPlatform.Finance]: "desk",
  [ChannelPlatform.Pets]: "pets",
  [ChannelPlatform.Baby]: "baby",
  [ChannelPlatform.Books]: "books",
  [ChannelPlatform.Art]: "books",
  [ChannelPlatform.Education]: "books",
  [ChannelPlatform.Music]: "music",
  [ChannelPlatform.Audio]: "music",
  [ChannelPlatform.Auto]: "auto",
  [ChannelPlatform.Deals]: "deals",
};

/**
 * Parses a raw Google Sheet Column 4 category value into a typed `CategoryIconType`.
 * Uses exact normalized key/alias matching by default so arbitrary non-category data
 * in Column 4 never false-matches short aliases.
 */
export function parseCategoryIconType(
  raw: string | null | undefined,
  options?: { allowSubstring?: boolean },
): CategoryIconType | null {
  const key = normalizeCategoryKey(raw ?? undefined);
  if (!key) return null;
  if (CATEGORY_ALIAS_LOOKUP[key]) {
    return CATEGORY_ALIAS_LOOKUP[key];
  }
  if (options?.allowSubstring) {
    for (const [alias, category] of Object.entries(CATEGORY_ALIAS_LOOKUP)) {
      if (alias.length >= 3 && key.includes(alias)) {
        return category;
      }
    }
  }
  return null;
}

/**
 * Resolves the best `CategoryIconType` for a link item:
 * 1. Explicit Category from Google Sheets Col 4 (Row 2+) via exact match
 * 2. Matched `ChannelPlatform` niche
 * 3. Keyword fallback from title/desc/URL
 * 4. Default `"deals"`
 */
export function resolveCategoryIconType(
  rawCategory?: string | null,
  platform?: ChannelPlatform,
  titleOrDesc?: string,
  url?: string,
): CategoryIconType {
  const fromRaw = parseCategoryIconType(rawCategory);
  if (fromRaw) return fromRaw;

  if (platform && CHANNEL_PLATFORM_TO_CATEGORY[platform]) {
    return CHANNEL_PLATFORM_TO_CATEGORY[platform]!;
  }

  const combined = `${titleOrDesc || ""} ${url || ""}`.trim();
  if (combined) {
    const fromText = parseCategoryIconType(combined, { allowSubstring: true });
    if (fromText) return fromText;
  }

  return "deals";
}

export function getCategoryIconMeta(
  category: CategoryIconType | string | undefined,
): CategoryIconMeta {
  if (category && category in CATEGORY_ICON_MAP) {
    return CATEGORY_ICON_MAP[category as CategoryIconType];
  }
  return CATEGORY_ICON_MAP.deals;
}
