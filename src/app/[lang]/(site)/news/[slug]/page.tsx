import { notFound } from 'next/navigation'
import { metaFor } from '@/lib/meta'
import { isLang } from '@/i18n/config'
import { posts } from '@/data/news'
import { NewsPost } from '@/views/News'
import { articleJsonLd, breadcrumbJsonLd, jsonLdHtml } from '@/data/seo'
import { IS_PREVIEW } from '@/lib/env'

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
  const post = posts.find((p) => p.slug === slug)
  if (!post) notFound()
  return (
    <>
      {!IS_PREVIEW && (
        <>
          <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(articleJsonLd(post))} />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={jsonLdHtml(
              breadcrumbJsonLd([
                { name: 'Home', path: '/' },
                { name: 'News & blogs', path: '/news' },
                { name: post.title, path: `/news/${post.slug}` },
              ]),
            )}
          />
        </>
      )}
      <NewsPost slug={slug} />
    </>
  )
}
