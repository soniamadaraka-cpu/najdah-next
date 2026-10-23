'use client'

import { usePathname } from 'next/navigation'
import { stripLang } from '@/i18n/config'

// True when `href` is the page being shown (in any language). `exact` is for the home page ('/'),
// which would otherwise match every page.
export function useIsActive(href: string, exact = false) {
  const pathname = stripLang(usePathname())
  return exact ? pathname === href : pathname === href || pathname.startsWith(`${href}/`)
}
