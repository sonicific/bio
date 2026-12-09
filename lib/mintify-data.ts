export type ResourceCategory = 'All' | 'Affiliate' | 'MMO' | 'Dropship';

export interface SocialLinkItem {
  id: 'youtube' | 'facebook' | 'tiktok' | 'instagram';
  label: string;
  handle: string;
  href: string;
  description: string;
}

export interface PrimaryLinkItem {
  id: 'website' | 'tiktok' | 'youtube' | 'facebook' | 'contact';
  title: string;
  subtitle: string;
  href: string;
  actionType: 'storefront' | 'channel' | 'contact';
  channelHandle?: string;
  highlights?: string[];
  ctaLabel: string;
}

export interface CuratedResourceItem {
  id: string;
  category: Exclude<ResourceCategory, 'All'>;
  title: string;
  summary: string;
  updatedLabel: string;
  readOrTypeLabel: string;
  href: string;
  promoCode?: string;
  actionLabel: string;
}

export const PROFILE = {
  name: 'Mintify Store',
  domain: 'mintifystore.com',
  fullUrl: 'https://mintifystore.com',
  email: 'hello@mintifystore.com',
  tagline: 'Affiliate · MMO · Dropship',
  bio: 'Curated tech & lifestyle picks, tested MMO workflows, and practical dropshipping supplier guides — updated weekly for creators and online builders.',
  wallpaperUrl:
    'https://lh3.googleusercontent.com/aida/ALJJyrAwca130XdvwCqedPfTIdRfT2rLG8bYjLJ8jCzrOFw28edA93vAeQBB15u07kcs1Cw3JJRKoALidNNR1nsQonSynsDBgJdVlB900rrMCVwi37kz3tC4zzPUPQCYLfGx6G6rbL5RWmdJ5-EH_p_3FlXDDLmvfxU9XHt26usK-CnpuWfx1FatIO4XdJVQMoRlmHZV-IdZLTFLcSdw56dx9W5-gFsWkjrzraB72jLHLptBj6UBDu2Rjoxq',
  avatarUrl:
    'https://lh3.googleusercontent.com/aida/ALJJyrDcvE8PqRHl5v1uad7dQITwbersGF26quJOmVoAXFdHOgfV5rPZDo0jDaLn82I_0Iaop3lsFXNYeTb5UnYILoof1r7-18qtUITyDgc5oOKSbCcFBEVzcWdE-UtAJWQbvKGJaqOH71C55erN51renno8_jzFRGHpMNE2NStWGyPnPDinBDuB6aSopNwAaUATvV0z6rhNY43A5aQ2ClRm8gvKNN3cvklbGoiUOOgBoupP26W9wjwkEs80Rk94',
};

export const SOCIAL_LINKS: SocialLinkItem[] = [
  {
    id: 'youtube',
    label: 'YouTube',
    handle: '@mintifystore',
    href: 'https://www.youtube.com/@mintifystore',
    description: 'In-depth product reviews, studio setup breakdowns, and step-by-step tutorials.',
  },
  {
    id: 'facebook',
    label: 'Facebook',
    handle: 'fb.com/mintifystore',
    href: 'https://www.facebook.com/mintifystore',
    description: 'Daily community deal drops, verified coupon codes, and live Q&A threads.',
  },
  {
    id: 'tiktok',
    label: 'TikTok',
    handle: '@mintifystore',
    href: 'https://www.tiktok.com/@mintifystore',
    description: '60-second desk gear unboxings, viral product tests, and flash deal alerts.',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    handle: '@mintifystore',
    href: 'https://www.instagram.com/mintifystore',
    description: 'Clean minimal product photography, desk setups, and creator stories.',
  },
];

export const PRIMARY_LINKS: PrimaryLinkItem[] = [
  {
    id: 'website',
    title: 'Open Website',
    subtitle: 'Curated products, deals & guides',
    href: 'https://mintifystore.com',
    actionType: 'storefront',
    channelHandle: 'mintifystore.com',
    highlights: [
      'Hand-tested gear & software deals with verified discount codes',
      'Weekly MMO monetization checklists and affiliate benchmarks',
      'Direct supplier vetting templates for global dropshipping',
    ],
    ctaLabel: 'Visit mintifystore.com',
  },
  {
    id: 'tiktok',
    title: 'TikTok Channel',
    subtitle: 'Daily product unboxings & deals',
    href: 'https://www.tiktok.com/@mintifystore',
    actionType: 'channel',
    channelHandle: '@mintifystore',
    highlights: [
      'Short-form hands-on tests of trending desk & audio tech',
      'Real price-to-performance comparisons before you buy',
      'Flash promo alerts pinned in daily video comments',
    ],
    ctaLabel: 'Open TikTok',
  },
  {
    id: 'youtube',
    title: 'YouTube Channel',
    subtitle: 'In-depth reviews & tutorials',
    href: 'https://www.youtube.com/@mintifystore',
    actionType: 'channel',
    channelHandle: 'youtube.com/@mintifystore',
    highlights: [
      'Full 4K unboxings, teardown comparisons, and honest pros & cons',
      'Beginner-friendly walkthroughs for affiliate storefront funnels',
      'Timestamped chapters and clean gear links in every description',
    ],
    ctaLabel: 'Watch on YouTube',
  },
  {
    id: 'facebook',
    title: 'Facebook Fanpage',
    subtitle: 'Community updates & flash sales',
    href: 'https://www.facebook.com/mintifystore',
    actionType: 'channel',
    channelHandle: 'facebook.com/mintifystore',
    highlights: [
      'Daily curated price-drop roundups from trusted marketplaces',
      'Community discussions on ad creatives and store conversion tips',
      'Direct announcements for seasonal bundles and creator collabs',
    ],
    ctaLabel: 'Visit Facebook Page',
  },
  {
    id: 'contact',
    title: 'Contact Me',
    subtitle: 'Partnerships & brand inquiries',
    href: 'mailto:hello@mintifystore.com',
    actionType: 'contact',
    channelHandle: 'hello@mintifystore.com',
    highlights: [
      'Sponsored product reviews, unboxing campaigns, and affiliate bundles',
      'Wholesale or direct-to-creator dropshipping partnerships',
      'Average response within 24 business hours',
    ],
    ctaLabel: 'Send Inquiry',
  },
];

export const CURATED_RESOURCES: CuratedResourceItem[] = [
  {
    id: 'res-affiliate-stack',
    category: 'Affiliate',
    title: 'Creator Gear & Desk Essentials List',
    summary:
      'Tested microphones, lighting rigs, and compact keyboards we use daily across YouTube and TikTok reviews.',
    updatedLabel: 'Updated Weekly',
    readOrTypeLabel: 'Curated Picks',
    href: 'https://mintifystore.com',
    promoCode: 'MINTIFY10',
    actionLabel: 'Browse Picks',
  },
  {
    id: 'res-mmo-playbook',
    category: 'MMO',
    title: 'Short-Form Video to Affiliate Funnel Guide',
    summary:
      'Step-by-step workflow for turning 45-second product unboxings into consistent link-in-bio conversions.',
    updatedLabel: '2026 Edition',
    readOrTypeLabel: '6 min guide',
    href: 'https://mintifystore.com',
    actionLabel: 'Read Guide',
  },
  {
    id: 'res-dropship-vetting',
    category: 'Dropship',
    title: 'Supplier Quality & Shipping Speed Checklist',
    summary:
      'Practical 12-point inspection rubric covering sample orders, packaging quality, and 7-day fulfillment SLAs.',
    updatedLabel: 'Verified Template',
    readOrTypeLabel: 'Checklist',
    href: 'https://mintifystore.com',
    promoCode: 'SHIPFAST',
    actionLabel: 'Open Checklist',
  },
  {
    id: 'res-flash-deals',
    category: 'Affiliate',
    title: 'Weekly Hardware & Software Price Drops',
    summary:
      'Hand-checked discounts on creator software subscriptions, desk accessories, and everyday carry tech.',
    updatedLabel: 'Active Deals',
    readOrTypeLabel: 'Deals Feed',
    href: 'https://mintifystore.com',
    promoCode: 'MINTDEAL',
    actionLabel: 'View Deals',
  },
];
