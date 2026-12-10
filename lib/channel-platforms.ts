export enum ChannelPlatform {
  // General & Marketplaces
  Website = "website",
  Store = "store",
  Shopee = "shopee",
  Lazada = "lazada",
  Amazon = "amazon",
  Etsy = "etsy",

  // Social & Creator Channels
  TikTok = "tiktok",
  YouTube = "youtube",
  Facebook = "facebook",
  Instagram = "instagram",
  Threads = "threads",
  Pinterest = "pinterest",
  X = "x",
  Telegram = "telegram",
  Zalo = "zalo",
  WhatsApp = "whatsapp",
  Discord = "discord",
  LinkedIn = "linkedin",
  GitHub = "github",
  Spotify = "spotify",
  Twitch = "twitch",
  KoFi = "kofi",
  BuyMeACoffee = "buymeacoffee",
  Patreon = "patreon",
  Gmail = "gmail",
  Email = "email",

  // Food & Beverage Niches
  Coffee = "coffee",
  Food = "food",
  Lunch = "lunch",
  Kitchen = "kitchen",
  Drinkware = "drinkware",

  // Fashion & Beauty Niches
  Fashion = "fashion",
  Beauty = "beauty",
  Skincare = "skincare",
  Jewelry = "jewelry",
  Shoes = "shoes",
  Watches = "watches",
  Bags = "bags",
  Eyewear = "eyewear",

  // Home, Living & DIY Niches
  Home = "home",
  Lighting = "lighting",
  Garden = "garden",
  Cleaning = "cleaning",
  Tools = "tools",
  Bedding = "bedding",

  // Tech, Desk & Gaming Niches
  Tech = "tech",
  Desk = "desk",
  Gaming = "gaming",
  Audio = "audio",
  Camera = "camera",
  SmartHome = "smarthome",

  // Health, Fitness & Outdoors Niches
  Fitness = "fitness",
  Health = "health",
  Sports = "sports",
  Outdoor = "outdoor",
  Travel = "travel",
  Ergonomic = "ergonomic",

  // Hobbies, Family & Lifestyle Niches
  Craft = "craft",
  Art = "art",
  Pets = "pets",
  Baby = "baby",
  Toys = "toys",
  Books = "books",
  Music = "music",
  Auto = "auto",

  // Digital, Services & Deals Niches
  Digital = "digital",
  Education = "education",
  Finance = "finance",
  Gift = "gift",
  Deals = "deals",
  RealEstate = "realestate",
}

export const SOCIAL_PLATFORMS = new Set<ChannelPlatform>([
  ChannelPlatform.YouTube,
  ChannelPlatform.Facebook,
  ChannelPlatform.TikTok,
  ChannelPlatform.Instagram,
  ChannelPlatform.Threads,
  ChannelPlatform.Pinterest,
  ChannelPlatform.X,
  ChannelPlatform.Telegram,
  ChannelPlatform.Zalo,
  ChannelPlatform.Discord,
  ChannelPlatform.LinkedIn,
  ChannelPlatform.GitHub,
  ChannelPlatform.Twitch,
]);

/**
 * Normalizes a Column 3 category/icon value from Google Sheets
 * (strips Vietnamese diacritics, lowercases, removes spaces/punctuation).
 */
export function normalizeCategoryKey(raw: string | undefined): string {
  if (!raw) return "";
  return raw
    .trim()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "d")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "");
}

const ICON_ALIAS_MAP: Record<string, ChannelPlatform> = {
  // General & Marketplaces
  website: ChannelPlatform.Website,
  web: ChannelPlatform.Website,
  site: ChannelPlatform.Website,
  globe: ChannelPlatform.Website,
  link: ChannelPlatform.Website,

  store: ChannelPlatform.Store,
  shop: ChannelPlatform.Store,
  cart: ChannelPlatform.Store,
  cuahang: ChannelPlatform.Store,
  shopping: ChannelPlatform.Store,
  gumroad: ChannelPlatform.Store,
  shopify: ChannelPlatform.Store,

  shopee: ChannelPlatform.Shopee,
  lazada: ChannelPlatform.Lazada,
  amazon: ChannelPlatform.Amazon,
  amzn: ChannelPlatform.Amazon,
  etsy: ChannelPlatform.Etsy,

  // Social & Creator Channels
  tiktok: ChannelPlatform.TikTok,
  tt: ChannelPlatform.TikTok,
  youtube: ChannelPlatform.YouTube,
  yt: ChannelPlatform.YouTube,
  facebook: ChannelPlatform.Facebook,
  fb: ChannelPlatform.Facebook,
  messenger: ChannelPlatform.Facebook,
  instagram: ChannelPlatform.Instagram,
  ig: ChannelPlatform.Instagram,
  insta: ChannelPlatform.Instagram,
  threads: ChannelPlatform.Threads,
  pinterest: ChannelPlatform.Pinterest,
  pin: ChannelPlatform.Pinterest,
  x: ChannelPlatform.X,
  twitter: ChannelPlatform.X,
  telegram: ChannelPlatform.Telegram,
  tg: ChannelPlatform.Telegram,
  zalo: ChannelPlatform.Zalo,
  whatsapp: ChannelPlatform.WhatsApp,
  wa: ChannelPlatform.WhatsApp,
  discord: ChannelPlatform.Discord,
  linkedin: ChannelPlatform.LinkedIn,
  github: ChannelPlatform.GitHub,
  spotify: ChannelPlatform.Spotify,
  twitch: ChannelPlatform.Twitch,
  kofi: ChannelPlatform.KoFi,
  buymeacoffee: ChannelPlatform.BuyMeACoffee,
  bmc: ChannelPlatform.BuyMeACoffee,
  patreon: ChannelPlatform.Patreon,
  gmail: ChannelPlatform.Gmail,
  googlemail: ChannelPlatform.Gmail,
  contact: ChannelPlatform.Email,
  email: ChannelPlatform.Email,
  mail: ChannelPlatform.Email,
  lienhe: ChannelPlatform.Email,

  // Food & Beverage
  coffee: ChannelPlatform.Coffee,
  espresso: ChannelPlatform.Coffee,
  cafe: ChannelPlatform.Coffee,
  caphe: ChannelPlatform.Coffee,
  barista: ChannelPlatform.Coffee,
  tea: ChannelPlatform.Coffee,
  tra: ChannelPlatform.Coffee,

  food: ChannelPlatform.Food,
  doan: ChannelPlatform.Food,
  amthuc: ChannelPlatform.Food,
  snack: ChannelPlatform.Food,
  snacks: ChannelPlatform.Food,
  bakery: ChannelPlatform.Food,
  restaurant: ChannelPlatform.Food,
  nhahang: ChannelPlatform.Food,
  gourmet: ChannelPlatform.Food,

  lunch: ChannelPlatform.Lunch,
  bento: ChannelPlatform.Lunch,
  lunchbox: ChannelPlatform.Lunch,
  mealprep: ChannelPlatform.Lunch,
  hopcom: ChannelPlatform.Lunch,

  kitchen: ChannelPlatform.Kitchen,
  nhabep: ChannelPlatform.Kitchen,
  dobep: ChannelPlatform.Kitchen,
  cookware: ChannelPlatform.Kitchen,
  cooking: ChannelPlatform.Kitchen,
  dining: ChannelPlatform.Kitchen,
  chef: ChannelPlatform.Kitchen,

  drinkware: ChannelPlatform.Drinkware,
  drink: ChannelPlatform.Drinkware,
  drinks: ChannelPlatform.Drinkware,
  douong: ChannelPlatform.Drinkware,
  tumbler: ChannelPlatform.Drinkware,
  bottle: ChannelPlatform.Drinkware,
  binhnuoc: ChannelPlatform.Drinkware,
  mug: ChannelPlatform.Drinkware,
  wine: ChannelPlatform.Drinkware,

  // Fashion & Beauty
  fashion: ChannelPlatform.Fashion,
  thoitrang: ChannelPlatform.Fashion,
  clothing: ChannelPlatform.Fashion,
  clothes: ChannelPlatform.Fashion,
  quanao: ChannelPlatform.Fashion,
  apparel: ChannelPlatform.Fashion,
  streetwear: ChannelPlatform.Fashion,
  outfit: ChannelPlatform.Fashion,

  beauty: ChannelPlatform.Beauty,
  lamdep: ChannelPlatform.Beauty,
  makeup: ChannelPlatform.Beauty,
  trangdiem: ChannelPlatform.Beauty,
  cosmetics: ChannelPlatform.Beauty,
  mypham: ChannelPlatform.Beauty,
  perfume: ChannelPlatform.Beauty,
  nuochoa: ChannelPlatform.Beauty,

  skincare: ChannelPlatform.Skincare,
  chamsocda: ChannelPlatform.Skincare,
  spa: ChannelPlatform.Skincare,
  serum: ChannelPlatform.Skincare,
  facial: ChannelPlatform.Skincare,
  duongda: ChannelPlatform.Skincare,

  jewelry: ChannelPlatform.Jewelry,
  jewellery: ChannelPlatform.Jewelry,
  trangsuc: ChannelPlatform.Jewelry,
  accessories: ChannelPlatform.Jewelry,
  phukien: ChannelPlatform.Jewelry,
  diamond: ChannelPlatform.Jewelry,
  ring: ChannelPlatform.Jewelry,

  shoes: ChannelPlatform.Shoes,
  sneakers: ChannelPlatform.Shoes,
  sneaker: ChannelPlatform.Shoes,
  footwear: ChannelPlatform.Shoes,
  giay: ChannelPlatform.Shoes,
  giaydep: ChannelPlatform.Shoes,
  boots: ChannelPlatform.Shoes,

  watches: ChannelPlatform.Watches,
  watch: ChannelPlatform.Watches,
  dongho: ChannelPlatform.Watches,
  smartwatch: ChannelPlatform.Watches,
  timepiece: ChannelPlatform.Watches,

  bags: ChannelPlatform.Bags,
  bag: ChannelPlatform.Bags,
  tuixach: ChannelPlatform.Bags,
  tui: ChannelPlatform.Bags,
  balo: ChannelPlatform.Bags,
  backpack: ChannelPlatform.Bags,
  handbag: ChannelPlatform.Bags,
  wallet: ChannelPlatform.Bags,

  eyewear: ChannelPlatform.Eyewear,
  glasses: ChannelPlatform.Eyewear,
  sunglasses: ChannelPlatform.Eyewear,
  kinhmat: ChannelPlatform.Eyewear,
  matkinh: ChannelPlatform.Eyewear,

  // Home, Living & DIY
  home: ChannelPlatform.Home,
  homedecor: ChannelPlatform.Home,
  decor: ChannelPlatform.Home,
  noithat: ChannelPlatform.Home,
  nhacua: ChannelPlatform.Home,
  giadung: ChannelPlatform.Home,
  furniture: ChannelPlatform.Home,
  living: ChannelPlatform.Home,

  lighting: ChannelPlatform.Lighting,
  light: ChannelPlatform.Lighting,
  lamp: ChannelPlatform.Lighting,
  lamps: ChannelPlatform.Lighting,
  den: ChannelPlatform.Lighting,
  led: ChannelPlatform.Lighting,

  garden: ChannelPlatform.Garden,
  gardening: ChannelPlatform.Garden,
  plants: ChannelPlatform.Garden,
  plant: ChannelPlatform.Garden,
  caycanh: ChannelPlatform.Garden,
  sanvuon: ChannelPlatform.Garden,
  flower: ChannelPlatform.Garden,
  hoa: ChannelPlatform.Garden,
  eco: ChannelPlatform.Garden,

  cleaning: ChannelPlatform.Cleaning,
  clean: ChannelPlatform.Cleaning,
  vesinh: ChannelPlatform.Cleaning,
  dondep: ChannelPlatform.Cleaning,
  laundry: ChannelPlatform.Cleaning,
  storage: ChannelPlatform.Cleaning,
  organizer: ChannelPlatform.Cleaning,

  tools: ChannelPlatform.Tools,
  tool: ChannelPlatform.Tools,
  diy: ChannelPlatform.Tools,
  dungcu: ChannelPlatform.Tools,
  suachua: ChannelPlatform.Tools,
  hardware: ChannelPlatform.Tools,
  workshop: ChannelPlatform.Tools,

  bedding: ChannelPlatform.Bedding,
  sleep: ChannelPlatform.Bedding,
  bedroom: ChannelPlatform.Bedding,
  phongngu: ChannelPlatform.Bedding,
  changagoi: ChannelPlatform.Bedding,
  pillow: ChannelPlatform.Bedding,
  mattress: ChannelPlatform.Bedding,

  // Tech, Desk & Gaming
  tech: ChannelPlatform.Tech,
  technology: ChannelPlatform.Tech,
  congnghe: ChannelPlatform.Tech,
  gadgets: ChannelPlatform.Tech,
  gadget: ChannelPlatform.Tech,
  electronics: ChannelPlatform.Tech,
  dientu: ChannelPlatform.Tech,
  phone: ChannelPlatform.Tech,
  dienthoai: ChannelPlatform.Tech,

  desk: ChannelPlatform.Desk,
  workspace: ChannelPlatform.Desk,
  desksetup: ChannelPlatform.Desk,
  setup: ChannelPlatform.Desk,
  office: ChannelPlatform.Desk,
  vanphong: ChannelPlatform.Desk,
  laptop: ChannelPlatform.Desk,
  computer: ChannelPlatform.Desk,
  pc: ChannelPlatform.Desk,

  gaming: ChannelPlatform.Gaming,
  game: ChannelPlatform.Gaming,
  games: ChannelPlatform.Gaming,
  esports: ChannelPlatform.Gaming,
  console: ChannelPlatform.Gaming,
  gamer: ChannelPlatform.Gaming,

  audio: ChannelPlatform.Audio,
  amthanh: ChannelPlatform.Audio,
  headphone: ChannelPlatform.Audio,
  headphones: ChannelPlatform.Audio,
  tainghe: ChannelPlatform.Audio,
  speaker: ChannelPlatform.Audio,
  loa: ChannelPlatform.Audio,
  earbuds: ChannelPlatform.Audio,

  camera: ChannelPlatform.Camera,
  mayanh: ChannelPlatform.Camera,
  photo: ChannelPlatform.Camera,
  photography: ChannelPlatform.Camera,
  video: ChannelPlatform.Camera,
  vlog: ChannelPlatform.Camera,
  filmmaking: ChannelPlatform.Camera,

  smarthome: ChannelPlatform.SmartHome,
  nhathongminh: ChannelPlatform.SmartHome,
  iot: ChannelPlatform.SmartHome,
  smart: ChannelPlatform.SmartHome,
  security: ChannelPlatform.SmartHome,

  // Health, Fitness & Outdoors
  fitness: ChannelPlatform.Fitness,
  gym: ChannelPlatform.Fitness,
  workout: ChannelPlatform.Fitness,
  thehinh: ChannelPlatform.Fitness,
  pilates: ChannelPlatform.Fitness,
  yoga: ChannelPlatform.Fitness,

  health: ChannelPlatform.Health,
  suckhoe: ChannelPlatform.Health,
  wellness: ChannelPlatform.Health,
  supplement: ChannelPlatform.Health,
  supplements: ChannelPlatform.Health,
  vitamins: ChannelPlatform.Health,
  vitamin: ChannelPlatform.Health,
  medical: ChannelPlatform.Health,

  sports: ChannelPlatform.Sports,
  sport: ChannelPlatform.Sports,
  thethao: ChannelPlatform.Sports,
  running: ChannelPlatform.Sports,
  cycling: ChannelPlatform.Sports,
  pickleball: ChannelPlatform.Sports,
  tennis: ChannelPlatform.Sports,
  golf: ChannelPlatform.Sports,

  outdoor: ChannelPlatform.Outdoor,
  outdoors: ChannelPlatform.Outdoor,
  camping: ChannelPlatform.Outdoor,
  camtrai: ChannelPlatform.Outdoor,
  hiking: ChannelPlatform.Outdoor,
  dangoai: ChannelPlatform.Outdoor,
  adventure: ChannelPlatform.Outdoor,

  travel: ChannelPlatform.Travel,
  dulich: ChannelPlatform.Travel,
  vacation: ChannelPlatform.Travel,
  hotel: ChannelPlatform.Travel,
  flight: ChannelPlatform.Travel,
  luggage: ChannelPlatform.Travel,
  vali: ChannelPlatform.Travel,

  ergonomic: ChannelPlatform.Ergonomic,
  ergo: ChannelPlatform.Ergonomic,
  comfort: ChannelPlatform.Ergonomic,
  congthaihoc: ChannelPlatform.Ergonomic,
  grip: ChannelPlatform.Ergonomic,

  // Hobbies, Family & Lifestyle
  craft: ChannelPlatform.Craft,
  crafts: ChannelPlatform.Craft,
  crochet: ChannelPlatform.Craft,
  handmade: ChannelPlatform.Craft,
  thucong: ChannelPlatform.Craft,
  danlen: ChannelPlatform.Craft,
  yarn: ChannelPlatform.Craft,
  sewing: ChannelPlatform.Craft,

  art: ChannelPlatform.Art,
  nghethuat: ChannelPlatform.Art,
  design: ChannelPlatform.Art,
  thietke: ChannelPlatform.Art,
  painting: ChannelPlatform.Art,
  drawing: ChannelPlatform.Art,
  stationery: ChannelPlatform.Art,
  vanphongpham: ChannelPlatform.Art,

  pets: ChannelPlatform.Pets,
  pet: ChannelPlatform.Pets,
  thucung: ChannelPlatform.Pets,
  dog: ChannelPlatform.Pets,
  cat: ChannelPlatform.Pets,
  chomeo: ChannelPlatform.Pets,

  baby: ChannelPlatform.Baby,
  kids: ChannelPlatform.Baby,
  mevabe: ChannelPlatform.Baby,
  treem: ChannelPlatform.Baby,
  mom: ChannelPlatform.Baby,
  nursery: ChannelPlatform.Baby,

  toys: ChannelPlatform.Toys,
  toy: ChannelPlatform.Toys,
  dochoi: ChannelPlatform.Toys,
  plush: ChannelPlatform.Toys,
  figure: ChannelPlatform.Toys,
  collectibles: ChannelPlatform.Toys,
  lego: ChannelPlatform.Toys,

  books: ChannelPlatform.Books,
  book: ChannelPlatform.Books,
  sach: ChannelPlatform.Books,
  reading: ChannelPlatform.Books,
  ebook: ChannelPlatform.Books,
  journal: ChannelPlatform.Books,
  notebook: ChannelPlatform.Books,

  music: ChannelPlatform.Music,
  amnhac: ChannelPlatform.Music,
  guitar: ChannelPlatform.Music,
  nhaccu: ChannelPlatform.Music,
  vinyl: ChannelPlatform.Music,
  instrument: ChannelPlatform.Music,

  auto: ChannelPlatform.Auto,
  car: ChannelPlatform.Auto,
  cars: ChannelPlatform.Auto,
  automotive: ChannelPlatform.Auto,
  oto: ChannelPlatform.Auto,
  xehoi: ChannelPlatform.Auto,
  xemay: ChannelPlatform.Auto,
  moto: ChannelPlatform.Auto,
  bike: ChannelPlatform.Auto,

  // Digital, Services & Deals
  digital: ChannelPlatform.Digital,
  software: ChannelPlatform.Digital,
  saas: ChannelPlatform.Digital,
  app: ChannelPlatform.Digital,
  apps: ChannelPlatform.Digital,
  template: ChannelPlatform.Digital,
  templates: ChannelPlatform.Digital,
  notion: ChannelPlatform.Digital,
  ai: ChannelPlatform.Digital,
  so: ChannelPlatform.Digital,

  education: ChannelPlatform.Education,
  edu: ChannelPlatform.Education,
  giaoduc: ChannelPlatform.Education,
  course: ChannelPlatform.Education,
  courses: ChannelPlatform.Education,
  khoahoc: ChannelPlatform.Education,
  learning: ChannelPlatform.Education,
  coaching: ChannelPlatform.Education,

  finance: ChannelPlatform.Finance,
  taichinh: ChannelPlatform.Finance,
  invest: ChannelPlatform.Finance,
  investing: ChannelPlatform.Finance,
  crypto: ChannelPlatform.Finance,
  business: ChannelPlatform.Finance,
  kinhdoanh: ChannelPlatform.Finance,
  fintech: ChannelPlatform.Finance,

  gift: ChannelPlatform.Gift,
  gifts: ChannelPlatform.Gift,
  quatang: ChannelPlatform.Gift,
  present: ChannelPlatform.Gift,
  souvenir: ChannelPlatform.Gift,

  deals: ChannelPlatform.Deals,
  deal: ChannelPlatform.Deals,
  sale: ChannelPlatform.Deals,
  discount: ChannelPlatform.Deals,
  coupon: ChannelPlatform.Deals,
  voucher: ChannelPlatform.Deals,
  promo: ChannelPlatform.Deals,
  khuyenmai: ChannelPlatform.Deals,
  giamgia: ChannelPlatform.Deals,
  uudai: ChannelPlatform.Deals,

  realestate: ChannelPlatform.RealEstate,
  batdongsan: ChannelPlatform.RealEstate,
  property: ChannelPlatform.RealEstate,
  apartment: ChannelPlatform.RealEstate,
  canho: ChannelPlatform.RealEstate,
  house: ChannelPlatform.RealEstate,
};

interface DomainRule {
  domains: string[];
  platform: ChannelPlatform;
}

export const CHANNEL_DOMAIN_RULES: DomainRule[] = [
  { domains: ["youtube.com", "youtu.be"], platform: ChannelPlatform.YouTube },
  { domains: ["tiktok.com"], platform: ChannelPlatform.TikTok },
  {
    domains: ["facebook.com", "fb.com", "fb.me", "m.me", "messenger.com"],
    platform: ChannelPlatform.Facebook,
  },
  {
    domains: ["instagram.com", "instagr.am"],
    platform: ChannelPlatform.Instagram,
  },
  {
    domains: ["threads.net", "threads.com"],
    platform: ChannelPlatform.Threads,
  },
  { domains: ["pinterest.com", "pin.it"], platform: ChannelPlatform.Pinterest },
  { domains: ["ko-fi.com", "kofi.com"], platform: ChannelPlatform.KoFi },
  {
    domains: ["buymeacoffee.com", "bmc.link"],
    platform: ChannelPlatform.BuyMeACoffee,
  },
  {
    domains: ["mail.google.com", "gmail.com"],
    platform: ChannelPlatform.Gmail,
  },
  { domains: ["x.com", "twitter.com"], platform: ChannelPlatform.X },
  {
    domains: ["t.me", "telegram.me", "telegram.org"],
    platform: ChannelPlatform.Telegram,
  },
  { domains: ["zalo.me"], platform: ChannelPlatform.Zalo },
  {
    domains: [
      "shopee.vn",
      "shopee.com",
      "shopee.sg",
      "shopee.co.id",
      "shopee.co.th",
      "shopee.ph",
      "shopee.com.my",
      "shp.ee",
    ],
    platform: ChannelPlatform.Shopee,
  },
  {
    domains: [
      "lazada.vn",
      "lazada.com",
      "lazada.sg",
      "lazada.co.th",
      "lazada.com.my",
      "lazada.co.id",
      "lazada.com.ph",
    ],
    platform: ChannelPlatform.Lazada,
  },
  {
    domains: [
      "amazon.com",
      "amzn.to",
      "amazon.co.uk",
      "amazon.co.jp",
      "amazon.de",
      "amazon.ca",
    ],
    platform: ChannelPlatform.Amazon,
  },
  { domains: ["etsy.com"], platform: ChannelPlatform.Etsy },
  {
    domains: ["discord.gg", "discord.com", "discordapp.com"],
    platform: ChannelPlatform.Discord,
  },
  { domains: ["linkedin.com", "lnkd.in"], platform: ChannelPlatform.LinkedIn },
  { domains: ["github.com"], platform: ChannelPlatform.GitHub },
  { domains: ["wa.me", "whatsapp.com"], platform: ChannelPlatform.WhatsApp },
  { domains: ["spotify.com"], platform: ChannelPlatform.Spotify },
  { domains: ["patreon.com"], platform: ChannelPlatform.Patreon },
  { domains: ["twitch.tv"], platform: ChannelPlatform.Twitch },
  {
    domains: ["gumroad.com", "myshopify.com", "shopify.com"],
    platform: ChannelPlatform.Store,
  },
];

interface EnrichedStoreMeta {
  title: string;
  subtitle: string;
  platform: ChannelPlatform;
}

const KNOWN_STORE_PRESETS: Record<string, EnrichedStoreMeta> = {
  "espressocraft.site": {
    title: "EspressoCraft",
    subtitle: "Home espresso tools & barista gear",
    platform: ChannelPlatform.Coffee,
  },
  "crochetaura.site": {
    title: "CrochetAura",
    subtitle: "Cozy crochet kits, yarns & handmade crafts",
    platform: ChannelPlatform.Craft,
  },
  "fitcompact.space": {
    title: "FitCompact",
    subtitle: "Compact home fitness & smart workout gear",
    platform: ChannelPlatform.Fitness,
  },
  "comfortgrip.site": {
    title: "ComfortGrip",
    subtitle: "Ergonomic grip & everyday comfort accessories",
    platform: ChannelPlatform.Ergonomic,
  },
  "lunchnest.space": {
    title: "LunchNest",
    subtitle: "Insulated bento boxes & meal-prep essentials",
    platform: ChannelPlatform.Lunch,
  },
};

function hostMatchesDomain(hostname: string, targetDomain: string): boolean {
  return hostname === targetDomain || hostname.endsWith(`.${targetDomain}`);
}

export function matchPlatformByCategory(
  rawCategory: string | undefined,
): ChannelPlatform | null {
  const key = normalizeCategoryKey(rawCategory);
  if (!key) return null;
  if (ICON_ALIAS_MAP[key]) {
    return ICON_ALIAS_MAP[key];
  }
  return null;
}

export function matchPlatformByUrl(url: string): ChannelPlatform | null {
  const trimmed = url.trim();
  if (!trimmed) return null;

  if (trimmed.toLowerCase().startsWith("mailto:")) {
    const emailAddress = trimmed.slice(7).toLowerCase();
    if (
      emailAddress.endsWith("@gmail.com") ||
      emailAddress.endsWith("@googlemail.com")
    ) {
      return ChannelPlatform.Gmail;
    }
    return ChannelPlatform.Email;
  }

  try {
    const parsed = new URL(trimmed);
    const hostname = parsed.hostname.toLowerCase().replace(/^www\./, "");
    if (KNOWN_STORE_PRESETS[hostname]) {
      return KNOWN_STORE_PRESETS[hostname].platform;
    }
    for (const rule of CHANNEL_DOMAIN_RULES) {
      if (rule.domains.some((domain) => hostMatchesDomain(hostname, domain))) {
        return rule.platform;
      }
    }
  } catch {
    return null;
  }

  return null;
}

const PLATFORM_DISPLAY_NAMES: Partial<Record<ChannelPlatform, string>> = {
  [ChannelPlatform.YouTube]: "YouTube",
  [ChannelPlatform.TikTok]: "TikTok",
  [ChannelPlatform.Facebook]: "Facebook",
  [ChannelPlatform.Instagram]: "Instagram",
  [ChannelPlatform.Threads]: "Threads",
  [ChannelPlatform.Pinterest]: "Pinterest",
  [ChannelPlatform.KoFi]: "Ko-fi",
  [ChannelPlatform.BuyMeACoffee]: "Buy Me a Coffee",
  [ChannelPlatform.Gmail]: "Gmail",
  [ChannelPlatform.Email]: "Email",
  [ChannelPlatform.X]: "X",
  [ChannelPlatform.Telegram]: "Telegram",
  [ChannelPlatform.Zalo]: "Zalo",
  [ChannelPlatform.Shopee]: "Shopee",
  [ChannelPlatform.Lazada]: "Lazada",
  [ChannelPlatform.Amazon]: "Amazon",
  [ChannelPlatform.Etsy]: "Etsy",
  [ChannelPlatform.Discord]: "Discord",
  [ChannelPlatform.LinkedIn]: "LinkedIn",
  [ChannelPlatform.GitHub]: "GitHub",
  [ChannelPlatform.WhatsApp]: "WhatsApp",
  [ChannelPlatform.Spotify]: "Spotify",
  [ChannelPlatform.Patreon]: "Patreon",
  [ChannelPlatform.Twitch]: "Twitch",
};

interface KeywordNicheRule {
  keywords: string[];
  platform: ChannelPlatform;
  defaultSubtitle: string;
}

const KEYWORD_NICHE_RULES: KeywordNicheRule[] = [
  {
    keywords: ["coffee", "espresso", "brew", "barista", "cafe"],
    platform: ChannelPlatform.Coffee,
    defaultSubtitle: "Coffee gear & brewing essentials",
  },
  {
    keywords: ["crochet", "craft", "yarn", "knit", "handmade"],
    platform: ChannelPlatform.Craft,
    defaultSubtitle: "Handmade craft kits & supplies",
  },
  {
    keywords: ["fit", "gym", "workout", "pilates", "yoga"],
    platform: ChannelPlatform.Fitness,
    defaultSubtitle: "Home fitness & workout gear",
  },
  {
    keywords: ["comfort", "grip", "ergo"],
    platform: ChannelPlatform.Ergonomic,
    defaultSubtitle: "Ergonomic everyday accessories",
  },
  {
    keywords: ["lunch", "bento", "mealprep"],
    platform: ChannelPlatform.Lunch,
    defaultSubtitle: "Meal-prep & lunchbox essentials",
  },
  {
    keywords: ["kitchen", "cook", "chef", "pan", "knife", "utensil"],
    platform: ChannelPlatform.Kitchen,
    defaultSubtitle: "Kitchen tools & cookware essentials",
  },
  {
    keywords: ["tumbler", "bottle", "mug", "hydra", "drink"],
    platform: ChannelPlatform.Drinkware,
    defaultSubtitle: "Insulated bottles & drinkware",
  },
  {
    keywords: ["food", "snack", "bake", "gourmet", "taste"],
    platform: ChannelPlatform.Food,
    defaultSubtitle: "Curated food & pantry favorites",
  },
  {
    keywords: ["skincare", "serum", "glow", "derm", "spa"],
    platform: ChannelPlatform.Skincare,
    defaultSubtitle: "Skincare & daily glow essentials",
  },
  {
    keywords: ["beauty", "makeup", "cosmetic", "glam", "lash", "lip"],
    platform: ChannelPlatform.Beauty,
    defaultSubtitle: "Beauty & cosmetics collection",
  },
  {
    keywords: ["fashion", "wear", "cloth", "apparel", "dress", "style"],
    platform: ChannelPlatform.Fashion,
    defaultSubtitle: "Curated apparel & fashion picks",
  },
  {
    keywords: ["jewel", "gem", "gold", "silver", "ring", "neck"],
    platform: ChannelPlatform.Jewelry,
    defaultSubtitle: "Fine jewelry & accessories",
  },
  {
    keywords: ["shoe", "sneaker", "kick", "boot", "foot"],
    platform: ChannelPlatform.Shoes,
    defaultSubtitle: "Sneakers & everyday footwear",
  },
  {
    keywords: ["watch", "chrono", "timepiece"],
    platform: ChannelPlatform.Watches,
    defaultSubtitle: "Watches & wristwear accessories",
  },
  {
    keywords: ["bag", "tote", "pack", "pouch", "wallet", "purse"],
    platform: ChannelPlatform.Bags,
    defaultSubtitle: "Bags, backpacks & carry essentials",
  },
  {
    keywords: ["glass", "shade", "eyewear", "optic"],
    platform: ChannelPlatform.Eyewear,
    defaultSubtitle: "Sunglasses & optical eyewear",
  },
  {
    keywords: ["lamp", "light", "glow", "neon", "led", "lumen"],
    platform: ChannelPlatform.Lighting,
    defaultSubtitle: "Ambient lamps & lighting decor",
  },
  {
    keywords: ["plant", "garden", "botan", "flora", "bloom", "leaf"],
    platform: ChannelPlatform.Garden,
    defaultSubtitle: "Plants & garden accessories",
  },
  {
    keywords: ["clean", "tidy", "organiz", "laundry", "storage"],
    platform: ChannelPlatform.Cleaning,
    defaultSubtitle: "Home organization & cleaning gear",
  },
  {
    keywords: ["bed", "sleep", "pillow", "blanket", "sheet"],
    platform: ChannelPlatform.Bedding,
    defaultSubtitle: "Cozy bedding & sleep essentials",
  },
  {
    keywords: ["home", "decor", "nest", "living", "room", "cozy"],
    platform: ChannelPlatform.Home,
    defaultSubtitle: "Modern home decor & living goods",
  },
  {
    keywords: ["tool", "fix", "diy", "wrench", "hardware"],
    platform: ChannelPlatform.Tools,
    defaultSubtitle: "DIY tools & workshop gear",
  },
  {
    keywords: ["game", "gaming", "esport", "quest", "rgb", "pixel"],
    platform: ChannelPlatform.Gaming,
    defaultSubtitle: "Gaming accessories & setups",
  },
  {
    keywords: ["desk", "office", "work", "setup", "stand", "dock"],
    platform: ChannelPlatform.Desk,
    defaultSubtitle: "Desk setup & workspace essentials",
  },
  {
    keywords: ["audio", "sound", "headphone", "earbud", "speaker", "hifi"],
    platform: ChannelPlatform.Audio,
    defaultSubtitle: "Audio gear, headphones & speakers",
  },
  {
    keywords: ["cam", "photo", "lens", "tripod", "vlog", "studio"],
    platform: ChannelPlatform.Camera,
    defaultSubtitle: "Camera & creator gear",
  },
  {
    keywords: ["smarthome", "iot", "sensor", "smart"],
    platform: ChannelPlatform.SmartHome,
    defaultSubtitle: "Smart home automation gear",
  },
  {
    keywords: ["tech", "gadget", "cyber", "gear", "volt", "charge"],
    platform: ChannelPlatform.Tech,
    defaultSubtitle: "Smart tech & everyday gadgets",
  },
  {
    keywords: ["health", "well", "vital", "vitamin", "care", "med"],
    platform: ChannelPlatform.Health,
    defaultSubtitle: "Health & daily wellness essentials",
  },
  {
    keywords: ["sport", "run", "cycle", "tennis", "pickle", "golf"],
    platform: ChannelPlatform.Sports,
    defaultSubtitle: "Sports & active performance gear",
  },
  {
    keywords: ["camp", "hike", "trail", "outdoor", "tent", "wild"],
    platform: ChannelPlatform.Outdoor,
    defaultSubtitle: "Camping & outdoor adventure gear",
  },
  {
    keywords: ["travel", "trip", "nomad", "luggage", "fly", "wander"],
    platform: ChannelPlatform.Travel,
    defaultSubtitle: "Travel accessories & packing gear",
  },
  {
    keywords: ["pet", "paw", "dog", "cat", "pup", "meow", "fur"],
    platform: ChannelPlatform.Pets,
    defaultSubtitle: "Pet accessories & daily care",
  },
  {
    keywords: ["baby", "kid", "toddler", "mom", "nursery"],
    platform: ChannelPlatform.Baby,
    defaultSubtitle: "Baby & family essentials",
  },
  {
    keywords: ["toy", "plush", "play", "figure", "collect"],
    platform: ChannelPlatform.Toys,
    defaultSubtitle: "Toys, plushies & collectibles",
  },
  {
    keywords: ["book", "read", "journal", "paper", "note"],
    platform: ChannelPlatform.Books,
    defaultSubtitle: "Books, journals & stationery",
  },
  {
    keywords: ["art", "paint", "draw", "sketch", "palette"],
    platform: ChannelPlatform.Art,
    defaultSubtitle: "Art supplies & creative goods",
  },
  {
    keywords: ["music", "guitar", "vinyl", "beat", "melody"],
    platform: ChannelPlatform.Music,
    defaultSubtitle: "Music gear & instruments",
  },
  {
    keywords: ["car", "auto", "drive", "moto", "ride", "dash"],
    platform: ChannelPlatform.Auto,
    defaultSubtitle: "Automotive & car accessories",
  },
  {
    keywords: ["digital", "notion", "template", "preset", "saas", "soft"],
    platform: ChannelPlatform.Digital,
    defaultSubtitle: "Digital templates & downloads",
  },
  {
    keywords: ["course", "learn", "academy", "edu", "class", "coach"],
    platform: ChannelPlatform.Education,
    defaultSubtitle: "Courses & learning resources",
  },
  {
    keywords: ["finance", "invest", "wealth", "crypto", "money"],
    platform: ChannelPlatform.Finance,
    defaultSubtitle: "Finance tools & resources",
  },
  {
    keywords: ["gift", "present", "box", "surprise"],
    platform: ChannelPlatform.Gift,
    defaultSubtitle: "Curated gifts & gift boxes",
  },
  {
    keywords: ["deal", "sale", "promo", "coupon", "voucher", "offer"],
    platform: ChannelPlatform.Deals,
    defaultSubtitle: "Exclusive deals & promo codes",
  },
  {
    keywords: ["estate", "property", "realty", "villa", "condo"],
    platform: ChannelPlatform.RealEstate,
    defaultSubtitle: "Property listings & real estate",
  },
];

function matchPlatformByKeywords(text: string): KeywordNicheRule | null {
  const lower = normalizeCategoryKey(text);
  if (!lower) return null;
  for (const rule of KEYWORD_NICHE_RULES) {
    if (rule.keywords.some((kw) => lower.includes(kw))) {
      return rule;
    }
  }
  return null;
}

export function enrichDomainEntry(rawDomainOrUrl: string): EnrichedStoreMeta & {
  displayDomain: string;
  href: string;
} {
  const cleaned = rawDomainOrUrl.trim();
  const withProtocol = /^https?:\/\//i.test(cleaned)
    ? cleaned
    : `https://${cleaned}`;
  const parsed = new URL(withProtocol);
  const rawHost = cleaned
    .replace(/^https?:\/\//i, "")
    .replace(/\/.*$/, "")
    .replace(/^www\./i, "");
  const lowerHost = parsed.hostname.toLowerCase().replace(/^www\./, "");
  const cleanPath = parsed.pathname.replace(/\/+$/, "");

  const preset = KNOWN_STORE_PRESETS[lowerHost];
  if (preset) {
    return {
      ...preset,
      displayDomain: rawHost || lowerHost,
      href: parsed.toString(),
    };
  }

  const matchedPlatform = matchPlatformByUrl(parsed.toString());
  if (matchedPlatform && PLATFORM_DISPLAY_NAMES[matchedPlatform]) {
    const compactPath = cleanPath && cleanPath.length <= 36 ? cleanPath : "";
    return {
      title: PLATFORM_DISPLAY_NAMES[matchedPlatform]!,
      subtitle: `Visit our ${PLATFORM_DISPLAY_NAMES[matchedPlatform]} channel`,
      platform: matchedPlatform,
      displayDomain: `${lowerHost}${compactPath}`,
      href: parsed.toString(),
    };
  }

  const labelRoot = (rawHost || lowerHost).split(".")[0] || lowerHost;
  const formattedTitle = labelRoot
    .replace(/[-_]+/g, " ")
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/\b\w/g, (c) => c.toUpperCase());

  const keywordMatch = matchPlatformByKeywords(lowerHost);
  const platform =
    matchedPlatform || keywordMatch?.platform || ChannelPlatform.Website;
  const subtitle =
    keywordMatch?.defaultSubtitle || "Official online storefront & deals";

  return {
    title: formattedTitle,
    subtitle,
    platform,
    displayDomain: rawHost || lowerHost,
    href: parsed.toString(),
  };
}

export const NICHE_CATEGORY_POOL: readonly ChannelPlatform[] = [
  ChannelPlatform.Coffee,
  ChannelPlatform.Food,
  ChannelPlatform.Lunch,
  ChannelPlatform.Kitchen,
  ChannelPlatform.Drinkware,
  ChannelPlatform.Fashion,
  ChannelPlatform.Beauty,
  ChannelPlatform.Skincare,
  ChannelPlatform.Jewelry,
  ChannelPlatform.Shoes,
  ChannelPlatform.Watches,
  ChannelPlatform.Bags,
  ChannelPlatform.Eyewear,
  ChannelPlatform.Home,
  ChannelPlatform.Lighting,
  ChannelPlatform.Garden,
  ChannelPlatform.Cleaning,
  ChannelPlatform.Tools,
  ChannelPlatform.Bedding,
  ChannelPlatform.Tech,
  ChannelPlatform.Desk,
  ChannelPlatform.Gaming,
  ChannelPlatform.Audio,
  ChannelPlatform.Camera,
  ChannelPlatform.SmartHome,
  ChannelPlatform.Fitness,
  ChannelPlatform.Health,
  ChannelPlatform.Sports,
  ChannelPlatform.Outdoor,
  ChannelPlatform.Travel,
  ChannelPlatform.Ergonomic,
  ChannelPlatform.Craft,
  ChannelPlatform.Art,
  ChannelPlatform.Pets,
  ChannelPlatform.Baby,
  ChannelPlatform.Toys,
  ChannelPlatform.Books,
  ChannelPlatform.Music,
  ChannelPlatform.Auto,
  ChannelPlatform.Digital,
  ChannelPlatform.Education,
  ChannelPlatform.Finance,
  ChannelPlatform.Gift,
  ChannelPlatform.Deals,
  ChannelPlatform.RealEstate,
];

export function pickRandomNicheCategory(
  usedIcons?: Set<ChannelPlatform>,
): ChannelPlatform {
  const available = usedIcons
    ? NICHE_CATEGORY_POOL.filter((item) => !usedIcons.has(item))
    : NICHE_CATEGORY_POOL;
  const pool = available.length > 0 ? available : NICHE_CATEGORY_POOL;
  const chosen = pool[Math.floor(Math.random() * pool.length)];
  if (usedIcons) {
    usedIcons.add(chosen);
  }
  return chosen;
}

export function resolveChannelPlatform(
  categoryRaw: string | undefined,
  url: string,
  titleOrDesc: string,
  options?: {
    randomFallback?: boolean;
    usedIcons?: Set<ChannelPlatform>;
  },
): ChannelPlatform {
  // 1. Explicit Category / Icon from Sheet categories column takes highest priority
  const matchedByCategory = matchPlatformByCategory(categoryRaw);
  if (matchedByCategory) {
    return matchedByCategory;
  }

  // 2. Match known platform / store domain from URL
  const matchedByUrl = matchPlatformByUrl(url);
  if (matchedByUrl) {
    return matchedByUrl;
  }

  // 3. Keyword matching on title / description / URL text
  const combined = `${titleOrDesc} ${url}`;
  const lower = combined.toLowerCase();
  if (lower.includes("gmail")) return ChannelPlatform.Gmail;
  if (lower.includes("ko-fi") || lower.includes("kofi"))
    return ChannelPlatform.KoFi;
  if (lower.includes("buy me a coffee") || lower.includes("buymeacoffee")) {
    return ChannelPlatform.BuyMeACoffee;
  }
  if (lower.includes("threads")) return ChannelPlatform.Threads;
  if (
    lower.includes("contact") ||
    lower.includes("liên hệ") ||
    lower.includes("email")
  ) {
    return ChannelPlatform.Email;
  }
  if (lower.includes("shopee")) return ChannelPlatform.Shopee;
  if (lower.includes("lazada")) return ChannelPlatform.Lazada;
  if (lower.includes("zalo")) return ChannelPlatform.Zalo;
  if (lower.includes("telegram")) return ChannelPlatform.Telegram;
  if (lower.includes("discord")) return ChannelPlatform.Discord;

  const keywordMatch = matchPlatformByKeywords(combined);
  if (keywordMatch) {
    return keywordMatch.platform;
  }

  // 4. Random niche category fallback when categories column/field is missing or unmatched
  if (options?.randomFallback) {
    return pickRandomNicheCategory(options.usedIcons);
  }

  return ChannelPlatform.Website;
}
