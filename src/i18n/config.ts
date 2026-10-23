// The website's languages. English lives at the plain addresses (/about-us); Turkish and
// Arabic get a prefix (/tr/about-us, /ar/about-us). src/proxy.ts does the routing.
export const LANGS = ['en', 'tr', 'ar'] as const
export type Lang = (typeof LANGS)[number]
export const DEFAULT_LANG: Lang = 'en'

export const isLang = (value: string | undefined): value is Lang => LANGS.includes(value as Lang)

// Arabic reads right to left; the browser flips the layout when <html dir="rtl">
export const dirOf = (lang: Lang) => (lang === 'ar' ? 'rtl' : 'ltr')

// Shown in the language switcher, each in its own language
export const LANG_NAMES: Record<Lang, string> = { en: 'English', tr: 'Türkçe', ar: 'العربية' }
export const LANG_SHORT: Record<Lang, string> = { en: 'EN', tr: 'TR', ar: 'عربي' }

// Locale for link previews (Open Graph)
export const OG_LOCALE: Record<Lang, string> = { en: 'en_KE', tr: 'tr_TR', ar: 'ar_AR' }

// '/about-us' → '/tr/about-us' for Turkish. Leaves outside links, #anchors and /api alone.
export function localize(lang: Lang, href: string) {
  if (lang === DEFAULT_LANG || !href.startsWith('/') || href.startsWith('//') || href.startsWith('/api')) return href
  return href === '/' ? `/${lang}` : `/${lang}${href}`
}

// '/tr/about-us' → '/about-us'. Also strips '/en': on the server, English pages are served from
// /en/... behind the scenes (src/proxy.ts), while the browser shows the plain address. Both must
// give the same answer, or the page differs between server and browser and React fails to load it.
export function stripLang(pathname: string) {
  const first = pathname.split('/')[1]
  if (!isLang(first)) return pathname
  return pathname.slice(first.length + 1) || '/'
}
