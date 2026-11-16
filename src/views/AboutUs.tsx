'use client'

import { useState } from 'react'
import { Reveal, CountUp } from '@/lib/motion'
import { images, altFor } from '@/data/images'
import HeroSlideshow from '@/components/HeroSlideshow'
import { media } from '@/data/claims'
import { useT } from '@/i18n/LangProvider'
import { org } from '@/data/org'

// The numbers; their labels are in the language files (about.facts)
const FACTS = ['2012', '8', '20+', '7']


// Faded logo "people" shapes used as background decoration, as in the design
function LogoShapes({ className = '' }) {
  return (
    <svg viewBox="0 0 600 640" aria-hidden="true" className={`pointer-events-none ${className}`}>
      <circle cx="410" cy="45" r="32" fill="#ff9a00" />
      <circle cx="186" cy="124" r="32" fill="#ff9a00" />
      <circle cx="155" cy="406" r="32" fill="#ff9a00" />
      <path d="M310 0c-20 60-25 140 40 165 45 17 90 0 115-30-60 30-150 25-155-135z" fill="#006b68" />
      <path d="M252 100c10 50-20 90-135 100 80 10 140-10 135-100z" fill="#1b2a5c" />
      <path d="M0 315c130-80 260-110 290 30 20 90-10 170-22 205-5-120-60-240-268-235z" fill="#f25a00" />
      <path d="M582 183C430 150 330 240 320 360c-8 100 30 200 55 278C330 450 350 260 582 183z" fill="#9a004e" />
    </svg>
  )
}

export default function AboutUs() {
  const t = useT()
  const about = t.about
  const facts = FACTS.map((value, i) => ({ value, label: about.facts[i] }))
  const [reportNote, setReportNote] = useState(false)
  const [activeValue, setActiveValue] = useState(0)

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <HeroSlideshow photos={images.aboutHero} />
        <div className="absolute inset-0 bg-black/55" />
        <div className="container-x relative grid gap-8 py-10 md:py-20 lg:grid-cols-[1.2fr_1fr] lg:gap-12">
          <Reveal>
            <h1 className="max-w-xl text-2xl leading-snug font-bold text-amber md:text-4xl">
              {about.heroTitle}
            </h1>
            <p className="mt-5 max-w-lg leading-relaxed text-white md:mt-6">
              {about.heroText}
            </p>
          </Reveal>
          {/* Phones and tablets: a 2 × 2 grid, number above its label. Laptops: one row per fact. */}
          <div className="grid grid-cols-2 gap-x-6 lg:block lg:ps-10">
            {facts.map((f, i) => (
              <Reveal
                key={f.label}
                delay={i * 0.12}
                className="flex flex-col gap-1 border-b border-white/60 py-3 lg:flex-row lg:items-center lg:justify-between lg:gap-6 lg:py-5"
              >
                <CountUp value={f.value} className="text-2xl font-medium text-amber md:text-3xl" />
                <span className="text-sm leading-snug font-semibold text-white lg:max-w-52 lg:text-end lg:text-[15px]">{f.label}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="relative overflow-hidden bg-cream">
        <LogoShapes className="absolute -top-6 -end-16 w-[420px] opacity-15" />
        <div className="container-x relative grid items-start gap-8 py-12 md:gap-12 md:py-20 lg:grid-cols-2 lg:gap-16">
          <Reveal className="lg:sticky lg:top-36">
            <img
              data-parallax
              src={images.aboutVideo}
              alt={altFor(images.aboutVideo)}
              loading="lazy"
              className="aspect-video w-full rounded-3xl object-cover sm:aspect-4/3"
            />
          </Reveal>
          <Reveal delay={0.15} className="space-y-4 md:space-y-6">
            {about.story.map((para, i) => (
              <p
                key={para.slice(0, 30)}
                className="leading-relaxed text-gray-800 md:text-lg"
              >
                {para}
              </p>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Mission / Vision: two rounded cards, each statement quoted and signed */}
      <section className="bg-gray-50">
        <div className="container-x grid gap-5 py-12 md:grid-cols-2 md:gap-6 md:py-16">
          {[
            { title: about.mission, text: about.missionText, tone: 'bg-amber-deep' },
            { title: about.vision, text: about.visionText, tone: 'bg-magenta' },
          ].map((card, i) => (
            <Reveal key={card.title} delay={i * 0.15} className={`flex flex-col rounded-3xl p-8 text-white md:p-10 ${card.tone}`}>
              <h2 className="text-xl font-bold md:text-2xl">{card.title}</h2>
              <p className="mt-5 mb-8 text-lg leading-relaxed text-white/90 italic md:text-xl">“{card.text}”</p>
              <p className="mt-auto border-t border-white/20 pt-5 text-sm text-white/75">{org.name}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="relative overflow-hidden">
        <LogoShapes className="absolute top-24 -start-24 w-[460px] opacity-10" />
        <div className="container-x relative grid gap-8 py-12 md:py-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
          <Reveal>
            <h2 className="text-4xl leading-tight font-bold text-magenta md:text-5xl">
              {about.valuesTitle1} {about.valuesTitle2}
            </h2>
            <p className="mt-2 text-xl font-medium md:text-2xl">{about.valuesKicker}</p>
            <p className="mt-5 max-w-md text-lg leading-snug md:mt-8 md:text-xl">
              {about.valuesText}
            </p>
          </Reveal>
          <div className="grid gap-3 sm:grid-cols-2">
            {about.values.map((v, i) => {
              const active = activeValue === i
              // with an odd number of values the last card spans both columns and sizes to its text
              const wide = i === about.values.length - 1 && about.values.length % 2 === 1
              return (
                <Reveal key={v.title} delay={i * 0.08} className={wide ? 'sm:col-span-2' : ''}>
                  <button
                    onMouseEnter={() => setActiveValue(i)}
                    onFocus={() => setActiveValue(i)}
                    className={`h-full w-full rounded-2xl border p-6 text-start transition-colors duration-300 ${wide ? '' : 'sm:min-h-[220px]'} ${
                      active ? 'border-magenta bg-magenta text-white' : 'border-gray-200 bg-white'
                    }`}
                  >
                    <h3 className="text-lg font-semibold">{v.title}</h3>
                    <p className={`mt-2 text-sm leading-relaxed sm:mt-3 ${active ? 'text-white/90' : 'text-gray-700'}`}>
                      {v.text}
                    </p>
                  </button>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* How we work */}
      <section className="container-x pt-4 pb-4">
        <Reveal className="flex flex-col justify-between gap-5 rounded-3xl bg-magenta px-8 py-8 md:flex-row md:items-center md:gap-6 md:px-10 md:py-10">
          <div>
            <h3 className="text-xl font-medium text-white">{about.howTitle}</h3>
            <p className="mt-3 max-w-3xl text-sm text-white/90">
              {about.howText}
            </p>
          </div>
          {/* As in the design. Until the report file arrives (data/claims.js), it says so instead of going nowhere */}
          <div className="shrink-0 self-start md:self-center md:text-end">
            {media.annualReport ? (
              <a
                href={media.annualReport}
                className="inline-block rounded-full bg-amber-deep px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-orange-deep"
              >
                {about.report}
              </a>
            ) : (
              <>
                <button
                  onClick={() => setReportNote(true)}
                  className="rounded-full bg-amber-deep px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-orange-deep"
                >
                  {about.report}
                </button>
                <p role="status" className="mt-2 text-sm text-white/90">
                  {reportNote ? about.reportSoon : ''}
                </p>
              </>
            )}
          </div>
        </Reveal>
      </section>
    </div>
  )
}
