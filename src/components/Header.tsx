'use client'

import { useEffect, useState } from 'react'
import Link from './Link'
import { motion } from 'motion/react'
import { Mail } from 'lucide-react'
import SocialLinks from './SocialLinks'
import LanguageSwitcher from './LanguageSwitcher'
import { useIsActive } from './useIsActive'
import { DONATE_URL, VOLUNTEER_URL } from '@/data/site'
import { org } from '@/data/org'
import { useT } from '@/i18n/LangProvider'
import type { Dict } from '@/i18n/en'

const links = (nav: Dict['nav']) => [
  { href: '/', label: nav.home },
  { href: '/about-us', label: nav.about },
  { href: '/our-work', label: nav.work },
  { href: '/our-partners', label: nav.partners },
  { href: '/news', label: nav.news },
  { href: '/contact', label: nav.contact },
]

// Laptop menu item: magenta when it's the current page, with the orange underline sliding between items
function MainLink({ href, label }: { href: string; label: string }) {
  const active = useIsActive(href, href === '/')
  return (
    <Link
      href={href}
      aria-current={active ? 'page' : undefined}
      className={`relative py-2 text-[15px] font-medium transition-colors ${
        active ? 'text-magenta' : 'text-ink hover:text-magenta'
      }`}
    >
      {label}
      {active && (
        <motion.span layoutId="nav-underline" className="absolute inset-x-1 -bottom-1 h-[3px] rounded-full bg-orange" />
      )}
    </Link>
  )
}

// Phone and tablet menu item (the row under the logo)
function RowLink({ href, label }: { href: string; label: string }) {
  const active = useIsActive(href, href === '/')
  return (
    <Link
      href={href}
      aria-current={active ? 'page' : undefined}
      className={`relative block py-2 text-sm font-medium ${active ? 'text-magenta' : 'text-ink'}`}
    >
      {label}
      {active && <span className="absolute inset-x-0 bottom-0.5 h-[3px] rounded-full bg-orange" />}
    </Link>
  )
}

export default function Header() {
  const t = useT()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 bg-white transition-shadow ${scrolled ? 'shadow-md' : 'border-b border-gray-200'}`}
    >
      {/* Top bar: email and social media. Hidden on phones to keep the sticky header short;
          both are in the footer too. */}
      <div className="on-dark hidden bg-magenta-dark text-sm text-white md:block">
        <div className="container-x flex h-10 items-center justify-between gap-4">
          <a href={`mailto:${org.email}`} className="flex items-center gap-2 text-white/90 hover:text-amber">
            <Mail size={15} aria-hidden="true" />
            {org.email}
          </a>
          <SocialLinks />
        </div>
      </div>

      <div className="container-x flex h-16 items-center justify-between gap-6 md:h-20">
        <Link href="/" aria-label={t.nav.homeLabel} className="shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element -- same plain <img> as the Vite site, so it looks identical */}
          <img src="/logo.png" alt="Najdah" className="h-8 w-auto sm:h-9 md:h-11" />
        </Link>

        <nav aria-label={t.nav.main} className="hidden items-center gap-8 whitespace-nowrap xl:flex">
          {links(t.nav).map((l) => (
            <MainLink key={l.href} {...l} />
          ))}
        </nav>

        <div className="hidden items-center gap-4 whitespace-nowrap xl:flex">
          <LanguageSwitcher />
          <Link
            href={VOLUNTEER_URL}
            className="rounded-full border-2 border-orange px-5 py-2 text-[15px] font-medium text-ink transition-colors hover:bg-orange-deep hover:text-white"
          >
            {t.common.volunteer}
          </Link>
          <Link
            href={DONATE_URL}
            className="rounded-full bg-orange-deep px-7 py-2.5 text-[15px] font-medium text-white transition-colors hover:bg-orange-deeper"
          >
            {t.common.donate}
          </Link>
        </div>

        {/* Phones and tablets: the same two buttons as on a laptop, a little smaller */}
        <div className="flex items-center gap-1.5 whitespace-nowrap sm:gap-2 xl:hidden">
          <LanguageSwitcher />
          <Link href={VOLUNTEER_URL} className="rounded-full border-2 border-orange px-2.5 py-1 text-sm font-medium text-ink sm:px-3">
            {t.common.volunteer}
          </Link>
          <Link href={DONATE_URL} className="rounded-full bg-orange-deep px-3 py-1.5 text-sm font-medium text-white sm:px-4">
            {t.common.donate}
          </Link>
        </div>
      </div>

      {/* Phones and tablets: the page links stay visible along the top, like on a laptop.
          The row slides sideways if it doesn't fit. */}
      <nav aria-label={t.nav.pages} className="border-t border-gray-100 xl:hidden">
        <ul className="container-x flex gap-5 overflow-x-auto whitespace-nowrap [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {links(t.nav).map((l) => (
            <li key={l.href} className="shrink-0">
              <RowLink {...l} />
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
