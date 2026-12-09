export enum ChannelPlatform {
  Website = 'website',
  TikTok = 'tiktok',
  YouTube = 'youtube',
  Facebook = 'facebook',
  Instagram = 'instagram',
  Gmail = 'gmail',
  Email = 'email',
  Threads = 'threads',
  KoFi = 'kofi',
  BuyMeACoffee = 'buymeacoffee',
  Shopee = 'shopee',
  Lazada = 'lazada',
  Telegram = 'telegram',
  Zalo = 'zalo',
  X = 'x',
  Discord = 'discord',
  LinkedIn = 'linkedin',
  GitHub = 'github',
  WhatsApp = 'whatsapp',
  Spotify = 'spotify',
  Patreon = 'patreon',
  Twitch = 'twitch',
  Store = 'store',
  Coffee = 'coffee',
  Craft = 'craft',
  Fitness = 'fitness',
  Ergonomic = 'ergonomic',
  Lunch = 'lunch',
}

export const SOCIAL_PLATFORMS = new Set<ChannelPlatform>([
  ChannelPlatform.YouTube,
  ChannelPlatform.Facebook,
  ChannelPlatform.TikTok,
  ChannelPlatform.Instagram,
  ChannelPlatform.Threads,
  ChannelPlatform.X,
  ChannelPlatform.Telegram,
  ChannelPlatform.Zalo,
  ChannelPlatform.Discord,
  ChannelPlatform.LinkedIn,
  ChannelPlatform.GitHub,
  ChannelPlatform.Twitch,
]);

const ICON_ALIAS_MAP: Record<string, ChannelPlatform> = {
  website: ChannelPlatform.Website,
  web: ChannelPlatform.Website,
  site: ChannelPlatform.Website,
  globe: ChannelPlatform.Website,
  link: ChannelPlatform.Website,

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

  gmail: ChannelPlatform.Gmail,
  googlemail: ChannelPlatform.Gmail,

  contact: ChannelPlatform.Email,
  email: ChannelPlatform.Email,
  mail: ChannelPlatform.Email,

  threads: ChannelPlatform.Threads,

  kofi: ChannelPlatform.KoFi,
  'ko-fi': ChannelPlatform.KoFi,
  ko_fi: ChannelPlatform.KoFi,

  buymeacoffee: ChannelPlatform.BuyMeACoffee,
  'buy-me-a-coffee': ChannelPlatform.BuyMeACoffee,
  buy_me_a_coffee: ChannelPlatform.BuyMeACoffee,
  bmc: ChannelPlatform.BuyMeACoffee,

  shopee: ChannelPlatform.Shopee,
  lazada: ChannelPlatform.Lazada,
  telegram: ChannelPlatform.Telegram,
  tg: ChannelPlatform.Telegram,
  zalo: ChannelPlatform.Zalo,

  x: ChannelPlatform.X,
  twitter: ChannelPlatform.X,

  discord: ChannelPlatform.Discord,
  linkedin: ChannelPlatform.LinkedIn,
  github: ChannelPlatform.GitHub,
  whatsapp: ChannelPlatform.WhatsApp,
  wa: ChannelPlatform.WhatsApp,
  spotify: ChannelPlatform.Spotify,
  patreon: ChannelPlatform.Patreon,
  twitch: ChannelPlatform.Twitch,

  store: ChannelPlatform.Store,
  shop: ChannelPlatform.Store,
  cart: ChannelPlatform.Store,
  gumroad: ChannelPlatform.Store,
  etsy: ChannelPlatform.Store,

  coffee: ChannelPlatform.Coffee,
  espresso: ChannelPlatform.Coffee,
  craft: ChannelPlatform.Craft,
  crochet: ChannelPlatform.Craft,
  fitness: ChannelPlatform.Fitness,
  gym: ChannelPlatform.Fitness,
  ergonomic: ChannelPlatform.Ergonomic,
  comfort: ChannelPlatform.Ergonomic,
  lunch: ChannelPlatform.Lunch,
  bento: ChannelPlatform.Lunch,
};

interface DomainRule {
  domains: string[];
  platform: ChannelPlatform;
}

export const CHANNEL_DOMAIN_RULES: DomainRule[] = [
  { domains: ['youtube.com', 'youtu.be'], platform: ChannelPlatform.YouTube },
  { domains: ['tiktok.com'], platform: ChannelPlatform.TikTok },
  { domains: ['facebook.com', 'fb.com', 'fb.me', 'm.me', 'messenger.com'], platform: ChannelPlatform.Facebook },
  { domains: ['instagram.com', 'instagr.am'], platform: ChannelPlatform.Instagram },
  { domains: ['threads.net', 'threads.com'], platform: ChannelPlatform.Threads },
  { domains: ['ko-fi.com', 'kofi.com'], platform: ChannelPlatform.KoFi },
  { domains: ['buymeacoffee.com', 'bmc.link'], platform: ChannelPlatform.BuyMeACoffee },
  { domains: ['mail.google.com', 'gmail.com'], platform: ChannelPlatform.Gmail },
  { domains: ['x.com', 'twitter.com'], platform: ChannelPlatform.X },
  { domains: ['t.me', 'telegram.me', 'telegram.org'], platform: ChannelPlatform.Telegram },
  { domains: ['zalo.me'], platform: ChannelPlatform.Zalo },
  { domains: ['shopee.vn', 'shopee.com', 'shopee.sg', 'shopee.co.id', 'shopee.co.th', 'shopee.ph', 'shopee.com.my', 'shp.ee'], platform: ChannelPlatform.Shopee },
  { domains: ['lazada.vn', 'lazada.com', 'lazada.sg', 'lazada.co.th', 'lazada.com.my', 'lazada.co.id', 'lazada.com.ph'], platform: ChannelPlatform.Lazada },
  { domains: ['discord.gg', 'discord.com', 'discordapp.com'], platform: ChannelPlatform.Discord },
  { domains: ['linkedin.com', 'lnkd.in'], platform: ChannelPlatform.LinkedIn },
  { domains: ['github.com'], platform: ChannelPlatform.GitHub },
  { domains: ['wa.me', 'whatsapp.com'], platform: ChannelPlatform.WhatsApp },
  { domains: ['spotify.com'], platform: ChannelPlatform.Spotify },
  { domains: ['patreon.com'], platform: ChannelPlatform.Patreon },
  { domains: ['twitch.tv'], platform: ChannelPlatform.Twitch },
  { domains: ['gumroad.com', 'etsy.com', 'myshopify.com', 'shopify.com'], platform: ChannelPlatform.Store },
];

interface EnrichedStoreMeta {
  title: string;
  subtitle: string;
  platform: ChannelPlatform;
}

const KNOWN_STORE_PRESETS: Record<string, EnrichedStoreMeta> = {
  'espressocraft.site': {
    title: 'EspressoCraft',
    subtitle: 'Home espresso tools & barista gear',
    platform: ChannelPlatform.Coffee,
  },
  'crochetaura.site': {
    title: 'CrochetAura',
    subtitle: 'Cozy crochet kits, yarns & handmade crafts',
    platform: ChannelPlatform.Craft,
  },
  'fitcompact.space': {
    title: 'FitCompact',
    subtitle: 'Compact home fitness & smart workout gear',
    platform: ChannelPlatform.Fitness,
  },
  'comfortgrip.site': {
    title: 'ComfortGrip',
    subtitle: 'Ergonomic grip & everyday comfort accessories',
    platform: ChannelPlatform.Ergonomic,
  },
  'lunchnest.space': {
    title: 'LunchNest',
    subtitle: 'Insulated bento boxes & meal-prep essentials',
    platform: ChannelPlatform.Lunch,
  },
};

function hostMatchesDomain(hostname: string, targetDomain: string): boolean {
  return hostname === targetDomain || hostname.endsWith(`.${targetDomain}`);
}

export function matchPlatformByUrl(url: string): ChannelPlatform | null {
  const trimmed = url.trim();
  if (!trimmed) return null;

  if (trimmed.toLowerCase().startsWith('mailto:')) {
    const emailAddress = trimmed.slice(7).toLowerCase();
    if (emailAddress.endsWith('@gmail.com') || emailAddress.endsWith('@googlemail.com')) {
      return ChannelPlatform.Gmail;
    }
    return ChannelPlatform.Email;
  }

  try {
    const parsed = new URL(trimmed);
    const hostname = parsed.hostname.toLowerCase().replace(/^www\./, '');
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
  [ChannelPlatform.YouTube]: 'YouTube',
  [ChannelPlatform.TikTok]: 'TikTok',
  [ChannelPlatform.Facebook]: 'Facebook',
  [ChannelPlatform.Instagram]: 'Instagram',
  [ChannelPlatform.Threads]: 'Threads',
  [ChannelPlatform.KoFi]: 'Ko-fi',
  [ChannelPlatform.BuyMeACoffee]: 'Buy Me a Coffee',
  [ChannelPlatform.Gmail]: 'Gmail',
  [ChannelPlatform.Email]: 'Email',
  [ChannelPlatform.X]: 'X',
  [ChannelPlatform.Telegram]: 'Telegram',
  [ChannelPlatform.Zalo]: 'Zalo',
  [ChannelPlatform.Shopee]: 'Shopee',
  [ChannelPlatform.Lazada]: 'Lazada',
  [ChannelPlatform.Discord]: 'Discord',
  [ChannelPlatform.LinkedIn]: 'LinkedIn',
  [ChannelPlatform.GitHub]: 'GitHub',
  [ChannelPlatform.WhatsApp]: 'WhatsApp',
  [ChannelPlatform.Spotify]: 'Spotify',
  [ChannelPlatform.Patreon]: 'Patreon',
  [ChannelPlatform.Twitch]: 'Twitch',
};

export function enrichDomainEntry(rawDomainOrUrl: string): EnrichedStoreMeta & {
  displayDomain: string;
  href: string;
} {
  const cleaned = rawDomainOrUrl.trim();
  const withProtocol = /^https?:\/\//i.test(cleaned) ? cleaned : `https://${cleaned}`;
  const parsed = new URL(withProtocol);
  const rawHost = cleaned.replace(/^https?:\/\//i, '').replace(/\/.*$/, '').replace(/^www\./i, '');
  const lowerHost = parsed.hostname.toLowerCase().replace(/^www\./, '');
  const cleanPath = parsed.pathname.replace(/\/+$/, '');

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
    const compactPath = cleanPath && cleanPath.length <= 36 ? cleanPath : '';
    return {
      title: PLATFORM_DISPLAY_NAMES[matchedPlatform]!,
      subtitle: `Visit our ${PLATFORM_DISPLAY_NAMES[matchedPlatform]} channel`,
      platform: matchedPlatform,
      displayDomain: `${lowerHost}${compactPath}`,
      href: parsed.toString(),
    };
  }

  const labelRoot = (rawHost || lowerHost).split('.')[0] || lowerHost;
  const formattedTitle = labelRoot
    .replace(/[-_]+/g, ' ')
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .replace(/\b\w/g, (c) => c.toUpperCase());

  const lower = lowerHost.toLowerCase();
  let platform = matchedPlatform || ChannelPlatform.Website;
  let subtitle = 'Official online storefront & deals';

  if (lower.includes('coffee') || lower.includes('espresso') || lower.includes('brew')) {
    platform = ChannelPlatform.Coffee;
    subtitle = 'Coffee gear & brewing essentials';
  } else if (lower.includes('crochet') || lower.includes('craft') || lower.includes('yarn')) {
    platform = ChannelPlatform.Craft;
    subtitle = 'Handmade craft kits & supplies';
  } else if (lower.includes('fit') || lower.includes('gym') || lower.includes('workout')) {
    platform = ChannelPlatform.Fitness;
    subtitle = 'Compact home fitness & training gear';
  } else if (lower.includes('comfort') || lower.includes('grip') || lower.includes('ergo')) {
    platform = ChannelPlatform.Ergonomic;
    subtitle = 'Ergonomic everyday accessories';
  } else if (lower.includes('lunch') || lower.includes('bento') || lower.includes('kitchen')) {
    platform = ChannelPlatform.Lunch;
    subtitle = 'Meal-prep & lunchbox essentials';
  }

  return {
    title: formattedTitle,
    subtitle,
    platform,
    displayDomain: rawHost || lowerHost,
    href: parsed.toString(),
  };
}

export function resolveChannelPlatform(
  iconRaw: string | undefined,
  url: string,
  title: string
): ChannelPlatform {
  const normalizedIcon = (iconRaw || '').trim().toLowerCase().replace(/\s+/g, '');
  if (normalizedIcon && ICON_ALIAS_MAP[normalizedIcon]) {
    return ICON_ALIAS_MAP[normalizedIcon];
  }

  const matchedByUrl = matchPlatformByUrl(url);
  if (matchedByUrl) {
    return matchedByUrl;
  }

  const lowerTitle = title.toLowerCase();
  if (lowerTitle.includes('gmail')) return ChannelPlatform.Gmail;
  if (lowerTitle.includes('ko-fi') || lowerTitle.includes('kofi')) return ChannelPlatform.KoFi;
  if (lowerTitle.includes('buy me a coffee') || lowerTitle.includes('buymeacoffee')) {
    return ChannelPlatform.BuyMeACoffee;
  }
  if (lowerTitle.includes('threads')) return ChannelPlatform.Threads;
  if (lowerTitle.includes('contact') || lowerTitle.includes('liên hệ') || lowerTitle.includes('email')) {
    return ChannelPlatform.Email;
  }
  if (lowerTitle.includes('espresso') || lowerTitle.includes('coffee')) return ChannelPlatform.Coffee;
  if (lowerTitle.includes('crochet') || lowerTitle.includes('craft')) return ChannelPlatform.Craft;
  if (lowerTitle.includes('fit') || lowerTitle.includes('workout')) return ChannelPlatform.Fitness;
  if (lowerTitle.includes('comfort') || lowerTitle.includes('grip')) return ChannelPlatform.Ergonomic;
  if (lowerTitle.includes('lunch') || lowerTitle.includes('bento')) return ChannelPlatform.Lunch;
  if (lowerTitle.includes('shopee')) return ChannelPlatform.Shopee;
  if (lowerTitle.includes('lazada')) return ChannelPlatform.Lazada;
  if (lowerTitle.includes('zalo')) return ChannelPlatform.Zalo;
  if (lowerTitle.includes('telegram')) return ChannelPlatform.Telegram;
  if (lowerTitle.includes('discord')) return ChannelPlatform.Discord;

  return ChannelPlatform.Website;
}
