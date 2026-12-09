import type { MetadataRoute } from 'next';
import { PROFILE } from '@/lib/mintify-data';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.APP_URL || PROFILE.fullUrl;
  const normalizedBase = baseUrl.startsWith('http') ? baseUrl : `https://${baseUrl}`;

  return [
    {
      url: normalizedBase.replace(/\/$/, ''),
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
  ];
}
