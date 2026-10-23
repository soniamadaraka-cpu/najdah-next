'use client'

import { useT } from '@/i18n/LangProvider'

// For keyboard users: jumps past the header to the page content
export default function SkipLink() {
  const t = useT()
  return (
    <a
      href="#main"
      className="sr-only z-[60] rounded bg-magenta px-4 py-2 font-medium text-white focus:not-sr-only focus:fixed focus:top-3 focus:start-3"
    >
      {t.nav.skip}
    </a>
  )
}
