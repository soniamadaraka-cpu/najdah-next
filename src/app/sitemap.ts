import type { MetadataRoute } from 'next'
import { pages, SITE_URL } from '@/data/seo'
import { IS_PREVIEW } from '@/lib/env'
import { LANGS, localize } from '@/i18n/config'

// Every public page for Google, in English, Turkish and Arabic (none for the review copy,
// which Google shouldn't list)
export default function sitemap(): MetadataRoute.Sitemap {
  if (IS_PREVIEW) return []
  return Object.entries(pages)
    .filter(([, p]) => !p.noindex)
    .map(([path]) => ({
      url: `${SITE_URL}${path}`,
      alternates: { languages: Object.fromEntries(LANGS.map((l) => [l, `${SITE_URL}${localize(l, path)}`])) },
    }))
}
