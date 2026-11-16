'use client'

import { useState, type FormEvent } from 'react'
import Link from '@/components/Link'
import { useT } from '@/i18n/LangProvider'
import { useSearchParams } from 'next/navigation'
import { motion, AnimatePresence } from 'motion/react'
import { CheckCircle2, Mail, MapPin, Phone, Share2, type LucideIcon } from 'lucide-react'
import { Reveal, CountUp } from '@/lib/motion'
import { images } from '@/data/images'
import HeroSlideshow from '@/components/HeroSlideshow'
import { headquarters } from '@/data/offices'
import OfficeMap from '@/components/OfficeMapLazy'
import { api } from '@/lib/api'
import { org } from '@/data/org'
import { claims, visible } from '@/data/claims'

type CardLine = { text: string; href?: string }
// keeps only the lines that exist (null or empty values are dropped)
const present = (lines: (CardLine | null | false | '')[]): CardLine[] => lines.filter((l): l is CardLine => Boolean(l))
const textLines = (values: (string | null)[]): CardLine[] => values.filter((v): v is string => Boolean(v)).map((text) => ({ text }))

// Only details Najdah has confirmed (data/org.js) are shown; empty cards are left out.
const cards: { title: string; icon: LucideIcon; tone: string; lines: CardLine[] }[] = [
  {
    title: 'Email',
    icon: Mail,
    tone: 'text-orange',
    lines: textLines([org.email, org.donationsEmail]).map(({ text }) => ({ text, href: `mailto:${text}` })),
  },
  {
    title: 'Phone',
    icon: Phone,
    tone: 'text-magenta',
    lines: present([
      org.phone && { text: org.phone, href: `tel:${org.phone.replace(/[^\d+]/g, '')}` },
      org.officeHours && { text: org.officeHours },
    ]),
  },
  { title: 'Office', icon: MapPin, tone: 'text-teal', lines: textLines([org.address, org.city]) }, // city translated below
  { title: 'Social', icon: Share2, tone: 'text-navy', lines: org.social.map((l) => ({ text: l.label, href: l.url })) },
].filter((c) => c.lines.length)

// The English names are what the backend records; the form shows them in the visitor's language
const subjects = ['Donations', 'Partnerships', 'Volunteering', 'Media']

const field =
  'w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 text-lg placeholder:text-gray-500 focus:border-magenta focus:bg-white focus:outline-none focus:ring-2 focus:ring-magenta/20'

export default function Contact() {
  const t = useT()
  // Form heading for visitors who arrive from the Volunteer or Become a partner buttons
  const intros = t.contact.intros
  const [sent, setSent] = useState(false)
  const params = useSearchParams()
  const subjectParam = params.get('subject') ?? ''
  const presetSubject = subjects.includes(subjectParam) ? subjectParam : ''
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSending(true)
    setError('')
    try {
      await api('/contact', { method: 'POST', body: Object.fromEntries(new FormData(e.currentTarget)) })
      setSent(true)
    } catch (err) {
      setError((err as Error).message)
    } finally {
      setSending(false)
    }
  }

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <HeroSlideshow photos={images.contactHero} />
        <div className="absolute inset-0 bg-linear-to-r from-black/70 via-black/50 to-black/30" />
        <div className="container-x relative py-10 md:py-24">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-xl font-medium text-amber"
          >
            {t.contact.kicker}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-3xl font-bold text-white md:mt-8 md:text-4xl"
          >
            {t.contact.title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-4 max-w-sm leading-relaxed text-white md:mt-6"
          >
            {t.contact.intro}
          </motion.p>
        </div>
      </section>

      {/* Form + info */}
      <section className="container-x grid gap-8 py-10 md:gap-10 md:py-16 lg:grid-cols-[1fr_0.95fr] lg:gap-14">
        <Reveal className="scroll-mt-44 xl:scroll-mt-36 rounded-3xl border border-gray-200 p-5 md:p-8">
          <span id="message" className="block scroll-mt-44 xl:scroll-mt-36" />
          <AnimatePresence mode="wait">
            {sent ? (
              <motion.div
                key="sent"
                role="status"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex min-h-[420px] flex-col items-center justify-center text-center"
              >
                <CheckCircle2 size={56} className="text-teal" />
                <h2 className="mt-4 text-2xl font-semibold">{t.contact.sentTitle}</h2>
                <p className="mt-2 text-gray-600">{t.contact.sentText}</p>
                <button onClick={() => setSent(false)} className="mt-6 font-medium text-magenta underline">
                  {t.contact.sendAnother}
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                exit={{ opacity: 0 }}
                onSubmit={submit}
                className="space-y-5"
              >
                <div className="mb-7">
                  <h2 className="text-2xl font-semibold">{intros[presetSubject]?.title ?? t.contact.formTitle}</h2>
                  {intros[presetSubject] && <p className="mt-2 text-gray-700">{intros[presetSubject].text}</p>}
                </div>
                <div className="grid gap-5 sm:grid-cols-[1.15fr_0.9fr] sm:gap-7">
                  <input name="name" required maxLength={120} autoComplete="name" placeholder={t.contact.name} aria-label={t.contact.name} className={field} />
                  <input name="email" required type="email" autoComplete="email" placeholder={t.contact.email} aria-label={t.contact.email} className={field} />
                </div>
                <select name="subject" required key={presetSubject} defaultValue={presetSubject} aria-label={t.contact.subject} className={`${field} text-gray-600 valid:text-ink`}>
                  <option value="" disabled>
                    {t.contact.subjectPrompt}
                  </option>
                  {subjects.map((s) => (
                    <option key={s} value={s}>
                      {t.contact.subjects[s]}
                    </option>
                  ))}
                </select>
                <textarea name="message" required maxLength={5000} rows={7} placeholder={t.contact.message} aria-label={t.contact.message} className={field} />
                {/* honeypot: hidden from people, bots fill it in */}
                <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
                {error && (
                  <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
                    {error}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={sending}
                  className="rounded-full bg-orange-deep px-7 py-2.5 text-base font-medium text-white transition-colors hover:bg-orange-deeper disabled:opacity-60"
                >
                  {sending ? t.contact.sending : t.contact.send}
                </button>
                <p className="text-sm text-gray-600">
                  {t.contact.privacy}{' '}
                  <Link href="/privacy" className="text-magenta underline">
                    {t.common.privacyPolicy}
                  </Link>
                  .
                </p>
              </motion.form>
            )}
          </AnimatePresence>
        </Reveal>

        <div>
          <div className="grid gap-6 sm:grid-cols-2 sm:gap-7">
            {cards.map((c, i) => (
              <Reveal key={c.title} delay={i * 0.08}>
                <div className="h-full rounded-2xl border border-gray-200 bg-white">
                  <div className="px-4 pt-4 pb-6">
                    <h3 className="flex items-center gap-2 text-lg font-medium">
                      <c.icon size={18} aria-hidden="true" className={c.tone} />
                      {t.contact.cards[c.title]}
                    </h3>
                    <div className="mt-3 space-y-0.5 text-sm text-gray-800">
                      {c.lines.map((l) =>
                        l.href ? (
                          <a key={l.text} href={l.href} className="block underline-offset-2 hover:text-magenta hover:underline">
                            {l.text}
                          </a>
                        ) : (
                          <p key={l.text}>{l.text === org.city ? t.footer.city : l.text}</p>
                        ),
                      )}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.2} className="mt-6 h-48 overflow-hidden rounded-3xl sm:mt-7 sm:h-72 sm:w-2/3">
            <OfficeMap
              places={[{ ...headquarters, label: t.places[headquarters.name], role: t.placeRoles.headOffice }]}
              center={headquarters.coords}
              zoom={12}
              className="h-full w-full"
            />
          </Reveal>
        </div>
      </section>

      {/* Stats band: shown once Najdah confirms the figures (data/claims.js) */}
      {visible(claims.contactStats) && (
      <section className="bg-blush py-8 md:py-12">
        <div className="container-x grid grid-cols-2 gap-6 md:flex md:justify-center md:gap-10">
          {claims.contactStats.items.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.1} className="text-center">
              <CountUp value={s.value} className="text-3xl font-bold text-amber-deep md:text-4xl" />
              <p className="mt-1 text-sm text-ink md:text-base">{t.contact.stats[i]}</p>
            </Reveal>
          ))}
        </div>
      </section>
      )}
    </div>
  )
}
