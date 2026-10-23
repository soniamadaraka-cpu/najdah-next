import { notFound } from 'next/navigation'
import { metaFor } from '@/lib/meta'
import { isLang } from '@/i18n/config'
import { themes } from '@/data/themes'
import Theme from '@/views/Theme'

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
  if (!themes.some((t) => t.slug === slug)) notFound()
  return <Theme slug={slug} />
}
