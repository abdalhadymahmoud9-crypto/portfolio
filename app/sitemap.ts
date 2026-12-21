import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    {
      url: `${SITE.url}/`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 1,
      alternates: { languages: { ar: `${SITE.url}/`, en: `${SITE.url}/en` } },
    },
    {
      url: `${SITE.url}/en`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
      alternates: { languages: { ar: `${SITE.url}/`, en: `${SITE.url}/en` } },
    },
  ];
}
