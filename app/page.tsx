import React from 'react';
import { MintifyHubClient } from '@/components/MintifyHubClient';
import { PROFILE, SOCIAL_LINKS, CURATED_RESOURCES } from '@/lib/mintify-data';

export default function HomePage() {
  const baseUrl = (process.env.APP_URL || PROFILE.fullUrl).replace(/\/$/, '');
  const normalizedUrl = baseUrl.startsWith('http') ? baseUrl : `https://${baseUrl}`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfilePage',
        '@id': `${normalizedUrl}/#profilepage`,
        url: normalizedUrl,
        name: `${PROFILE.name} — Affiliate, MMO & Dropship Hub`,
        description: PROFILE.bio,
        mainEntity: {
          '@id': `${normalizedUrl}/#organization`,
        },
      },
      {
        '@type': 'Organization',
        '@id': `${normalizedUrl}/#organization`,
        name: PROFILE.name,
        url: PROFILE.fullUrl,
        logo: PROFILE.avatarUrl,
        image: PROFILE.avatarUrl,
        description: PROFILE.bio,
        email: PROFILE.email,
        sameAs: SOCIAL_LINKS.map((s) => s.href),
        contactPoint: {
          '@type': 'ContactPoint',
          email: PROFILE.email,
          contactType: 'customer support',
        },
      },
      {
        '@type': 'ItemList',
        name: 'Mintify Store Curated Picks & Guides',
        itemListElement: CURATED_RESOURCES.map((res, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: res.title,
          description: res.summary,
          url: res.href,
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <MintifyHubClient />
    </>
  );
}
