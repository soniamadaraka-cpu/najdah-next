'use client'

import { useEffect, useState, type CSSProperties } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence, useReducedMotion } from 'motion/react'
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play, Plus } from 'lucide-react'
import { Reveal } from '@/lib/motion'
import { images } from '@/data/images'
import { headquarters, fieldOffices, otherLocations } from '@/data/offices'
import OfficeMap from '@/components/OfficeMapLazy'
import FundTheWork from '@/components/FundTheWork'
import PartnerStrip from '@/components/PartnerStrip'
import { themes, themePath, type Theme } from '@/data/themes'

// How far down each of the six visible pillars reaches, as a share of the section width.
const SLOT_BOTTOMS = [0.63, 0.76, 0.84, 0.84, 0.76, 0.63]
const COL = 110 / 711 // pillar width relative to the section, from the design
const START = 22 / 711
const HEIGHT = 0.865 // section height relative to its width
const AUTOPLAY_MS = 4500

function ThemeCard({ theme, className = '', style }: { theme: Theme; className?: string; style?: CSSProperties }) {
  return (
    <Link
      href={themePath(theme.slug)}
      style={style}
      className={`group flex flex-col items-center justify-end bg-amber-deep px-[0.6vw] pb-[2.6vw] text-center text-white shadow-md transition-colors hover:bg-orange-deep ${className}`}
    >
      <h3 className="text-[clamp(14px,1.45vw,26px)] leading-tight font-bold">{theme.title}</h3>
      <p className="mt-[1.4vw] text-[clamp(12px,0.95vw,17px)] leading-relaxed text-white/90">
        {theme.text}
      </p>
      <span className="mt-[1.6vw] flex items-center gap-1.5 text-[clamp(11px,0.85vw,16px)]">
        <span className="flex h-[1.2em] w-[1.2em] items-center justify-center rounded-full bg-white text-amber-deep">
          <Plus size="0.9em" strokeWidth={3} aria-hidden="true" />
        </span>
        <span className="border-b border-white/80">Read more</span>
      </span>
    </Link>
  )
}

function ThemesArch() {
  // index of the theme shown in the first (left-most) pillar
  const [offset, setOffset] = useState(0)
  const [dir, setDir] = useState(1)
  const [paused, setPaused] = useState(false) // mouse over / keyboard focus inside
  const [stopped, setStopped] = useState(false) // pause button
  const reduce = useReducedMotion()

  const step = (d: number) => {
    setDir(d)
    setOffset((o) => (o + d + themes.length) % themes.length)
  }

  useEffect(() => {
    if (paused || stopped || reduce) return
    const id = setInterval(() => step(1), AUTOPLAY_MS)
    return () => clearInterval(id)
  }, [paused, stopped, reduce])

  return (
    <>
      {/* Desktop / tablet: the arch from the design; themes slide through the pillars */}
      <section
        className="relative mx-auto hidden w-full max-w-[1920px] overflow-hidden md:block"
        style={{ aspectRatio: `1 / ${HEIGHT}` }}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setPaused(false)}
        aria-roledescription="carousel"
        aria-label="Our eight themes"
      >
        {!reduce && (
          <button
            onClick={() => setStopped((v) => !v)}
            aria-label={stopped ? 'Start moving the themes' : 'Stop moving the themes'}
            className="absolute right-[3%] bottom-[2%] z-20 flex h-8 w-8 items-center justify-center rounded-full bg-amber-deep text-white transition-colors hover:bg-orange-deep"
          >
            {stopped ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
          </button>
        )}
        {/* pillars at the edges double as previous / next buttons */}
        <button
          onClick={() => step(-1)}
          aria-label="Previous theme"
          className="group absolute top-0 left-[-10%] z-10 flex h-[48%] w-[12.5%] items-end justify-end rounded-b-full bg-amber-deep pr-[0.6vw] pb-[3vw] text-white transition-colors hover:bg-orange-deep"
        >
          <ChevronLeft aria-hidden="true" className="h-[1.8vw] w-[1.8vw] transition-transform group-hover:-translate-x-1" />
        </button>
        <button
          onClick={() => step(1)}
          aria-label="Next theme"
          className="group absolute top-0 right-[-10%] z-10 flex h-[48%] w-[12.5%] items-end justify-start rounded-b-full bg-amber-deep pb-[3vw] pl-[0.6vw] text-white transition-colors hover:bg-orange-deep"
        >
          <ChevronRight aria-hidden="true" className="h-[1.8vw] w-[1.8vw] transition-transform group-hover:translate-x-1" />
        </button>

        {SLOT_BOTTOMS.map((bottom, slot) => {
          const theme = themes[(offset + slot) % themes.length]
          return (
            <motion.div
              key={slot}
              initial={{ y: '-30%', opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.25 + Math.abs(slot - 2.5) * 0.12, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              data-pillar
              className="absolute top-0 overflow-hidden rounded-b-full"
              style={{
                left: `${(START + slot * COL) * 100}%`,
                width: `${(COL - 0.003) * 100}%`,
                height: `${(bottom / HEIGHT) * 100}%`,
              }}
            >
              <AnimatePresence initial={false} custom={dir}>
                <motion.div
                  key={theme.title}
                  custom={dir}
                  variants={{
                    enter: (d) => ({ x: d > 0 ? '100%' : '-100%', opacity: 0 }),
                    center: { x: 0, opacity: 1 },
                    exit: (d) => ({ x: d > 0 ? '-100%' : '100%', opacity: 0 }),
                  }}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0"
                >
                  <ThemeCard theme={theme} className="h-full cursor-pointer rounded-b-full" />
                </motion.div>
              </AnimatePresence>
            </motion.div>
          )
        })}

        {/* every theme as a plain list for screen readers (the pillars show six at a time) */}
        <ul className="sr-only">
          {themes.map((t) => (
            <li key={t.slug}>
              <Link href={themePath(t.slug)} tabIndex={-1}>
                {t.title}
              </Link>
            </li>
          ))}
        </ul>

        {/* photo dome */}
        <motion.div
          initial={{ scale: 1.08, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1 }}
          className="absolute left-[-12%] w-[124%] overflow-hidden rounded-[50%] border-[5px] border-amber"
          style={{ aspectRatio: '124 / 100', top: `${(-0.59 / HEIGHT) * 100}%` }}
        >
          <img src={images.workHero} alt="" className="absolute inset-0 h-full w-full object-cover object-[50%_75%]" />
          <div className="absolute inset-0 bg-black/45" />
          <div className="absolute inset-x-0 bottom-[20%] mx-auto max-w-[48%] text-center text-white">
            <h1 className="text-[clamp(26px,3.1vw,56px)] leading-[1.1] font-extrabold">
              Eight themes.
              <br />
              One mission.
            </h1>
            <p className="mt-[1.6vw] text-[clamp(12px,1.05vw,20px)] leading-relaxed">
              NORD's programming addresses the full arc of need — from urgent humanitarian response
              to long-term, community-owned development. Each programme below opens as its own page.
            </p>
          </div>
        </motion.div>
      </section>

      {/* Mobile: dome on top, pillars in a grid */}
      <section className="md:hidden">
        <div className="relative overflow-hidden rounded-b-[50%] border-b-[5px] border-amber pt-10 pb-14">
          <img src={images.workHero} alt="" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-black/50" />
          <div className="relative px-6 text-center text-white">
            <h1 className="text-2xl leading-tight font-extrabold">
              Eight themes.
              <br />
              One mission.
            </h1>
            <p className="mt-4 text-sm leading-relaxed">
              NORD's programming addresses the full arc of need — from urgent humanitarian response
              to long-term, community-owned development.
            </p>
          </div>
        </div>
        {/* Phones: a gentle curve at the bottom instead of the full arch, so the text has room */}
        <div className="grid grid-cols-2 gap-3 px-4 pt-6">
          {themes.map((t) => (
            <Reveal key={t.title} className="h-full">
              <ThemeCard theme={t} className="h-full min-h-40 rounded-t-2xl rounded-b-[2.5rem] px-3 pt-5 pb-6" />
            </Reveal>
          ))}
        </div>
      </section>
    </>
  )
}

export default function OurWork() {
  // null = show every office; otherwise the name of the office to zoom to
  const [active, setActive] = useState<string | null>(null)
  const places = [headquarters, ...fieldOffices, ...otherLocations]

  const focus = (name: string | null) => {
    setActive(name)
    document.getElementById('ground-operations')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }

  return (
    <div>
      <ThemesArch />

      <FundTheWork />

      {/* From Nairobi into the ASAL regions */}
      <section className="container-x py-10 md:py-20 lg:px-24">
        <Reveal>
          <h2 className="text-2xl font-medium md:text-3xl">From Nairobi into the ASAL regions</h2>
          <p className="mt-4 max-w-3xl text-gray-800 md:mt-6">
            Headquartered in Nairobi, NORD's operational reach extends across more than 20 counties
            in Kenya, with a strategic and sustained focus on the country's hardest-to-reach and
            most climate-vulnerable ASAL regions. We maintain dedicated operational field offices
            in Wajir, Garissa, Tana River, Mandera, Isiolo, Lamu and Marsabit counties.
          </p>
        </Reveal>

        <Reveal
          delay={0.1}
          className="mt-8 flex max-w-xl flex-col gap-4 rounded-br-[50px] bg-amber-deep px-5 py-5 text-white sm:flex-row sm:items-center sm:gap-8"
        >
          <div>
            <p className="text-2xl font-medium">Nairobi</p>
            <p className="text-sm">Headquarters</p>
          </div>
          <button
            onClick={() => focus(active === null ? 'Nairobi' : null)}
            className="group flex items-center gap-4 self-start bg-black/15 px-5 py-2 text-sm transition-colors hover:bg-black/25 sm:self-auto"
          >
            {active === null ? 'View ground operations' : 'Show all offices'}
            <ArrowRight size={22} strokeWidth={1.5} className="transition-transform group-hover:translate-x-1" />
          </button>
        </Reveal>

        {/* Field office timeline */}
        <div className="relative mt-8 overflow-x-auto pb-2 md:mt-12">
          <div className="relative flex min-w-[640px] justify-between">
            <div className="absolute top-5 right-0 left-0 border-t-2 border-dashed border-magenta" />
            {fieldOffices.map((o, i) => {
              const on = active === o.name
              return (
                <Reveal key={o.name} delay={i * 0.07}>
                  <button
                    onClick={() => focus(o.name)}
                    className="group relative flex flex-col items-center text-center"
                  >
                    <span
                      className={`flex h-10 w-10 items-center justify-center rounded-full border bg-white transition-all ${
                        on ? 'scale-125 border-amber' : 'border-magenta group-hover:scale-110'
                      }`}
                    >
                      <span className={`h-6 w-6 rounded-full ${on ? 'bg-amber' : 'bg-magenta'}`} />
                    </span>
                    <span className={`mt-3 text-sm font-semibold ${on ? 'text-magenta' : ''}`}>
                      {o.name}
                    </span>
                    <span className="mt-3 text-sm text-gray-700">Field office</span>
                  </button>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* Map */}
      <section id="ground-operations" className="relative h-[380px] md:h-[640px]">
        <OfficeMap places={places} active={active} onSelect={setActive} className="h-full w-full" />
      </section>

      <PartnerStrip />
    </div>
  )
}
