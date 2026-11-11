'use client'

import { useState, type FormEvent } from 'react'
import Link from '@/components/Link'
import { useRouter } from 'next/navigation'
import { useT, useLocalize } from '@/i18n/LangProvider'
import { motion } from 'motion/react'
import { ArrowRight, Lock, Plus } from 'lucide-react'
import { Reveal, CountUp } from '@/lib/motion'
import { images } from '@/data/images'
import HeroSlideshow from '@/components/HeroSlideshow'
import { DONATE_URL } from '@/data/site'
import { claims, visible, SHOW_DESIGN_SAMPLES } from '@/data/claims'
import PartnerStrip from '@/components/PartnerStrip'
import { posts, newsPath } from '@/data/news'

const { homeStats, appeal, stories: storiesClaim } = claims
// Real figures once confirmed; the design's sample figures on the review copy
const appealFigures = appeal.raised != null ? appeal : SHOW_DESIGN_SAMPLES ? appeal.design : null

// The four cards; their words are in the language files (home.workAreas), in this order
const workAreas = [
  { image: images.workWater, to: '/our-work/water-sanitation-hygiene' },
  { image: images.workEducation, to: '/our-work/education' },
  { image: images.workAgriculture, to: '/our-work/food-security-livelihoods' },
  { image: images.workLivelihood, to: '/our-work/food-security-livelihoods' },
]


const GIVING_TYPES = ['Sadaqah', 'Zakat', 'Qurbani', 'Humanitarian Relief']
const QUICK_AMOUNTS = [50, 150, 200]

function DonationCard({ id }: { id: string }) {
  const t = useT()
  const localize = useLocalize()
  const router = useRouter()
  const [type, setType] = useState('Sadaqah')
  const [amount, setAmount] = useState(150)
  const [custom, setCustom] = useState('')

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const chosen = custom ? Number(custom) : amount
    router.push(localize(`${DONATE_URL}?type=${encodeURIComponent(type)}&amount=${chosen}`))
  }

  return (
    <motion.form
      onSubmit={submit}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.35, duration: 0.7 }}
      aria-label={t.common.makeDonation}
      className="w-full max-w-sm overflow-hidden rounded-3xl bg-white shadow-2xl"
    >
      <div className="flex items-center justify-between bg-magenta px-6 py-3.5 text-white">
        <span className="text-lg font-medium">{t.common.makeDonation}</span>
        <span className="flex items-center gap-1 text-sm font-medium text-amber-soft">
          <Lock size={14} aria-hidden="true" /> {t.common.secure}
        </span>
      </div>

      <div className="space-y-4 p-6">
        <div className="grid grid-cols-2 gap-1 rounded-2xl bg-gray-100 p-1 text-sm">
          {GIVING_TYPES.map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => setType(g)}
              aria-pressed={type === g}
              className={`relative rounded-xl py-2 font-medium transition-colors ${
                type === g ? 'text-white' : 'text-ink hover:text-magenta'
              }`}
            >
              {type === g && (
                <motion.span
                  layoutId={`give-type-${id}`}
                  className="absolute inset-0 rounded-xl bg-magenta"
                  transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                />
              )}
              <span className="relative">{t.givingTypes[g]}</span>
            </button>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-3">
          {QUICK_AMOUNTS.map((a) => {
            const active = !custom && amount === a
            return (
              <button
                key={a}
                type="button"
                onClick={() => {
                  setAmount(a)
                  setCustom('')
                }}
                aria-pressed={active}
                className={`rounded-lg border py-2 font-semibold transition-colors ${
                  active
                    ? 'border-magenta bg-magenta/10 text-magenta'
                    : 'border-gray-300 bg-gray-100 text-ink hover:border-magenta'
                }`}
              >
                ${a}
              </button>
            )
          })}
        </div>

        <input
          type="number"
          min="1"
          inputMode="numeric"
          value={custom}
          onChange={(e) => setCustom(e.target.value)}
          placeholder={t.home.otherAmount}
          aria-label={t.home.otherAmountLabel}
          className="w-full rounded-lg border border-gray-300 bg-gray-100 px-4 py-2.5 placeholder:text-gray-600 focus:border-magenta focus:bg-white focus:ring-2 focus:ring-magenta/20 focus:outline-none"
        />

        <button
          type="submit"
          data-shine
          className="group mx-auto flex w-4/5 items-center justify-center gap-4 rounded-full bg-orange-deep py-2.5 font-medium text-white transition-transform hover:scale-105 hover:bg-orange-deeper"
        >
          {t.common.donateNow}
          <ArrowRight size={20} className="transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
        </button>
      </div>
    </motion.form>
  )
}

export default function Home() {
  const t = useT()
  // "$204,300 raised of $300,000", with the first amount highlighted
  const raised =
    appealFigures &&
    t.home.raisedOf(`$${appealFigures.raised.toLocaleString('en-US')}`, `$${appealFigures.goal.toLocaleString('en-US')}`)
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <HeroSlideshow photos={images.homeHero} />
        <div className="absolute inset-0 bg-linear-to-r from-black/75 via-black/55 to-black/40 rtl:bg-linear-to-l" />

        <div className="container-x relative pt-8 pb-10 md:pt-20 md:pb-14">
          <div className="flex items-start justify-between gap-10">
          <div className="max-w-2xl">
              <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
                <Link
                  href="/our-work/emergency-response"
                  className="group inline-flex flex-wrap items-center gap-x-2 gap-y-0.5 rounded-e-md border-s-4 border-orange-deep bg-black/40 py-2 ps-3 pe-4 text-sm text-white backdrop-blur-sm transition-colors hover:bg-black/55 sm:text-base"
                >
                  <span className="font-semibold">{t.home.badgeLabel}</span>
                  <span className="text-white/80">{t.home.badge}</span>
                  <ArrowRight size={16} className="text-white/70 transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5" />
                </Link>
              </motion.div>
              <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.7 }}
                className="mt-6 text-3xl leading-tight font-extrabold text-white md:mt-10 md:text-4xl"
              >
                {t.home.title1}
                <br />
                {t.home.title2}
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.7 }}
                className="mt-4 max-w-lg leading-relaxed text-white/90 md:mt-5"
              >
                {t.home.intro}
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.7 }}
                className="mt-6 flex flex-wrap gap-3 md:mt-8 md:gap-5"
              >
                <Link
                  href={DONATE_URL}
                  className="group flex items-center gap-2 rounded-full bg-amber-deep px-6 py-2.5 font-medium md:px-8 md:py-3 text-white transition-transform hover:scale-105"
                >
                  {t.common.donateNow}
                  <ArrowRight size={18} className="transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
                </Link>
                <Link
                  href="/our-work"
                  className="rounded-full border-2 border-white px-5 py-2 font-medium md:px-6 md:py-2.5 text-white transition-colors hover:bg-white hover:text-ink"
                >
                  {t.home.explore}
                </Link>
              </motion.div>
          </div>
          <div className="hidden w-95 shrink-0 lg:block">
            <DonationCard id="wide" />
          </div>
          </div>

          {/* On phones and tablets the donation box sits under the text */}
          <div className="mt-8 lg:hidden">
            <DonationCard id="narrow" />
          </div>

          {visible(homeStats) && (
            <div className="mt-10 grid grid-cols-2 gap-6 md:mt-16 md:grid-cols-4 md:gap-8 lg:max-w-[70%]">
              {homeStats.items.map((s, i) => (
                <Reveal key={s.label} delay={0.4 + i * 0.1} className="text-center">
                  <CountUp value={s.value} className="text-2xl font-bold text-amber md:text-4xl" />
                  <div className="mt-1 text-sm tracking-wide text-white uppercase">{t.home.stats[i]}</div>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Four ways we answer the call */}
      <section className="container-x py-10 md:py-16">
        <Reveal>
          <p className="text-lg font-medium text-magenta">{t.home.workKicker}</p>
          <h2 className="mb-6 text-2xl font-medium md:mb-10 md:text-3xl">{t.home.workTitle}</h2>
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          {workAreas.map((w, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <Link
                data-tilt
                href={w.to}
                className="group relative flex h-48 flex-col overflow-hidden rounded-sm p-5 pt-6 text-white shadow-lg sm:h-[440px] sm:p-6 sm:pt-20"
              >
                <img
                  src={w.image}
                  alt=""
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-linear-to-b from-black/30 via-black/55 to-black/80" />
                <span className="absolute -top-12 -end-12 h-32 w-32 rounded-full bg-white/25 transition-transform duration-500 group-hover:scale-150" />
                <div className="relative flex flex-1 flex-col">
                  <h3 className="text-2xl leading-tight font-bold">{t.home.workAreas[i].title}</h3>
                  <ul className="mt-4 space-y-0.5 text-white/95 sm:mt-8 sm:text-lg">
                    {t.home.workAreas[i].items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <span className="mt-auto flex items-center gap-3 ps-2 sm:text-lg">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white bg-white/10 transition-colors group-hover:bg-white group-hover:text-ink">
                      <Plus size={18} />
                    </span>
                    <span className="underline underline-offset-4">{t.common.readMore}</span>
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Appeal + stories (each part appears once confirmed in data/claims.js) */}
      {(visible(appeal) || visible(storiesClaim)) && (
        <section className="container-x pt-2 pb-14 md:pt-12 md:pb-24">
          <div className="grid gap-6 md:grid-cols-3">
            {visible(appeal) && (
              <Reveal className="h-full">
                <div className="flex h-full flex-col bg-magenta p-6 text-white shadow-lg">
                  <span className="mb-3 text-xs font-bold tracking-[0.2em] text-amber-soft uppercase">
                    {t.home.urgentAppeal}
                  </span>
                  <h3 className="text-xl leading-snug font-medium">{t.home.appealTitle}</h3>
                  <p className="mt-4 text-sm text-white/85">{t.home.appealText}</p>
                  <div className="mt-auto pt-5">
                    {appealFigures && (
                      <>
                        <div
                          role="progressbar"
                          aria-label={t.home.amountRaised}
                          aria-valuemin={0}
                          aria-valuemax={appealFigures.goal}
                          aria-valuenow={appealFigures.raised}
                          className="h-2 overflow-hidden rounded-full bg-pink-300/60"
                        >
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${Math.min(100, (appealFigures.raised / appealFigures.goal) * 100)}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.4, ease: 'easeOut', delay: 0.2 }}
                            className="h-full rounded-full bg-amber"
                          />
                        </div>
                        <p className="mt-3 text-sm">
                          <span className="text-amber-soft">{raised?.[0]}</span>
                          {raised?.[1]}
                        </p>
                      </>
                    )}
                    <Link
                      href={appeal.donateType ? `${DONATE_URL}?type=${encodeURIComponent(appeal.donateType)}` : DONATE_URL}
                      className="mt-4 inline-block rounded bg-amber-deep px-3 py-1.5 text-sm font-semibold transition-colors hover:bg-orange-deep"
                    >
                      {t.home.giveToAppeal}
                    </Link>
                  </div>
                </div>
              </Reveal>
            )}

            {visible(storiesClaim) &&
              posts.slice(0, 2).map((p, i) => (
                <Reveal key={p.slug} delay={(i + 1) * 0.1} className="h-full">
                  <Link
                    href={newsPath(p.slug)}
                    className="group block h-full overflow-hidden border border-gray-200 bg-white shadow-md transition-shadow hover:shadow-lg"
                  >
                    <div className="h-36 overflow-hidden sm:h-44">
                      <img
                        src={p.image}
                        alt=""
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-5">
                      <p className={`mb-2 text-xs font-bold tracking-[0.2em] uppercase ${i ? 'text-teal' : 'text-magenta'}`}>
                        {t.posts[p.slug].label} · {t.home.fieldStory}
                      </p>
                      <h3 className="font-medium">{t.posts[p.slug].title}</h3>
                      <p className="mt-2 text-sm text-gray-600">{t.posts[p.slug].homeText || t.posts[p.slug].excerpt}</p>
                    </div>
                  </Link>
                </Reveal>
              ))}
          </div>
        </section>
      )}

      {/* Partner logos, just above "Stay close to the work" (Najdah's request) */}
      <PartnerStrip className="bg-cream/50" />
    </div>
  )
}
