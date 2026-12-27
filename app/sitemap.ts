import type { MetadataRoute } from 'next';
import { readdirSync } from 'node:fs';
import { join } from 'node:path';
import { SITE } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const caseFiles = readdirSync(join(process.cwd(), 'public', 'cases'))
    .filter((filename) => filename.endsWith('.html') && filename !== 'index.html');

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
    {
      url: `${SITE.url}/pricing`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${SITE.url}/cases`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    ...caseFiles.map((filename) => ({
      url: `${SITE.url}/cases/${filename}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
  ];
}
