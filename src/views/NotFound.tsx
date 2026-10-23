'use client'

import Link from '@/components/Link'
import { useT } from '@/i18n/LangProvider'

export default function NotFound() {
  const t = useT()
  return (
    <section className="container-x max-w-xl py-20 text-center md:py-28">
      <p className="text-lg font-medium text-magenta">{t.notFound.kicker}</p>
      <h1 className="mt-3 text-3xl font-bold">{t.notFound.title}</h1>
      <p className="mt-4 text-gray-700">{t.notFound.text}</p>
      <Link
        href="/"
        className="mt-8 inline-block rounded-full bg-orange-deep px-8 py-3 font-medium text-white transition-colors hover:bg-orange-deeper"
      >
        {t.notFound.home}
      </Link>
    </section>
  )
}
