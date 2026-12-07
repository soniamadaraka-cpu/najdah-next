import type { Metadata } from 'next'
import { pages, SITE_URL, OG_IMAGE } from '@/data/seo'
import { IS_PREVIEW } from './env'
import { DEFAULT_LANG, LANGS, OG_LOCALE, isLang, localize, type Lang } from '@/i18n/config'
import { dicts } from '@/i18n/dicts'

// The review copy on Vercel uses its own address for links and the preview picture
const PREVIEW_HOST = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL
export const BASE_URL = IS_PREVIEW && PREVIEW_HOST ? `https://${PREVIEW_HOST}` : SITE_URL

// Search words that describe Najdah's work (used by some search engines and link previews)
const KEYWORDS = [
  'Najdah', 'NORD', 'Najdah Organization for Relief and Development', 'NGO Kenya', 'humanitarian aid Kenya',
  'Mandera', 'Northeastern Kenya', 'Horn of Africa', 'emergency relief', 'drought relief', 'clean water',
  'education', 'orphan support', 'food security', 'livelihoods', 'peacebuilding', 'health and nutrition',
  'Zakat', 'Sadaqah', 'Qurbani', 'donate Kenya',
]

const urlFor = (lang: Lang, path: string) => `${BASE_URL}${localize(lang, path)}`

// Title, description and link-preview tags for one page, in the page's language.
// A preview is never listed by search engines.
export function metaFor(path: string, lang: Lang = DEFAULT_LANG): Metadata {
  const p = pages[path]
  const words = (p && dicts[lang].seo[path]) || dicts[lang].notFoundSeo
  const title = p?.fullTitle ? words.title : `${words.title} | Najdah`
  const hidden = !p || p.noindex || IS_PREVIEW
  const url = urlFor(lang, path)
  return {
    title: { absolute: title },
    description: words.description,
    applicationName: 'Najdah',
    authors: [{ name: 'Najdah Organization for Relief and Development', url: SITE_URL }],
    creator: 'Najdah Organization for Relief and Development',
    publisher: 'Najdah Organization for Relief and Development',
    category: 'Humanitarian aid and development',
    keywords: KEYWORDS,
    formatDetection: { telephone: false, email: false, address: false },
    robots: hidden ? { index: false, follow: false } : { index: true, follow: true },
    // Tells Google the same page exists in English, Turkish and Arabic
    alternates: hidden
      ? undefined
      : {
          canonical: url,
          languages: { ...Object.fromEntries(LANGS.map((l) => [l, urlFor(l, path)])), 'x-default': urlFor(DEFAULT_LANG, path) },
        },
    openGraph: {
      type: 'website',
      siteName: 'Najdah',
      title,
      description: words.description,
      url,
      locale: OG_LOCALE[lang],
      images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: 'Najdah: Relief today. Development for tomorrow' }],
    },
    twitter: { card: 'summary_large_image', title, description: words.description, images: [OG_IMAGE] },
  }
}

// For a page file: export const generateMetadata = pageMeta('/about-us')
export const pageMeta =
  (path: string) =>
  async ({ params }: { params: Promise<{ lang: string }> }) => {
    const { lang } = await params
    return metaFor(path, isLang(lang) ? lang : DEFAULT_LANG)
  }
