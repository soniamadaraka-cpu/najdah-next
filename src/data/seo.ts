// Page titles and descriptions for Google and for link previews (WhatsApp, Facebook, X, LinkedIn).
// Used by the app (App.jsx) and at build time (scripts/seo-build.js) to write each page's
// <head>, sitemap.xml and robots.txt. Keep titles under ~60 characters, descriptions under ~160.
import { org } from './org'
import { themes, type Theme } from './themes'
import { posts } from './news'

export const SITE_URL = org.website
export const OG_IMAGE = '/og-image.jpg' // 1200 × 630, made by `npm run og`

export type PageMeta = { title: string; description: string; fullTitle?: boolean; noindex?: boolean }

const page = (title: string, description: string, extra: Partial<PageMeta> = {}): PageMeta => ({ title, description, ...extra })

// Theme pages: the programme's tagline (from Najdah's content document) and its short line
const themeDescription = (t: Theme) => `${t.tagline}. ${t.text}.`.slice(0, 160)

export const pages: Record<string, PageMeta> = {
  '/': page(
    'Najdah Organization for Relief and Development (NORD)',
    'Najdah answers the call of vulnerable communities in Kenya and the Horn of Africa with emergency relief, education, health, water and livelihoods.',
    { fullTitle: true },
  ),
  '/about-us': page(
    'About us',
    'Founded by professionals from the region, Najdah takes a community-led, rights-based approach to relief and development. Our mission, vision and values.',
  ),
  '/our-work': page(
    'Our work',
    "Eight programmes: education, child rights, water, peacebuilding, health, food security, emergencies, and charity and community development.",
  ),
  ...Object.fromEntries(
    themes.map((t) => [`/our-work/${t.slug}`, page(t.title, themeDescription(t))]),
  ),
  '/our-partners': page(
    'Our partners',
    'Najdah works alongside national and county governments and international and national organisations. Find out how to partner with us.',
  ),
  '/contact': page(
    'Contact us',
    'Get in touch with Najdah about donations, partnerships, volunteering or media. Our head office is in Nairobi, Kenya.',
  ),
  '/donate': page(
    'Donate',
    'Give your Sadaqah, Zakat or Qurbani through Najdah for emergency relief, clean water, education and livelihoods in Kenya and the Horn of Africa.',
  ),
  '/privacy': page(
    'Privacy policy',
    "How Najdah collects, uses and protects your personal information, and your rights under Kenya's Data Protection Act, 2019.",
  ),
  '/terms': page('Terms of Use', 'The terms for using the Najdah website and donating through it.'),
  '/refunds': page('Donation & refund policy', 'How donations to Najdah work: payments, receipts, and when a refund is possible.'),
  '/news': page('News & blogs', 'Stories from Najdah’s programmes and the communities we serve, including Qurbani 2026 and orphan school support.'),
  ...Object.fromEntries(posts.map((p) => [`/news/${p.slug}`, page(p.title, p.excerpt.slice(0, 160))])),
  '/cookies': page('Cookie policy', 'The Najdah website sets no cookies for visitors. This page explains the one login cookie used by staff.'),
  // Not for search results
  '/unsubscribe': page('Unsubscribe', 'Stop receiving email updates from Najdah.', { noindex: true }),
  '/admin': page('Staff dashboard', 'Najdah staff dashboard.', { noindex: true }),
}

export const NOT_FOUND = page('Page not found', 'This page does not exist.', { noindex: true })

export const fullTitle = (p: PageMeta) => (p.fullTitle ? p.title : `${p.title} | Najdah`)

// Tells Google who Najdah is (shown in search as the organisation's details). Only confirmed facts.
export const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'NGO',
  name: org.name,
  alternateName: org.shortName,
  url: SITE_URL,
  logo: `${SITE_URL}/logo.png`,
  email: org.email,
  ...(org.phone ? { telephone: org.phone } : {}),
  address: {
    '@type': 'PostalAddress',
    ...(org.address ? { streetAddress: org.address } : {}),
    addressLocality: 'Nairobi',
    addressCountry: 'KE',
  },
  ...(org.social.length ? { sameAs: org.social.map((s) => s.url) } : {}),
  description: pages['/'].description,
  slogan: 'Relief today. Development for tomorrow',
  areaServed: [{ '@type': 'Country', name: 'Kenya' }, { '@type': 'Place', name: 'Horn of Africa' }],
  knowsAbout: themes.map((t) => t.title),
}

// Tells Google the site's name (shown above results) and which language versions exist
export const websiteJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Najdah',
  alternateName: org.name,
  url: SITE_URL,
  inLanguage: ['en', 'tr', 'ar'],
  publisher: { '@type': 'NGO', name: org.name, url: SITE_URL },
}

// "Home > Our work > Education" trail shown under the page in Google results
export const breadcrumbJsonLd = (trail: { name: string; path: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: trail.map((t, i) => ({ '@type': 'ListItem', position: i + 1, name: t.name, item: `${SITE_URL}${t.path}` })),
})

// A news story, so Google can show it as an article
export const articleJsonLd = (p: { slug: string; title: string; excerpt: string; image: string }) => ({
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: p.title.slice(0, 110),
  description: p.excerpt,
  image: [`${SITE_URL}${p.image}`],
  mainEntityOfPage: `${SITE_URL}/news/${p.slug}`,
  author: { '@type': 'Organization', name: org.name, url: SITE_URL },
  publisher: { '@type': 'NGO', name: org.name, logo: { '@type': 'ImageObject', url: `${SITE_URL}/logo.png` } },
})

// A <script> tag holding structured data for Google (only on the live site)
export const jsonLdHtml = (data: object) => ({ __html: JSON.stringify(data).replace(/</g, '\\u003c') })
