import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/data/seo'
import { IS_PREVIEW } from '@/lib/env'

export default function robots(): MetadataRoute.Robots {
  if (IS_PREVIEW) return { rules: { userAgent: '*', disallow: '/' } }
  return {
    rules: { userAgent: '*', disallow: ['/admin', '/api/'] },
    sitemap: `${SITE_URL}/sitemap.xml`,
  }
}
