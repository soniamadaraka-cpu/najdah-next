'use client'

import { useState } from 'react'
import Link from '@/components/Link'
import { useT } from '@/i18n/LangProvider'
import { motion } from 'motion/react'
import { Reveal } from '@/lib/motion'
import { images } from '@/data/images'
import HeroSlideshow from '@/components/HeroSlideshow'
import { PARTNER_URL } from '@/data/site'
import { partners } from '@/data/partners'


export default function OurPartners() {
  const t = useT()
  const [hovered, setHovered] = useState(0)

  return (
    <div>
      {/* Hero */}
      <section className="grid bg-[#521634] lg:grid-cols-[1fr_1fr]">
        <div className="relative h-44 overflow-hidden sm:h-96 lg:h-auto">
          <HeroSlideshow photos={images.partnersHero} />
        </div>
        <div className="bg-white lg:bg-transparent">
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-ee-[50px] bg-[#ae0057] px-6 py-8 text-white sm:rounded-ee-[70px] sm:px-10 md:py-16 lg:me-[16%]"
          >
            <h1 className="text-2xl leading-tight font-bold sm:text-3xl md:text-4xl">
              {t.partners.heroTitle1}
              <br />
              {t.partners.heroTitle2}
            </h1>
            <p className="mt-5 max-w-md leading-relaxed md:mt-6">
              {t.partners.heroText}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Partner grid */}
      <section className="container-x py-10 md:py-20">
        <Reveal as="h2" className="mb-6 text-center text-2xl font-bold md:mb-14 md:text-4xl">
          {t.partners.title}
        </Reveal>
        {/* two logos per row on phones, three from tablets up */}
        <div
          className="mx-auto grid max-w-4xl grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-6 lg:gap-x-10"
          onMouseLeave={() => setHovered(0)}
        >
          {partners.map((p, i) => {
            const on = hovered === i
            return (
              <Reveal key={p.name} delay={i * 0.05} className="h-full">
                <div
                  onMouseEnter={() => setHovered(i)}
                  className={`flex h-full flex-col items-center justify-center gap-2 rounded-2xl border px-2 py-3 text-center transition-colors duration-300 sm:min-h-44 sm:gap-3 sm:px-4 sm:py-5 ${
                    on
                      ? 'border-amber-deep bg-amber-deep text-white'
                      : 'border-gray-200 bg-white text-ink'
                  }`}
                >
                  <span className="flex h-14 w-full items-center justify-center rounded-xl bg-white p-1.5 sm:h-20 sm:p-2">
                    <img src={p.logo} alt="" loading="lazy" className="max-h-full max-w-full object-contain" />
                  </span>
                  <span className="text-sm leading-snug sm:text-lg">{p.name}</span>
                  {p.note && <span className={`text-xs sm:text-sm ${on ? 'text-white' : 'text-gray-500'}`}>{t.partners.international}</span>}
                </div>
              </Reveal>
            )
          })}
        </div>
      </section>

      {/* Become a partner */}
      <section className="container-x">
        <div className="relative overflow-hidden rounded-3xl">
        <img
          data-parallax
          src={images.partnersBanner}
          alt=""
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/45" />
        <Reveal className="relative flex flex-col gap-6 px-6 py-10 text-white sm:px-10 md:flex-row md:items-end md:justify-between md:gap-8 md:px-14 md:py-16">
          <div>
            <h2 className="text-xl font-bold sm:text-2xl md:text-3xl">
              {t.partners.ctaTitle}
            </h2>
            <p className="mt-4 max-w-xl md:mt-6 md:text-xl">
              {t.partners.ctaText}
            </p>
          </div>
          <Link
            href={PARTNER_URL}
            className="shrink-0 self-start rounded-full bg-orange-deep px-8 py-2.5 text-lg font-semibold md:px-12 md:py-3 md:text-xl transition-transform hover:scale-105 hover:bg-orange-deeper md:self-auto"
          >
            {t.partners.become}
          </Link>
        </Reveal>
        </div>
      </section>
    </div>
  )
}
