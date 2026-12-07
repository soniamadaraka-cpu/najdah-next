import type { MetadataRoute } from 'next'
import { pages, SITE_URL } from '@/data/seo'
import { IS_PREVIEW } from '@/lib/env'
import { LANGS, localize } from '@/i18n/config'

// Every public page for Google, in English, Turkish and Arabic (none for the review copy,
// which Google shouldn't list)
const BUILT = new Date()
const LEGAL = ['/privacy', '/terms', '/refunds', '/cookies']
const priorityOf = (path: string) =>
  path === '/' ? 1 : ['/donate', '/our-work', '/about-us'].includes(path) ? 0.9 : LEGAL.includes(path) ? 0.3 : 0.7

export default function sitemap(): MetadataRoute.Sitemap {
  if (IS_PREVIEW) return []
  return Object.entries(pages)
    .filter(([, p]) => !p.noindex)
    .map(([path]) => ({
      url: `${SITE_URL}${path}`,
      lastModified: BUILT,
      changeFrequency: path === '/' || path.startsWith('/news') ? ('weekly' as const) : ('monthly' as const),
      priority: priorityOf(path),
      alternates: { languages: Object.fromEntries(LANGS.map((l) => [l, `${SITE_URL}${localize(l, path)}`])) },
    }))
}
