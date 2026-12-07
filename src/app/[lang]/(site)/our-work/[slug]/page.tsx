import { notFound } from 'next/navigation'
import { metaFor } from '@/lib/meta'
import { isLang } from '@/i18n/config'
import { themes } from '@/data/themes'
import Theme from '@/views/Theme'
import { breadcrumbJsonLd, jsonLdHtml } from '@/data/seo'
import { IS_PREVIEW } from '@/lib/env'

// One page per programme, made when the site is built
export function generateStaticParams() {
  return themes.map((t) => ({ slug: t.slug }))
}

export async function generateMetadata({ params }: PageProps<'/[lang]/our-work/[slug]'>) {
  const { lang, slug } = await params
  return metaFor(`/our-work/${slug}`, isLang(lang) ? lang : undefined)
}

export default async function Page({ params }: PageProps<'/[lang]/our-work/[slug]'>) {
  const { slug } = await params
  const theme = themes.find((t) => t.slug === slug)
  if (!theme) notFound()
  return (
    <>
      {!IS_PREVIEW && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={jsonLdHtml(
            breadcrumbJsonLd([
              { name: 'Home', path: '/' },
              { name: 'Our work', path: '/our-work' },
              { name: theme.title, path: `/our-work/${theme.slug}` },
            ]),
          )}
        />
      )}
      <Theme slug={slug} />
    </>
  )
}
