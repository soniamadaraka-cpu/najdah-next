'use client'

import { useState } from 'react'
import { Reveal, CountUp } from '@/lib/motion'
import { images, altFor } from '@/data/images'
import HeroSlideshow from '@/components/HeroSlideshow'
import { media } from '@/data/claims'
import { about } from '@/data/about'

const facts = [
  { value: '2012', label: 'founded by professionals from the region' },
  { value: '8', label: 'core programs from relief to development' },
  { value: '20+', label: 'counties reached across Kenya' },
  { value: '7', label: 'field offices in the ASAL regions' },
]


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
              Najdah Organization for Relief and Development (NORD)
            </h1>
            <p className="mt-5 max-w-lg leading-relaxed text-white md:mt-10">
              We work hand in hand with people facing recurring drought, flooding, clan conflict,
              and historical marginalization — building not just emergency response, but dignity,
              resilience, and a real pathway forward.
            </p>
          </Reveal>
          {/* Phones and tablets: a 2 × 2 grid, number above its label. Laptops: one row per fact. */}
          <div className="grid grid-cols-2 gap-x-6 lg:block lg:pl-10">
            {facts.map((f, i) => (
              <Reveal
                key={f.label}
                delay={i * 0.12}
                className="flex flex-col gap-1 border-b border-white/60 py-3 lg:flex-row lg:items-center lg:justify-between lg:gap-6 lg:py-5"
              >
                <CountUp value={f.value} className="text-2xl font-medium text-amber md:text-3xl" />
                <span className="text-sm leading-snug font-semibold text-white lg:max-w-52 lg:text-right lg:text-[15px]">{f.label}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="relative overflow-hidden bg-cream">
        <LogoShapes className="absolute -top-6 -right-16 w-[420px] opacity-15" />
        <div className="container-x relative grid items-start gap-8 py-12 md:gap-12 md:py-20 lg:grid-cols-2 lg:gap-16">
          <Reveal className="lg:sticky lg:top-36">
            <img
              data-parallax
              src={images.aboutVideo}
              alt={altFor(images.aboutVideo)}
              loading="lazy"
              className="aspect-4/3 w-full object-cover"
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

      {/* Mission / Vision */}
      <section className="grid bg-magenta md:grid-cols-2">
        <Reveal className="rounded-br-[60px] bg-amber-deep px-6 py-10 text-white md:rounded-br-[80px] md:px-14 md:py-12">
          <h2 className="mb-4 text-xl font-bold uppercase md:mb-5 md:text-2xl">Our mission</h2>
          <p className="max-w-lg text-lg leading-snug md:text-xl">{about.mission}</p>
        </Reveal>
        <div className="relative bg-white">
          <Reveal
            delay={0.15}
            className="h-full rounded-br-[60px] bg-magenta px-6 py-10 text-white md:rounded-br-[80px] md:py-12"
          >
            <h2 className="mb-4 text-xl font-bold uppercase md:mb-5 md:text-2xl">Our vision</h2>
            <p className="max-w-lg leading-snug md:text-lg">{about.vision}</p>
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section className="relative overflow-hidden">
        <LogoShapes className="absolute top-24 -left-24 w-[460px] opacity-10" />
        <div className="container-x relative grid gap-8 py-12 md:py-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
          <Reveal>
            <h2 className="text-4xl leading-[0.95] font-medium text-magenta uppercase md:text-6xl">
              Our
              <br />
              values
            </h2>
            <p className="mt-2 text-xl font-medium md:text-3xl">What guides us</p>
            <p className="mt-5 max-w-md text-lg leading-snug md:mt-8 md:text-xl">
              To serve vulnerable communities without discrimination by improving access to
              healthcare, education, sustainable livelihoods, shelter, clean water, and community
              facilities.
            </p>
          </Reveal>
          <div className="grid gap-2 sm:grid-cols-2">
            {about.values.map((v, i) => {
              const active = activeValue === i
              // with an odd number of values the last card spans both columns and sizes to its text
              const wide = i === about.values.length - 1 && about.values.length % 2 === 1
              return (
                <Reveal key={v.title} delay={i * 0.08} className={wide ? 'sm:col-span-2' : ''}>
                  <button
                    onMouseEnter={() => setActiveValue(i)}
                    onFocus={() => setActiveValue(i)}
                    className={`h-full w-full border p-5 text-left shadow-md transition-colors duration-300 ${wide ? '' : 'sm:min-h-[240px]'} ${
                      active ? 'border-magenta bg-magenta text-white' : 'border-gray-300 bg-white'
                    }`}
                  >
                    <h3 className="text-lg font-semibold">{v.title}</h3>
                    <p className={`mt-2 text-sm leading-snug sm:mt-4 ${active ? 'text-white' : 'text-gray-800'}`}>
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
        <Reveal className="flex flex-col justify-between gap-5 bg-magenta px-6 py-8 shadow-lg md:flex-row md:items-center md:gap-6 md:py-10">
          <div>
            <h3 className="text-xl font-medium text-white">How we work</h3>
            <p className="mt-3 max-w-3xl text-sm text-white/90">
              Community-led design · Partnership with local authorities and faith leaders ·
              Accountability to the people we serve · Anticipatory action before crises ·
              Transparent reporting to every donor.
            </p>
          </div>
          {/* As in the design. Until the report file arrives (data/claims.js), it says so instead of going nowhere */}
          <div className="shrink-0 self-start md:self-center md:text-right">
            {media.annualReport ? (
              <a
                href={media.annualReport}
                className="inline-block rounded bg-amber-deep px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-orange-deep"
              >
                Read our annual report
              </a>
            ) : (
              <>
                <button
                  onClick={() => setReportNote(true)}
                  className="rounded bg-amber-deep px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-orange-deep"
                >
                  Read our annual report
                </button>
                <p role="status" className="mt-2 text-sm text-white/90">
                  {reportNote ? 'The annual report will be available here soon.' : ''}
                </p>
              </>
            )}
          </div>
        </Reveal>
      </section>
    </div>
  )
}
