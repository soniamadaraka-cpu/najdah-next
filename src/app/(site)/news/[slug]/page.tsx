import { notFound } from 'next/navigation'
import { metaFor } from '@/lib/meta'
import { posts } from '@/data/news'
import { NewsPost } from '@/views/News'

// One page per story, made when the site is built
export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: PageProps<'/news/[slug]'>) {
  const { slug } = await params
  return metaFor(`/news/${slug}`)
}

export default async function Page({ params }: PageProps<'/news/[slug]'>) {
  const { slug } = await params
  if (!posts.some((p) => p.slug === slug)) notFound()
  return <NewsPost slug={slug} />
}
