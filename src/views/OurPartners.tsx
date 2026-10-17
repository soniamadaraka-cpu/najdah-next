'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion } from 'motion/react'
import { Reveal } from '@/lib/motion'
import { images } from '@/data/images'
import HeroSlideshow from '@/components/HeroSlideshow'
import { PARTNER_URL } from '@/data/site'
import { partners } from '@/data/partners'
import { about } from '@/data/about'


export default function OurPartners() {
  const [hovered, setHovered] = useState(0)

  return (
    <div>
      {/* Hero */}
      <section className="grid bg-[#521634] lg:grid-cols-[1fr_1fr]">
        <div className="relative h-72 overflow-hidden sm:h-96 lg:h-auto">
          <HeroSlideshow photos={images.partnersHero} />
        </div>
        <div className="bg-white lg:bg-transparent">
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-br-[70px] bg-[#ae0057] px-8 py-12 text-white sm:px-10 md:py-16 lg:mr-[16%]"
          >
            <h1 className="text-3xl leading-tight font-bold md:text-4xl">
              Credibility built
              <br />
              on partnership
            </h1>
            <p className="mt-10 max-w-md leading-loose">
              {about.story[2].replace('Our credibility is built on partnership. ', '')}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Partner grid */}
      <section className="container-x py-16 md:py-20">
        <Reveal as="h2" className="mb-14 text-center text-3xl font-bold md:text-4xl">
          Our partners
        </Reveal>
        <div
          className="mx-auto grid max-w-4xl grid-cols-1 gap-6 sm:grid-cols-3 lg:gap-x-10"
          onMouseLeave={() => setHovered(0)}
        >
          {partners.map((p, i) => {
            const on = hovered === i
            return (
              <Reveal key={p.name} delay={i * 0.05} className="h-full">
                <div
                  onMouseEnter={() => setHovered(i)}
                  className={`flex h-full min-h-44 flex-col items-center justify-center gap-3 rounded border px-4 py-5 text-center shadow-md transition-all duration-300 ${
                    on
                      ? '-translate-y-1 border-amber-deep bg-amber-deep text-white shadow-lg'
                      : 'border-gray-300 bg-white text-ink'
                  }`}
                >
                  <span className="flex h-20 w-full items-center justify-center rounded bg-white p-2">
                    <img src={p.logo} alt="" loading="lazy" className="max-h-full max-w-full object-contain" />
                  </span>
                  <span className="text-lg leading-snug">{p.name}</span>
                  {p.note && <span className={`text-sm ${on ? 'text-white' : 'text-gray-500'}`}>{p.note}</span>}
                </div>
              </Reveal>
            )
          })}
        </div>
      </section>

      {/* Become a partner */}
      <section className="relative overflow-hidden rounded-br-[40px]">
        <img
          data-parallax
          src={images.partnersBanner}
          alt=""
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/45" />
        <Reveal className="container-x relative flex flex-col gap-8 py-16 text-white md:flex-row md:items-end md:justify-between md:px-24 md:py-20">
          <div>
            <h2 className="text-2xl font-bold md:text-3xl">
              Partner with us on Charity &amp; Community Development
            </h2>
            <p className="mt-6 max-w-xl text-lg md:text-xl">
              We welcome institutional partners, county governments and community organisations.
            </p>
          </div>
          <Link
            href={PARTNER_URL}
            className="shrink-0 self-start rounded-full bg-orange-deep px-12 py-3 text-xl font-semibold transition-transform hover:scale-105 hover:bg-orange-deeper md:self-auto"
          >
            Become a partner
          </Link>
        </Reveal>
      </section>
    </div>
  )
}
