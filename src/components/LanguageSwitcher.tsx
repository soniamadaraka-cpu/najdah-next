'use client'

import { usePathname, useRouter } from 'next/navigation'
import { Menu } from '@base-ui/react/menu'
import { Check, ChevronDown, Globe } from 'lucide-react'
import { LANGS, LANG_NAMES, LANG_SHORT, localize, stripLang, type Lang } from '@/i18n/config'
import { useLang, useT } from '@/i18n/LangProvider'

// EN / TR / عربي: opens the same page in the chosen language. The closed button shows the
// short code (it fits on a phone); the menu shows each language's full name, and drops down
// from the button with a short fade instead of the browser's plain list.
export default function LanguageSwitcher({ className = '' }: { className?: string }) {
  const lang = useLang()
  const t = useT()
  const router = useRouter()
  const pathname = usePathname()

  const change = (next: Lang) => {
    if (next === lang) return
    router.push(localize(next, stripLang(pathname)) + window.location.search + window.location.hash)
  }

  return (
    <Menu.Root modal={false}>
      <Menu.Trigger
        aria-label={t.nav.language}
        className={`group flex h-9 cursor-pointer items-center gap-1 rounded-full border border-gray-300 bg-white ps-2.5 pe-2 text-sm font-semibold text-ink transition-colors hover:border-magenta focus-visible:border-magenta focus-visible:outline-none data-popup-open:border-magenta ${className}`}
      >
        <Globe size={16} aria-hidden="true" className="text-gray-600" />
        <span>{LANG_SHORT[lang]}</span>
        <ChevronDown
          size={14}
          aria-hidden="true"
          className="text-gray-500 transition-transform duration-200 group-data-popup-open:rotate-180"
        />
      </Menu.Trigger>
      <Menu.Portal>
        <Menu.Positioner side="bottom" align="end" sideOffset={8} className="z-50">
          <Menu.Popup className="min-w-40 origin-(--transform-origin) rounded-xl border border-gray-200 bg-white p-1 shadow-lg shadow-black/10 transition-[opacity,scale] duration-150 ease-out data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0">
            <Menu.RadioGroup value={lang} onValueChange={(value) => change(value as Lang)}>
              {LANGS.map((l) => (
                <Menu.RadioItem
                  key={l}
                  value={l}
                  lang={l}
                  className="flex cursor-pointer items-center justify-between gap-6 rounded-lg px-3 py-2 text-sm text-ink outline-none select-none data-checked:font-semibold data-checked:text-magenta data-highlighted:bg-gray-100"
                >
                  {LANG_NAMES[l]}
                  <Menu.RadioItemIndicator>
                    <Check size={15} aria-hidden="true" />
                  </Menu.RadioItemIndicator>
                </Menu.RadioItem>
              ))}
            </Menu.RadioGroup>
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  )
}
