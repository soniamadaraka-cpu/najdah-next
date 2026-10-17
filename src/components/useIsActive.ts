'use client'

import { usePathname } from 'next/navigation'

// True when `href` is the page being shown. `exact` is for the home page ('/'),
// which would otherwise match every page.
export function useIsActive(href: string, exact = false) {
  const pathname = usePathname()
  return exact ? pathname === href : pathname === href || pathname.startsWith(`${href}/`)
}
