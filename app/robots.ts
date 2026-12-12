import type { MetadataRoute } from 'next';
import { getAppBaseUrl } from '@/lib/mintify-data';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = getAppBaseUrl().replace(/\/$/, '');

  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/analytics', '/api/', '/ingest/'],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
