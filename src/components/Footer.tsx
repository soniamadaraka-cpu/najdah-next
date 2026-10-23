'use client'

import Link from './Link'
import Newsletter from './Newsletter'
import SocialLinks from './SocialLinks'
import CurrentYear from './CurrentYear'
import { DONATE_URL, VOLUNTEER_URL } from '@/data/site'
import { org } from '@/data/org'
import { useT } from '@/i18n/LangProvider'
import type { Dict } from '@/i18n/en'

const columnsFor = (t: Dict): { title: string; links: [string, string][]; all: string }[] => [
  {
    title: t.footer.quickLinks,
    links: [
      [t.footer.getInTouch, '/contact'],
      [t.nav.news, '/news'],
      [t.footer.giveSupport, DONATE_URL],
      [t.footer.aboutShort, '/about-us'],
      [t.footer.impactAreas, '/our-work'],
    ],
    all: '/about-us',
  },
  {
    title: t.nav.work,
    links: [
      [t.footer.education, '/our-work/education'],
      [t.footer.childRights, '/our-work/human-child-rights'],
      [t.footer.health, '/our-work/health-nutrition'],
      [t.footer.foodSecurity, '/our-work/food-security-livelihoods'],
      [t.footer.emergencies, '/our-work/emergency-response'],
    ],
    all: '/our-work',
  },
  {
    title: t.footer.getInvolved,
    links: [
      [t.common.donate, DONATE_URL],
      [t.common.volunteer, VOLUNTEER_URL],
      [t.footer.partnerWithUs, '/our-partners'],
      [t.footer.qurbaniSadaqah, DONATE_URL],
    ],
    all: '/our-partners',
  },
]

const legalFor = (t: Dict): [string, string][] => [
  [t.footer.terms, '/terms'],
  [t.footer.privacy, '/privacy'],
  [t.footer.refunds, '/refunds'],
  [t.footer.cookies, '/cookies'],
  [t.footer.contact, '/contact'],
  [t.footer.media, '/contact?subject=Media'],
]

export default function Footer() {
  const t = useT()
  const columns = columnsFor(t)
  const legal = legalFor(t)
  const link = 'text-white/85 transition-colors hover:text-amber-soft'
  return (
    <footer>
      <Newsletter />

      {/* Deep plum from the brand palette, so the footer stands apart from the page */}
      <div className="on-dark bg-magenta-dark text-white">
        <div className="container-x grid grid-cols-2 gap-x-6 gap-y-8 pt-10 pb-10 md:grid-cols-4 md:gap-10 md:pt-14 md:pb-14 md:ps-16">
          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="mb-4 text-xl font-bold">{col.title}</h3>
              <ul className="space-y-2.5">
                {col.links.map(([label, to]) => (
                  <li key={label}>
                    <Link href={to} className={link}>
                      {label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href={col.all} className="font-semibold text-amber-soft transition-colors hover:text-white">
                    {t.common.viewAll}
                  </Link>
                </li>
              </ul>
            </div>
          ))}
          <div>
            <h3 className="mb-4 text-xl font-bold">{t.footer.contact}</h3>
            <ul className="space-y-2.5 text-white/85">
              <li>
                <a href={`mailto:${org.email}`} className={link}>
                  {org.email}
                </a>
              </li>
              {org.phone && (
                <li>
                  <a href={`tel:${org.phone.replace(/[^0-9+]/g, '')}`} className={link}>
                    {org.phone}
                  </a>
                </li>
              )}
              {org.address && <li>{org.address}</li>}
              <li>{t.footer.city}</li>
            </ul>
            <SocialLinks className="mt-5" size={18} />
          </div>
        </div>

        <div className="border-t border-white/20">
          <div className="container-x flex flex-col gap-4 py-6 md:gap-5 md:py-7 lg:flex-row lg:items-center lg:justify-between">
            <p className="max-w-xs leading-relaxed text-white/85">
              © <CurrentYear /> {org.name} [{org.shortName}]. {t.footer.rights}
              {org.registration && <span className="mt-1 block text-sm">{org.registration}</span>}
            </p>
            <ul aria-label={t.footer.legal} className="flex flex-wrap gap-x-8 gap-y-2">
              {legal.map(([label, to]) => (
                <li key={label}>
                  <Link href={to} className={link}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  )
}
