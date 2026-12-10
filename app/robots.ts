import type { MetadataRoute } from 'next';
import { PROFILE } from '@/lib/mintify-data';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.APP_URL || PROFILE.fullUrl;
  const normalizedBase = baseUrl.startsWith('http') ? baseUrl : `https://${baseUrl}`;

  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/analytics', '/api/'],
    },
    sitemap: `${normalizedBase.replace(/\/$/, '')}/sitemap.xml`,
  };
}
