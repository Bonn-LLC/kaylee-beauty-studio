import type { MetadataRoute } from 'next'
import { allServiceSlugs, fallbackServices } from '../lib/services'
import { SITE_URL } from '../lib/site'

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  return [
    { url: SITE_URL, lastModified: now, changeFrequency: 'weekly', priority: 1 },
    { url: `${SITE_URL}/dich-vu`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITE_URL}/dat-lich`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    ...allServiceSlugs(fallbackServices).map((slug) => ({
      url: `${SITE_URL}/dich-vu/${slug}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
  ]
}
