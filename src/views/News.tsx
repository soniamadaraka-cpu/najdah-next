'use client'

import Link from '@/components/Link'
import { useT } from '@/i18n/LangProvider'
import { motion } from 'motion/react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Reveal } from '@/lib/motion'
import { posts, newsPath } from '@/data/news'
import { altFor } from '@/data/images'
import { DONATE_URL } from '@/data/site'

// "**bold**" inside a paragraph becomes bold text
function Rich({ text }: { text: string }) {
  return text.split('**').map((part: string, i: number) => (i % 2 ? <strong key={i}>{part}</strong> : part))
}

export function NewsList() {
  const t = useT()
  return (
    <div>
      <section className="bg-cream">
        <div className="container-x py-8 md:py-20">
          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="text-lg font-medium text-magenta">
            {t.news.kicker}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-3 text-3xl font-bold md:text-4xl"
          >
            {t.news.title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-4 max-w-2xl text-lg text-gray-800"
          >
            {t.news.intro}
          </motion.p>
        </div>
      </section>

      <section className="container-x py-8 md:py-20">
        <div className="grid gap-5 md:grid-cols-2 md:gap-8">
          {posts.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.1} className="h-full">
              <Link
                href={newsPath(p.slug)}
                className="group flex h-full flex-col overflow-hidden rounded-lg border border-gray-200 bg-white shadow-md transition-shadow hover:shadow-xl"
              >
                <div className="aspect-2/1 overflow-hidden sm:aspect-16/9">
                  <img
                    src={p.image}
                    alt={altFor(p.image)}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5 md:p-6">
                  <p className="text-xs font-bold tracking-[0.18em] text-magenta uppercase">{t.posts[p.slug].category}</p>
                  <h2 className="mt-2 text-xl leading-snug font-semibold">{t.posts[p.slug].title}</h2>
                  <p className="mt-3 text-gray-700">{t.posts[p.slug].excerpt}</p>
                  <span className="mt-auto flex items-center gap-2 pt-5 font-medium text-magenta">
                    {t.news.readStory}
                    <ArrowRight size={18} aria-hidden="true" className="transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  )
}

export function NewsPost({ slug }: { slug: string }) {
  const t = useT()
  const post = posts.find((p) => p.slug === slug)!
  const words = t.posts[slug]

  return (
    <article>
      <section className="relative overflow-hidden">
        <img src={post.image} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-linear-to-r from-black/75 via-black/55 to-black/35" />
        <div className="container-x relative py-10 text-white md:py-24">
          <Link href="/news" className="inline-flex items-center gap-2 text-sm underline underline-offset-4">
            <ArrowLeft size={16} aria-hidden="true" className="rtl:rotate-180" /> {t.news.kicker}
          </Link>
          <p className="mt-6 text-sm font-bold tracking-[0.18em] text-amber uppercase">{words.category}</p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-3 max-w-3xl text-3xl leading-tight font-bold md:text-4xl"
          >
            {words.title}
          </motion.h1>
        </div>
      </section>

      <div className="container-x py-8 md:py-16">
        <div className="max-w-3xl space-y-6 text-lg leading-relaxed text-gray-800">
          {words.body.map((para) => (
            <p key={para.slice(0, 40)}>
              <Rich text={para} />
            </p>
          ))}
        </div>

        {post.cta && (
          <Reveal className="mt-8 flex max-w-3xl md:mt-12 flex-col gap-5 rounded-ee-[60px] bg-magenta px-6 py-8 text-white sm:flex-row sm:items-center sm:justify-between sm:px-10">
            <p className="text-xl font-bold">{words.ctaTitle ?? post.cta.title}</p>
            <Link
              href={`${DONATE_URL}?type=${encodeURIComponent(post.cta.type ?? 'General')}&amount=${post.cta.amount}`}
              className="self-start rounded-full bg-orange-deep px-8 py-3 font-medium text-white transition-colors hover:bg-orange-deeper sm:self-auto"
            >
              {t.common.donateNow}
            </Link>
          </Reveal>
        )}

        {/* the other stories */}
        <div className="mt-10 border-t border-gray-200 pt-8 md:mt-16 md:pt-10">
          <h2 className="text-2xl font-medium">{t.news.more}</h2>
          <ul className="mt-5 space-y-3">
            {posts
              .filter((p) => p.slug !== post.slug)
              .map((p) => (
                <li key={p.slug}>
                  <Link href={newsPath(p.slug)} className="font-medium text-magenta underline underline-offset-4">
                    {t.posts[p.slug].title}
                  </Link>
                </li>
              ))}
          </ul>
        </div>
      </div>
    </article>
  )
}
