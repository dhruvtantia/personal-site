import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/site'

/** One page; its sections are not addresses of their own. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${SITE_URL}/` }]
}
