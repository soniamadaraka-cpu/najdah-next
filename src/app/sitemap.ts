import type { MetadataRoute } from 'next'
import { pages, SITE_URL } from '@/data/seo'
import { IS_PREVIEW } from '@/lib/env'

// Every public page for Google (none for the review copy, which Google shouldn't list)
export default function sitemap(): MetadataRoute.Sitemap {
  if (IS_PREVIEW) return []
  return Object.entries(pages)
    .filter(([, p]) => !p.noindex)
    .map(([path]) => ({ url: `${SITE_URL}${path}` }))
}
