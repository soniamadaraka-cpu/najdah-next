'use client'

import Link from './Link'
import { useT } from '@/i18n/LangProvider'
import { Reveal } from '@/lib/motion'
import { DONATE_URL } from '@/data/site'

export default function FundTheWork() {
  const t = useT()
  return (
    <section className="container-x mt-12 md:mt-16">
      <Reveal className="flex flex-col gap-6 rounded-3xl bg-magenta px-6 py-10 text-white sm:px-12 md:flex-row md:items-center md:justify-between md:px-16 md:py-12">
        <div>
          <h2 className="text-2xl font-bold md:text-3xl">{t.fund.title}</h2>
          <p className="mt-3 max-w-sm text-lg leading-snug">
            {t.fund.text}
          </p>
        </div>
        <Link
          href={DONATE_URL}
          className="self-start rounded-full bg-orange-deep px-10 py-3 text-lg font-medium md:px-14 md:py-3.5 md:text-xl transition-transform hover:scale-105 hover:bg-orange-deeper md:self-center"
        >
          {t.common.donate}
        </Link>
      </Reveal>
    </section>
  )
}
