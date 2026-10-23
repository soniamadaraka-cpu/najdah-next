'use client'

import { createContext, useContext } from 'react'
import { DEFAULT_LANG, localize, type Lang } from './config'
import { dicts } from './dicts'

const LangContext = createContext<Lang>(DEFAULT_LANG)

// Set once in the root layout from the address (/tr/..., /ar/...)
export function LangProvider({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return <LangContext.Provider value={lang}>{children}</LangContext.Provider>
}

export const useLang = () => useContext(LangContext)

// The words for the current language: const t = useT(); t.nav.home
export const useT = () => dicts[useLang()]

// Turns '/donate' into '/tr/donate' on the Turkish site
export function useLocalize() {
  const lang = useLang()
  return (href: string) => localize(lang, href)
}
