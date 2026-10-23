import { NextResponse, type NextRequest } from 'next/server'
import { DEFAULT_LANG, isLang } from '@/i18n/config'

// Every page lives under app/[lang]. English keeps its plain addresses: /about-us is served
// from /en/about-us behind the scenes, and /en/about-us redirects to /about-us so each page has
// one address. /tr/... and /ar/... pass straight through.
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl
  const first = pathname.split('/')[1]

  if (first === DEFAULT_LANG) {
    const url = request.nextUrl.clone()
    url.pathname = pathname.slice(DEFAULT_LANG.length + 1) || '/'
    return NextResponse.redirect(url, 308)
  }
  if (isLang(first)) return NextResponse.next()

  const url = request.nextUrl.clone()
  url.pathname = `/${DEFAULT_LANG}${pathname === '/' ? '' : pathname}`
  return NextResponse.rewrite(url)
}

export const config = {
  // Not for the backend (/api), Next.js files, or anything with a file extension (images, robots.txt)
  matcher: ['/((?!api|_next|.*\\..*).*)'],
}
