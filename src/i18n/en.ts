// Every word on the website, in English. tr.ts and ar.ts have the same shape (TypeScript checks it),
// so a missing translation is a build error rather than a blank space.
// The long texts (programmes, About us, news, page titles) come from the files in src/data,
// which hold Najdah's original English wording.
import { about } from '@/data/about'
import { themes } from '@/data/themes'
import { posts } from '@/data/news'
import { pages } from '@/data/seo'

type ThemeText = Pick<
  (typeof themes)[number],
  'title' | 'text' | 'tagline' | 'intro' | 'lead' | 'approaches' | 'closingTitle' | 'closing'
>
type PostText = { category: string; label: string; title: string; excerpt: string; homeText: string; body: string[]; ctaTitle?: string }
type PageText = { title: string; description: string }

const pick = <T extends object, K extends keyof T>(o: T, keys: K[]) =>
  Object.fromEntries(keys.map((k) => [k, o[k]])) as Pick<T, K>

export const en = {
  langName: 'English',

  nav: {
    home: 'Home',
    about: 'About us',
    work: 'Our work',
    partners: 'Our partners',
    news: 'News & blogs',
    contact: 'Contact',
    homeLabel: 'Najdah home',
    main: 'Main',
    pages: 'Pages',
    language: 'Language',
    skip: 'Skip to main content',
  },

  common: {
    donate: 'Donate',
    donateNow: 'Donate now',
    volunteer: 'Volunteer',
    readMore: 'Read more',
    viewAll: 'View all',
    secure: 'Secure',
    makeDonation: 'Make a donation',
    privacyPolicy: 'Privacy policy',
    opensNewTab: 'opens in a new tab',
  },

  // Labels for the donation purposes. The English names are what the backend records.
  givingTypes: {
    Sadaqah: 'Sadaqah',
    Zakat: 'Zakat',
    Qurbani: 'Qurbani',
    'Humanitarian Relief': 'Humanitarian Relief',
    'Orphan Support': 'Orphan Support',
    General: 'General',
  } as Record<string, string>,

  footer: {
    quickLinks: 'Quick Links',
    getInTouch: 'Get in touch',
    giveSupport: 'Give Support',
    aboutShort: 'About',
    impactAreas: 'Impact areas',
    education: 'Education',
    childRights: 'Human & child rights',
    health: 'Health',
    foodSecurity: 'Food security',
    emergencies: 'Emergencies',
    getInvolved: 'Get involved',
    partnerWithUs: 'Partner with us',
    qurbaniSadaqah: 'Qurbani & Sadaqah',
    contact: 'Contact',
    city: 'Nairobi, Kenya',
    rights: 'All rights reserved',
    legal: 'Legal',
    terms: 'Terms of Use',
    privacy: 'Privacy policy',
    refunds: 'Refund policy',
    cookies: 'Cookie policy',
    media: 'Media',
  },

  newsletter: {
    title: 'Stay close to the work',
    text: 'Field updates, appeal alerts and impact reports monthly, to your inbox.',
    thanks: 'Thank you for subscribing — look out for our next update.',
    email: 'Your email address',
    subscribe: 'Subscribe',
    subscribing: 'Subscribing…',
    note: "We'll only use your email to send these updates. Unsubscribe any time.",
  },

  fund: { title: 'Fund the work', text: 'Every programme is powered by people like you.' },

  partnerStrip: {
    kicker: 'Our partners',
    title: 'Working together',
    seeAll: 'See all partners',
    start: 'Start moving the partner logos',
    stop: 'Stop moving the partner logos',
  },

  slideshow: { play: 'Play slideshow', pause: 'Pause slideshow', show: (n: number) => `Show photo ${n}` },

  social: { list: 'Najdah on social media', on: (name: string) => `Najdah on ${name} (opens in a new tab)` },

  home: {
    badge: 'Emergency · Horn of Africa humanitarian relief',
    title1: 'Relief today.',
    title2: 'Development for tomorrow',
    intro:
      'Najdah answers the call of vulnerable communities —with emergency response when crisis strikes, and education, health, water and livelihoods that last long after',
    explore: 'Explore our work',
    otherAmount: '$ Another amount',
    otherAmountLabel: 'Another amount in US dollars',
    stats: ['People reached', 'Programme areas', 'Water points built', 'Orphans supported'],
    workKicker: 'Our work',
    workTitle: 'Four ways we answer the call',
    workAreas: [
      { title: 'Clean water & Health', items: ['Pure water access', 'Regional clinics', 'Hygiene training'] },
      { title: 'Education', items: ['School constructions', 'Learning hubs', 'Global scholarships'] },
      { title: 'Sustainable Agriculture', items: ['Resilient farming', 'Boreholes', 'Canal repairs'] },
      { title: 'Livelihood', items: ['Food relief', 'Cash aid', 'Economic empowerment'] },
    ],
    urgentAppeal: 'Urgent appeal',
    appealTitle: 'El Niño Rains — Kenya',
    appealText: 'Heavy rains are coming. Your gift provides food stocks and emergency kits — before the floods.',
    amountRaised: 'Amount raised',
    raisedOf: (raised: string, goal: string): [string, string] => [raised, ` raised of ${goal}`],
    giveToAppeal: 'Give to this appeal',
    fieldStory: 'Field story',
  },

  about: {
    ...about,
    facts: [
      'founded by professionals from the region',
      'core programs from relief to development',
      'counties reached across Kenya',
      'field offices in the ASAL regions',
    ],
    heroTitle: 'Najdah Organization for Relief and Development (NORD)',
    heroText:
      'We work hand in hand with people facing recurring drought, flooding, clan conflict, and historical marginalization — building not just emergency response, but dignity, resilience, and a real pathway forward.',
    mission: 'Our mission',
    vision: 'Our vision',
    missionText: about.mission,
    visionText: about.vision,
    valuesTitle1: 'Our',
    valuesTitle2: 'values',
    valuesKicker: 'What guides us',
    valuesText:
      'To serve vulnerable communities without discrimination by improving access to healthcare, education, sustainable livelihoods, shelter, clean water, and community facilities.',
    howTitle: 'How we work',
    howText:
      'Community-led design · Partnership with local authorities and faith leaders · Accountability to the people we serve · Anticipatory action before crises · Transparent reporting to every donor.',
    report: 'Read our annual report',
    reportSoon: 'The annual report will be available here soon.',
  },

  work: {
    title1: 'Eight themes.',
    title2: 'One mission.',
    intro:
      "NORD's programming addresses the full arc of need — from urgent humanitarian response to long-term, community-owned development.",
    introWide: 'Each programme below opens as its own page.',
    carousel: 'Our eight themes',
    prev: 'Previous theme',
    next: 'Next theme',
    start: 'Start moving the themes',
    stop: 'Stop moving the themes',
    regionsTitle: 'From Nairobi into the ASAL regions',
    regionsText:
      "Headquartered in Nairobi, NORD's operational reach extends across more than 20 counties in Kenya, with a strategic and sustained focus on the country's hardest-to-reach and most climate-vulnerable ASAL regions. We maintain dedicated operational field offices in Wajir, Garissa, Tana River, Mandera, Isiolo, Lamu and Marsabit counties.",
    headquarters: 'Headquarters',
    viewOperations: 'View ground operations',
    showAll: 'Show all offices',
    fieldOffice: 'Field office',
    breadcrumb: 'Breadcrumb',
    aboutProgramme: 'About this programme',
    approaches: 'Our approaches',
    otherThemes: 'Explore other themes',
  },

  // The eight programmes, by slug
  themes: Object.fromEntries(
    themes.map((t) => [t.slug, pick(t, ['title', 'text', 'tagline', 'intro', 'lead', 'approaches', 'closingTitle', 'closing'])]),
  ) as Record<string, ThemeText>,

  // Place names on the maps and the field-office timeline
  places: {
    Nairobi: 'Nairobi',
    Wajir: 'Wajir',
    Garissa: 'Garissa',
    'Tana River': 'Tana River',
    Mandera: 'Mandera',
    Isiolo: 'Isiolo',
    Lamu: 'Lamu',
    Marsabit: 'Marsabit',
    Mogadishu: 'Mogadishu',
  } as Record<string, string>,
  placeRoles: { hq: 'Headquarters, Koinange Street', somalia: 'Somalia', headOffice: 'Head office' },

  partners: {
    heroTitle1: 'Credibility built',
    heroTitle2: 'on partnership',
    heroText: about.story[2].replace('Our credibility is built on partnership. ', ''),
    title: 'Our partners',
    international: 'International partner',
    ctaTitle: 'Partner with us on Charity & Community Development',
    ctaText: 'We welcome institutional partners, county governments and community organisations.',
    become: 'Become a partner',
  },

  news: {
    kicker: 'News & blogs',
    title: 'Stories from the field',
    intro: 'News from Najdah’s programmes and the communities we serve.',
    readStory: 'Read the story',
    more: 'More stories',
  },

  posts: Object.fromEntries(
    posts.map((p) => [
      p.slug,
      { ...pick(p, ['category', 'label', 'title', 'excerpt', 'homeText', 'body']), ctaTitle: p.cta?.title },
    ]),
  ) as Record<string, PostText>,

  contact: {
    kicker: 'Contact',
    title: "We'd love to hear from you",
    intro: 'Questions about donating, partnering or volunteering or a community that needs Najdah? Reach out.',
    sentTitle: 'Message sent',
    sentText: 'Thank you — our team will get back to you soon.',
    sendAnother: 'Send another message',
    formTitle: 'Send us a message',
    intros: {
      Volunteering: {
        title: 'Volunteer with Najdah',
        text: "Tell us a little about yourself, where you're based and how you'd like to help. Our team will get back to you.",
      },
      Partnerships: {
        title: 'Partner with Najdah',
        text: 'Tell us about your organisation and the partnership you have in mind. Our team will get back to you.',
      },
    } as Record<string, { title: string; text: string }>,
    name: 'Full name',
    email: 'Email address',
    subject: 'Subject',
    subjectPrompt: 'Subject — Donations · Partnerships · Volunteering · Media',
    // The English names are what the backend records
    subjects: { Donations: 'Donations', Partnerships: 'Partnerships', Volunteering: 'Volunteering', Media: 'Media' } as Record<
      string,
      string
    >,
    message: 'Your message',
    send: 'Send message',
    sending: 'Sending…',
    privacy: 'We use your name and email only to reply to your message. See our',
    cards: { Email: 'Email', Phone: 'Phone', Office: 'Office', Social: 'Social' } as Record<string, string>,
    stats: ['Water points built', 'Orphans supported', 'School meals / term', 'Counties served'],
  },

  donate: {
    kicker: 'Donate',
    title1: 'Your gift reaches families',
    title2: 'when it matters most',
    intro:
      'Give your Sadaqah, Zakat or Qurbani through Najdah — for emergency relief, clean water, education and livelihoods across Kenya and the Horn of Africa.',
    loading: 'Loading',
    confirming: 'Confirming your payment',
    checking: 'Checking with Pesapal…',
    cancelledTitle: 'Payment cancelled',
    cancelledText: "No money was taken. You can try again whenever you're ready.",
    backToForm: 'Back to donation form',
    phoneTitle: 'Check your phone',
    phoneText: (amount: string, type: string): [string, string, string] =>
      [`We've sent an M-Pesa prompt for `, `KES ${amount}`, `. Enter your M-Pesa PIN to complete your ${type} donation.`],
    waiting: 'Waiting for confirmation…',
    cancel: 'Cancel',
    paidTitle: 'Thank you — payment received',
    paidText: (type: string, amount: string) => `Your ${type} of ${amount} has been received. May it be accepted from you.`,
    another: 'Make another donation',
    failedTitle: 'Payment not completed',
    notCompleted: 'The payment was not completed.',
    noConfirmation: "We didn't get a confirmation yet. If you completed the payment, it will still be recorded.",
    tryAgain: 'Try again',
    paybillTitle: 'Give by M-Pesa Paybill',
    account: 'Account',
    comingSoon: 'Online payments are coming soon. Bank details and all account numbers are below.',
    seeAll: 'See all ways to give',
    mpesa: 'M-Pesa',
    card: 'Card',
    soon: '(soon)',
    otherAmount: 'Another amount',
    otherAmountIn: (currency: string) => `Another amount in ${currency}`,
    name: 'Your name (optional)',
    nameLabel: 'Your name',
    phone: 'M-Pesa phone number, e.g. 0712 345 678',
    phoneLabel: 'M-Pesa phone number',
    email: 'Email for your receipt',
    emailLabel: 'Email',
    sendingLabel: 'Sending',
    mpesaNote: 'You will confirm with your M-Pesa PIN on your phone',
    cardNote: 'You will pay on Pesapal’s secure payment page',
    agree1: 'By donating you agree to our',
    terms: 'Terms',
    and: 'and',
    refunds: 'Donation & refund policy',
    agree2: '. We use your details only to process your gift. See our',
  },

  giving: {
    kicker: 'Other ways to give',
    title: 'Give by M-Pesa Paybill or bank transfer',
    paybill: 'M-Pesa Paybill',
    step1: ['Go to M-Pesa → ', 'Lipa na M-Pesa', ' → ', 'Pay Bill'] as [string, string, string, string],
    business: 'Business number:',
    paybillNumber: 'Paybill number',
    accountStep: 'Account number: the purpose of your gift, for example',
    lastStep: 'Enter the amount and your M-Pesa PIN',
    accounts: 'Account numbers:',
    paybillName: 'Paybill name:',
    bank: 'Bank transfer',
    accountName: 'Account name',
    accountNumber: 'Account number',
    bankName: 'Bank',
    branch: 'Branch',
    swift: 'SWIFT code (from abroad)',
    reference: 'Please write the purpose of your gift (for example ZAKAT) as the payment reference.',
    copy: 'Copy',
    copied: 'Copied',
    copyLabel: (label: string) => `Copy ${label}`,
  },

  notFound: {
    kicker: 'Page not found',
    title: "We couldn't find that page",
    text: 'It may have moved, or the link may be mistyped.',
    home: 'Go to the home page',
  },

  unsubscribe: {
    title: 'Unsubscribe from updates',
    done: 'Done. That email address will not receive any more updates from us.',
    email: 'Email address',
    button: 'Unsubscribe',
    sending: 'Unsubscribing…',
  },

  // Shown above the legal pages on the Turkish and Arabic sites (they stay in English)
  legalNote: '',

  // Page titles and descriptions for Google and link previews, by path
  seo: Object.fromEntries(Object.entries(pages).map(([path, p]) => [path, { title: p.title, description: p.description }])) as Record<
    string,
    PageText
  >,
  notFoundSeo: { title: 'Page not found', description: 'This page does not exist.' },
}

export type Dict = typeof en
