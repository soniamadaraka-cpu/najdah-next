'use client'

import { Languages } from 'lucide-react'
import { useLang, useT } from '@/i18n/LangProvider'

// The legal pages are only in English (a legal text needs a professional translation).
// On the Turkish and Arabic sites this says so, and keeps the English text left to right.
export default function EnglishOnly({ children }: { children: React.ReactNode }) {
  const lang = useLang()
  const t = useT()
  if (lang === 'en') return <>{children}</>
  return (
    <>
      <p className="container-x mt-8 flex max-w-3xl items-start gap-3 rounded-lg bg-cream px-5 py-4 text-ink">
        <Languages size={20} aria-hidden="true" className="mt-0.5 shrink-0 text-magenta" />
        {t.legalNote}
      </p>
      <div lang="en" dir="ltr">
        {children}
      </div>
    </>
  )
}
