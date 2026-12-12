import type { MetadataRoute } from 'next';

// Root "/" is a non-shop gateway marked noindex, so do not submit it in sitemap.xml
// to avoid Google Search Console "Submitted URL marked 'noindex'" warnings.
export default function sitemap(): MetadataRoute.Sitemap {
  return [];
}
