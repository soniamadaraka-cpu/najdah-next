import type { Metadata } from 'next'
import { pages, NOT_FOUND, SITE_URL, OG_IMAGE, fullTitle } from '@/data/seo'
import { IS_PREVIEW } from './env'

// The review copy on Vercel uses its own address for links and the preview picture
const PREVIEW_HOST = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL
export const BASE_URL = IS_PREVIEW && PREVIEW_HOST ? `https://${PREVIEW_HOST}` : SITE_URL

// Title, description and link-preview tags for one page (same tags the Vite site wrote).
// A preview is never listed by search engines.
export function metaFor(path: string): Metadata {
  const p = pages[path] ?? NOT_FOUND
  const title = fullTitle(p)
  const hidden = p.noindex || IS_PREVIEW
  const url = `${BASE_URL}${path === '/' ? '/' : path}`
  return {
    title: { absolute: title },
    description: p.description,
    robots: hidden ? { index: false, follow: false } : { index: true, follow: true },
    alternates: hidden ? undefined : { canonical: url },
    openGraph: {
      type: 'website',
      siteName: 'Najdah',
      title,
      description: p.description,
      url,
      locale: 'en_KE',
      images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: 'Najdah: Relief today. Development for tomorrow' }],
    },
    twitter: { card: 'summary_large_image', title, description: p.description, images: [OG_IMAGE] },
  }
}
