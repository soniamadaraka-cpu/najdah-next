import { notFound } from 'next/navigation'
import { metaFor } from '@/lib/meta'
import { isLang } from '@/i18n/config'
import { posts } from '@/data/news'
import { NewsPost } from '@/views/News'

// One page per story, made when the site is built
export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: PageProps<'/[lang]/news/[slug]'>) {
  const { lang, slug } = await params
  return metaFor(`/news/${slug}`, isLang(lang) ? lang : undefined)
}

export default async function Page({ params }: PageProps<'/[lang]/news/[slug]'>) {
  const { slug } = await params
  if (!posts.some((p) => p.slug === slug)) notFound()
  return <NewsPost slug={slug} />
}
