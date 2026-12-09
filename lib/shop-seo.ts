import type { Metadata } from 'next';
import { ShopData } from '@/lib/mintify-data';

export function buildShopMetadata(shopData: ShopData, pathname = '/'): Metadata {
  const { profile } = shopData;
  const title = `${profile.name} — ${profile.tagline}`;
  const description = profile.bio || `${profile.name} (${profile.domain}) — ${profile.tagline}`;

  return {
    title,
    description,
    alternates: {
      canonical: pathname,
    },
    openGraph: {
      title,
      description,
      type: 'website',
      url: pathname,
      siteName: profile.name,
      images: [
        {
          url: profile.avatarUrl,
          width: 800,
          height: 800,
          alt: profile.name,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [profile.avatarUrl],
    },
  };
}

export function buildShopJsonLd(shopData: ShopData): string {
  const { profile, socials, channels } = shopData;
  const baseUrl = (process.env.APP_URL || profile.fullUrl).replace(/\/$/, '');
  const normalizedUrl = baseUrl.startsWith('http') ? baseUrl : `https://${baseUrl}`;

  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfilePage',
        '@id': `${normalizedUrl}/#profilepage`,
        url: normalizedUrl,
        name: `${profile.name} — ${profile.tagline}`,
        description: profile.bio,
        mainEntity: {
          '@id': `${normalizedUrl}/#organization`,
        },
      },
      {
        '@type': 'Organization',
        '@id': `${normalizedUrl}/#organization`,
        name: profile.name,
        url: profile.fullUrl,
        logo: profile.avatarUrl,
        image: profile.avatarUrl,
        description: profile.bio,
        email: profile.email,
        sameAs: socials.map((s) => s.href),
      },
      {
        '@type': 'ItemList',
        name: `${profile.name} Official Channels`,
        itemListElement: channels.map((channel, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: channel.title,
          description: channel.subtitle,
          url: channel.href,
        })),
      },
    ],
  };

  // Escape "<" so untrusted sheet text can never close the script tag
  return JSON.stringify(graph).replace(/</g, '\\u003c');
}
