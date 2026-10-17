// Najdah's official details (from Najdah's website content document), used in the footer,
// Contact page and legal pages.
// Leave a value as null until Najdah confirms it: anything null is simply not shown.
export type Org = {
  name: string
  shortName: string
  email: string
  city: string
  website: string
  registration: string | null
  address: string | null
  phone: string | null
  officeHours: string | null
  donationsEmail: string | null
  social: { label: string; url: string }[]
}

export const org: Org = {
  name: 'Najdah Organization for Relief and Development',
  shortName: 'NORD',
  email: 'info@najdah.org',
  city: 'Nairobi, Kenya',
  website: 'https://www.najdah.org', // the live address, used for Google, the sitemap and link previews

  // TODO(owners): fill these in, then they appear on the site automatically
  registration: null, // e.g. 'Registered public benefit organisation, no. OP.218/051/...'
  address: '5th Floor, Consolidated Bank Building, opposite CJ’s, off Koinange Street',
  phone: null, // the content document still has a placeholder (070000000)
  officeHours: null, // e.g. 'Mon–Fri, 9am–5pm EAT'
  donationsEmail: null, // only if this mailbox really exists
  social: [
    { label: 'Facebook', url: 'https://www.facebook.com/share/1FSC1pN9Pa/' },
    { label: 'X', url: 'https://x.com/nord_ke' },
    { label: 'Instagram', url: 'https://www.instagram.com/najdahorganization' },
    { label: 'WhatsApp channel', url: 'https://whatsapp.com/channel/0029Vb8JR4z96H4POeIVzb02' },
  ],
}

// Date shown as "Last updated" on the legal pages
export const LEGAL_UPDATED = '30 September 2026'
