'use client'

import { usePathname, useRouter } from 'next/navigation'
import { ChevronDown, Globe } from 'lucide-react'
import { LANGS, LANG_NAMES, LANG_SHORT, localize, stripLang, type Lang } from '@/i18n/config'
import { useLang, useT } from '@/i18n/LangProvider'

// EN / TR / عربي: opens the same page in the chosen language. The closed button shows the
// short code (it fits on a phone); the list shows each language's full name.
export default function LanguageSwitcher({ className = '' }: { className?: string }) {
  const lang = useLang()
  const t = useT()
  const router = useRouter()
  const pathname = usePathname()

  const change = (next: Lang) => {
    router.push(localize(next, stripLang(pathname)) + window.location.search + window.location.hash)
  }

  return (
    <div className={`relative flex h-9 items-center gap-1 rounded-full border border-gray-300 bg-white ps-2.5 pe-2 text-sm font-semibold text-ink focus-within:border-magenta hover:border-magenta ${className}`}>
      <Globe size={16} aria-hidden="true" className="text-gray-600" />
      <span aria-hidden="true">{LANG_SHORT[lang]}</span>
      <ChevronDown size={14} aria-hidden="true" className="text-gray-500" />
      <select
        value={lang}
        onChange={(e) => change(e.target.value as Lang)}
        aria-label={t.nav.language}
        className="absolute inset-0 cursor-pointer opacity-0"
      >
        {LANGS.map((l) => (
          <option key={l} value={l} lang={l}>
            {LANG_NAMES[l]}
          </option>
        ))}
      </select>
    </div>
  )
}
