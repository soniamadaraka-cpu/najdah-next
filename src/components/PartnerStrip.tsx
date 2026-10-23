'use client'

import { useState } from 'react'
import Link from './Link'
import { useT } from '@/i18n/LangProvider'
import { useReducedMotion } from 'motion/react'
import { Pause, Play } from 'lucide-react'
import { partners } from '@/data/partners'
import { Reveal } from '@/lib/motion'

// A row of partner logos that glides slowly sideways. It pauses on hover or keyboard focus,
// has a pause button, and stays still for visitors who ask for less motion.
export default function PartnerStrip({ className = '' }) {
  const t = useT()
  const reduce = useReducedMotion()
  const [stopped, setStopped] = useState(false)
  const moving = !reduce && !stopped

  const logos = (hidden: boolean) =>
    partners.map((p) => (
      <li key={p.name} aria-hidden={hidden || undefined} className="shrink-0">
        <div className="flex h-24 w-44 items-center justify-center rounded-lg border border-gray-200 bg-white px-4 shadow-sm sm:w-52">
          <img src={p.logo} alt={hidden ? '' : p.name} loading="lazy" className="max-h-16 max-w-full object-contain" />
        </div>
      </li>
    ))

  return (
    <section aria-labelledby="partner-strip-h" className={`py-14 ${className}`}>
      <Reveal className="container-x mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-lg font-medium text-magenta">{t.partnerStrip.kicker}</p>
          <h2 id="partner-strip-h" className="text-2xl font-medium md:text-3xl">
            {t.partnerStrip.title}
          </h2>
        </div>
        <div className="flex items-center gap-4">
          {!reduce && (
            <button
              onClick={() => setStopped((v) => !v)}
              aria-label={stopped ? t.partnerStrip.start : t.partnerStrip.stop}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-300 text-ink transition-colors hover:border-magenta hover:text-magenta"
            >
              {stopped ? <Play size={15} aria-hidden="true" /> : <Pause size={15} aria-hidden="true" />}
            </button>
          )}
          <Link href="/our-partners" className="font-medium text-magenta underline underline-offset-4">
            {t.partnerStrip.seeAll}
          </Link>
        </div>
      </Reveal>

      {moving ? (
        <div className="partner-strip overflow-hidden" dir="ltr">
          {/* the list is repeated once so the loop is seamless; the copy is hidden from screen readers */}
          <ul className="partner-belt flex w-max gap-5">
            {logos(false)}
            {logos(true)}
          </ul>
        </div>
      ) : (
        <ul className="container-x flex flex-wrap justify-center gap-5">{logos(false)}</ul>
      )}
    </section>
  )
}
