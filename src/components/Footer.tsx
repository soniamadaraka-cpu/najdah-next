import Link from 'next/link'
import Newsletter from './Newsletter'
import SocialLinks from './SocialLinks'
import CurrentYear from './CurrentYear'
import { DONATE_URL, VOLUNTEER_URL } from '@/data/site'
import { org } from '@/data/org'

const columns: { title: string; links: [string, string][]; all: string }[] = [
  {
    title: 'Quick Links',
    links: [
      ['Get in touch', '/contact'],
      ['News & blogs', '/news'],
      ['Give Support', DONATE_URL],
      ['About', '/about-us'],
      ['Impact areas', '/our-work'],
    ],
    all: '/about-us',
  },
  {
    title: 'Our work',
    links: [
      ['Education', '/our-work/education'],
      ['Human & child rights', '/our-work/human-child-rights'],
      ['Health', '/our-work/health-nutrition'],
      ['Food security', '/our-work/food-security-livelihoods'],
      ['Emergencies', '/our-work/emergency-response'],
    ],
    all: '/our-work',
  },
  {
    title: 'Get involved',
    links: [
      ['Donate', DONATE_URL],
      ['Volunteer', VOLUNTEER_URL],
      ['Partner with us', '/our-partners'],
      ['Qurbani & Sadaqah', DONATE_URL],
    ],
    all: '/our-partners',
  },
]

const legal: [string, string][] = [
  ['Terms of Use', '/terms'],
  ['Privacy policy', '/privacy'],
  ['Refund policy', '/refunds'],
  ['Cookie policy', '/cookies'],
  ['Contact', '/contact'],
  ['Media', '/contact?subject=Media'],
]

export default function Footer() {
  const link = 'text-white/85 transition-colors hover:text-amber-soft'
  return (
    <footer>
      <Newsletter />

      {/* Deep plum from the brand palette, so the footer stands apart from the page */}
      <div className="on-dark bg-magenta-dark text-white">
        <div className="container-x grid grid-cols-2 gap-x-6 gap-y-8 pt-10 pb-10 md:grid-cols-4 md:gap-10 md:pt-14 md:pb-14 md:pl-16">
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
                    View all
                  </Link>
                </li>
              </ul>
            </div>
          ))}
          <div>
            <h3 className="mb-4 text-xl font-bold">Contact</h3>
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
              <li>{org.city}</li>
            </ul>
            <SocialLinks className="mt-5" size={18} />
          </div>
        </div>

        <div className="border-t border-white/20">
          <div className="container-x flex flex-col gap-4 py-6 md:gap-5 md:py-7 lg:flex-row lg:items-center lg:justify-between">
            <p className="max-w-xs leading-relaxed text-white/85">
              © <CurrentYear /> {org.name} [{org.shortName}]. All rights reserved
              {org.registration && <span className="mt-1 block text-sm">{org.registration}</span>}
            </p>
            <ul aria-label="Legal" className="flex flex-wrap gap-x-8 gap-y-2">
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
