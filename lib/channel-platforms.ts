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
  coffee: ChannelPlatform.BuyMeACoffee,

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

export function resolveChannelPlatform(
  iconRaw: string | undefined,
  url: string,
  title: string
): ChannelPlatform {
  // 1. Explicit icon column override from sheet
  const normalizedIcon = (iconRaw || '').trim().toLowerCase().replace(/\s+/g, '');
  if (normalizedIcon && ICON_ALIAS_MAP[normalizedIcon]) {
    return ICON_ALIAS_MAP[normalizedIcon];
  }

  // 2. Automatic URL domain matching
  const matchedByUrl = matchPlatformByUrl(url);
  if (matchedByUrl) {
    return matchedByUrl;
  }

  // 3. Soft title fallback for plain labels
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
  if (lowerTitle.includes('shopee')) return ChannelPlatform.Shopee;
  if (lowerTitle.includes('lazada')) return ChannelPlatform.Lazada;
  if (lowerTitle.includes('zalo')) return ChannelPlatform.Zalo;
  if (lowerTitle.includes('telegram')) return ChannelPlatform.Telegram;
  if (lowerTitle.includes('discord')) return ChannelPlatform.Discord;

  return ChannelPlatform.Website;
}
