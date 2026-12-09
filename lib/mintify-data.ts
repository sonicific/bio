export type ChannelIconType =
  | 'website'
  | 'tiktok'
  | 'youtube'
  | 'facebook'
  | 'instagram'
  | 'contact'
  | 'shopee'
  | 'telegram'
  | 'zalo'
  | 'x'
  | 'threads'
  | 'store';

export interface ShopProfile {
  tabName: string;
  name: string;
  domain: string;
  fullUrl: string;
  email: string;
  tagline: string;
  bio: string;
  wallpaperUrl: string;
  avatarUrl: string;
}

export interface SocialLinkItem {
  id: string;
  icon: ChannelIconType;
  label: string;
  handle: string;
  href: string;
  accentColor?: string;
}

export interface ChannelLinkItem {
  id: string;
  icon: ChannelIconType;
  title: string;
  subtitle: string;
  href: string;
  actionType: 'link' | 'contact';
  accentColor?: string;
}

export interface ShopData {
  profile: ShopProfile;
  socials: SocialLinkItem[];
  channels: ChannelLinkItem[];
  source: 'google-sheet' | 'fallback';
}

export const DEFAULT_WALLPAPER_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrAwca130XdvwCqedPfTIdRfT2rLG8bYjLJ8jCzrOFw28edA93vAeQBB15u07kcs1Cw3JJRKoALidNNR1nsQonSynsDBgJdVlB900rrMCVwi37kz3tC4zzPUPQCYLfGx6G6rbL5RWmdJ5-EH_p_3FlXDDLmvfxU9XHt26usK-CnpuWfx1FatIO4XdJVQMoRlmHZV-IdZLTFLcSdw56dx9W5-gFsWkjrzraB72jLHLptBj6UBDu2Rjoxq';

export const DEFAULT_AVATAR_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrDcvE8PqRHl5v1uad7dQITwbersGF26quJOmVoAXFdHOgfV5rPZDo0jDaLn82I_0Iaop3lsFXNYeTb5UnYILoof1r7-18qtUITyDgc5oOKSbCcFBEVzcWdE-UtAJWQbvKGJaqOH71C55erN51renno8_jzFRGHpMNE2NStWGyPnPDinBDuB6aSopNwAaUATvV0z6rhNY43A5aQ2ClRm8gvKNN3cvklbGoiUOOgBoupP26W9wjwkEs80Rk94';

export const PROFILE: ShopProfile = {
  tabName: 'mintifystore.com',
  name: 'Mintify Store',
  domain: 'mintifystore.com',
  fullUrl: 'https://mintifystore.com',
  email: 'hello@mintifystore.com',
  tagline: 'Affiliate · MMO · Dropship',
  bio: 'Explore Mintify Store for curated affiliate products, MMO playbooks, dropshipping guides, video reviews, and brand partnerships.',
  wallpaperUrl: DEFAULT_WALLPAPER_URL,
  avatarUrl: DEFAULT_AVATAR_URL,
};

export const SOCIAL_LINKS: SocialLinkItem[] = [
  {
    id: 'social-youtube',
    icon: 'youtube',
    label: 'YouTube',
    handle: '@mintifystore',
    href: 'https://www.youtube.com/@mintifystore',
  },
  {
    id: 'social-facebook',
    icon: 'facebook',
    label: 'Facebook',
    handle: 'fb.com/mintifystore',
    href: 'https://www.facebook.com/mintifystore',
  },
  {
    id: 'social-tiktok',
    icon: 'tiktok',
    label: 'TikTok',
    handle: '@mintifystore',
    href: 'https://www.tiktok.com/@mintifystore',
  },
  {
    id: 'social-instagram',
    icon: 'instagram',
    label: 'Instagram',
    handle: '@mintifystore',
    href: 'https://www.instagram.com/mintifystore',
  },
];

export const DEFAULT_CHANNEL_LINKS: ChannelLinkItem[] = [
  {
    id: 'ch-website',
    icon: 'website',
    title: 'Open Website',
    subtitle: 'Curated products, deals & guides',
    href: 'https://mintifystore.com',
    actionType: 'link',
  },
  {
    id: 'ch-tiktok',
    icon: 'tiktok',
    title: 'TikTok Channel',
    subtitle: 'Daily product unboxings & deals',
    href: 'https://www.tiktok.com/@mintifystore',
    actionType: 'link',
  },
  {
    id: 'ch-youtube',
    icon: 'youtube',
    title: 'YouTube Channel',
    subtitle: 'In-depth reviews & tutorials',
    href: 'https://www.youtube.com/@mintifystore',
    actionType: 'link',
  },
  {
    id: 'ch-facebook',
    icon: 'facebook',
    title: 'Facebook Fanpage',
    subtitle: 'Community updates & flash sales',
    href: 'https://www.facebook.com/mintifystore',
    actionType: 'link',
  },
  {
    id: 'ch-contact',
    icon: 'contact',
    title: 'Contact Me',
    subtitle: 'Partnerships & brand inquiries',
    href: 'mailto:hello@mintifystore.com',
    actionType: 'contact',
  },
];

export function getDefaultShopData(tabName?: string): ShopData {
  const cleanTab = tabName?.trim() || PROFILE.tabName;
  return {
    profile: {
      ...PROFILE,
      tabName: cleanTab,
    },
    socials: SOCIAL_LINKS,
    channels: DEFAULT_CHANNEL_LINKS,
    source: 'fallback',
  };
}
