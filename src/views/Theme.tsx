'use client'

import Link from '@/components/Link'
import { useT } from '@/i18n/LangProvider'
import { motion } from 'motion/react'
import { Plus } from 'lucide-react'
import { Reveal } from '@/lib/motion'
import { themes, themePath } from '@/data/themes'
import FundTheWork from '@/components/FundTheWork'

export default function Theme({ slug }: { slug: string }) {
  const t = useT()
  // photo from data/themes.ts, words in the visitor's language
  const theme = { ...themes.find((th) => th.slug === slug)!, ...t.themes[slug] }

  const others = themes.filter((th) => th.slug !== slug)

  return (
    <div>
      {/* Photo dome, as on Our work */}
      <section className="relative overflow-hidden rounded-b-[50%_18%] border-b-[6px] border-amber md:rounded-b-[50%_30%]">
        <motion.img
          key={theme.hero}
          src={theme.hero}
          alt=""
          initial={{ scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.4, ease: 'easeOut' }}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative mx-auto max-w-3xl px-6 pt-10 pb-16 text-center text-white md:pt-24 md:pb-36">
          <motion.nav aria-label={t.work.breadcrumb} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="on-dark text-sm">
            <Link href="/our-work" className="underline underline-offset-4">
              {t.nav.work}
            </Link>
            <span className="mx-2 text-amber" aria-hidden="true">/</span>
            <span aria-current="page">{theme.title}</span>
          </motion.nav>
          <motion.h1
            key={theme.title}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.7 }}
            className="mt-5 text-3xl leading-tight font-extrabold md:text-5xl"
          >
            {theme.title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.7 }}
            className="mt-5 text-lg text-white/90"
          >
            {theme.tagline}
          </motion.p>
        </div>
      </section>

      {/* Introduction (wording from Najdah's content document) */}
      <section className="container-x py-10 md:py-20">
        <Reveal className="max-w-3xl space-y-5">
          <h2 className="text-lg font-medium text-magenta">{t.work.aboutProgramme}</h2>
          {theme.intro.map((para) => (
            <p key={para.slice(0, 40)} className="text-lg leading-relaxed text-gray-800">
              {para}
            </p>
          ))}
        </Reveal>

        {theme.approaches.length > 0 && (
          <>
            <Reveal className="mt-10 max-w-3xl md:mt-14">
              <h2 className="text-2xl font-medium md:text-3xl">{t.work.approaches}</h2>
              {theme.lead && <p className="mt-3 leading-relaxed text-gray-700">{theme.lead}</p>}
            </Reveal>
            {/* cards wrap and centre, so an odd number never leaves a lonely gap */}
            <div className="mt-6 flex flex-wrap justify-center gap-4 md:mt-8 md:gap-6">
              {theme.approaches.map((a, i) => (
                <Reveal
                  key={a.title}
                  delay={(i % 3) * 0.08}
                  className="w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]"
                >
                  <div className="h-full rounded-b-[48px] border-t-[6px] border-amber bg-cream/60 px-5 pt-5 pb-8 transition-all md:px-6 md:pt-6 md:pb-10 duration-300 hover:-translate-y-1.5 hover:border-orange hover:shadow-lg">
                    <h3 className="text-xl font-bold">{a.title}</h3>
                    <p className="mt-2 leading-relaxed text-gray-700">{a.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </>
        )}

        {theme.closingTitle && (
          <Reveal className="mt-10 rounded-ee-[60px] bg-magenta px-6 py-8 md:mt-16 md:py-10 text-white sm:px-10 md:px-14">
            <h2 className="text-2xl font-bold md:text-3xl">{theme.closingTitle}</h2>
            <div className="mt-4 max-w-3xl space-y-4">
              {theme.closing.map((para) => (
                <p key={para.slice(0, 40)} className="leading-relaxed text-white/90">
                  {para}
                </p>
              ))}
            </div>
          </Reveal>
        )}
      </section>

      <FundTheWork />

      {/* Other themes */}
      <section className="container-x py-10 md:py-16">
        <Reveal>
          <h2 className="mb-6 text-2xl font-medium md:mb-8 md:text-3xl">{t.work.otherThemes}</h2>
        </Reveal>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
          {others.map((th, i) => (
            <Reveal key={th.slug} delay={i * 0.05}>
              <Link
                href={themePath(th.slug)}
                className="group flex h-36 flex-col items-center justify-end rounded-b-full sm:h-44 bg-amber-deep px-3 pb-8 text-center text-white shadow-md transition-all hover:-translate-y-1 hover:bg-orange-deep"
              >
                <span className="text-sm leading-tight font-bold">{t.themes[th.slug].title}</span>
                <span className="mt-3 flex h-5 w-5 items-center justify-center rounded-full bg-white text-amber-deep transition-transform group-hover:rotate-90">
                  <Plus size={14} strokeWidth={3} aria-hidden="true" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

    </div>
  )
}
