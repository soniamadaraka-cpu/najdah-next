'use client'

import { useState, type FormEvent } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { motion, AnimatePresence } from 'motion/react'
import { CheckCircle2 } from 'lucide-react'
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
const cards: { title: string; bar: string; lines: CardLine[] }[] = [
  {
    title: 'Email',
    bar: 'bg-orange',
    lines: textLines([org.email, org.donationsEmail]).map(({ text }) => ({ text, href: `mailto:${text}` })),
  },
  {
    title: 'Phone',
    bar: 'bg-magenta',
    lines: present([
      org.phone && { text: org.phone, href: `tel:${org.phone.replace(/[^\d+]/g, '')}` },
      org.officeHours && { text: org.officeHours },
    ]),
  },
  { title: 'Office', bar: 'bg-teal', lines: textLines([org.address, org.city]) },
  { title: 'Social', bar: 'bg-navy', lines: org.social.map((l) => ({ text: l.label, href: l.url })) },
].filter((c) => c.lines.length)

const subjects = ['Donations', 'Partnerships', 'Volunteering', 'Media']

// Form heading for visitors who arrive from the Volunteer or Become a partner buttons
const intros: Record<string, { title: string; text: string }> = {
  Volunteering: {
    title: 'Volunteer with Najdah',
    text: "Tell us a little about yourself, where you're based and how you'd like to help. Our team will get back to you.",
  },
  Partnerships: {
    title: 'Partner with Najdah',
    text: 'Tell us about your organisation and the partnership you have in mind. Our team will get back to you.',
  },
}

const field =
  'w-full rounded border border-gray-400 bg-gray-100 px-3 py-3 text-lg placeholder:text-gray-600 focus:border-magenta focus:bg-white focus:outline-none focus:ring-2 focus:ring-magenta/20'

export default function Contact() {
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
            className="text-xl text-amber uppercase"
          >
            Contact
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-3xl font-bold text-white md:mt-8 md:text-4xl"
          >
            We'd love to hear from you
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-4 max-w-sm leading-relaxed text-white md:mt-6 md:leading-loose"
          >
            Questions about donating, partnering or volunteering or a community that needs Najdah?
            Reach out.
          </motion.p>
        </div>
      </section>

      {/* Form + info */}
      <section className="container-x grid gap-8 py-10 md:gap-10 md:py-16 lg:grid-cols-[1fr_0.95fr] lg:gap-14">
        <Reveal className="scroll-mt-44 xl:scroll-mt-36 rounded border border-gray-300 p-5 shadow-md md:p-8">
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
                <h2 className="mt-4 text-2xl font-semibold">Message sent</h2>
                <p className="mt-2 text-gray-600">Thank you — our team will get back to you soon.</p>
                <button onClick={() => setSent(false)} className="mt-6 font-medium text-magenta underline">
                  Send another message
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
                  <h2 className="text-2xl font-semibold">{intros[presetSubject]?.title ?? 'Send us a message'}</h2>
                  {intros[presetSubject] && <p className="mt-2 text-gray-700">{intros[presetSubject].text}</p>}
                </div>
                <div className="grid gap-5 sm:grid-cols-[1.15fr_0.9fr] sm:gap-7">
                  <input name="name" required maxLength={120} autoComplete="name" placeholder="Full name" aria-label="Full name" className={field} />
                  <input name="email" required type="email" autoComplete="email" placeholder="Email address" aria-label="Email address" className={field} />
                </div>
                <select name="subject" required key={presetSubject} defaultValue={presetSubject} aria-label="Subject" className={`${field} text-gray-600 valid:text-ink`}>
                  <option value="" disabled>
                    Subject — Donations · Partnerships · Volunteering · Media
                  </option>
                  {subjects.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
                <textarea name="message" required maxLength={5000} rows={7} placeholder="Your message" aria-label="Your message" className={field} />
                {/* honeypot: hidden from people, bots fill it in */}
                <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
                {error && (
                  <p role="alert" className="rounded bg-red-50 px-4 py-3 text-sm text-red-700">
                    {error}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={sending}
                  className="rounded bg-orange-deep px-6 py-2.5 text-base font-medium text-white transition-colors hover:bg-orange-deeper disabled:opacity-60"
                >
                  {sending ? 'Sending…' : 'Send message'}
                </button>
                <p className="text-sm text-gray-600">
                  We use your name and email only to reply to your message. See our{' '}
                  <Link href="/privacy" className="text-magenta underline">
                    Privacy policy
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
                <div className="h-full overflow-hidden rounded border border-gray-300 shadow-md transition-transform hover:-translate-y-1">
                  <div className={`h-4 ${c.bar}`} />
                  <div className="px-4 pt-4 pb-6">
                    <h3 className="text-lg font-medium">{c.title}</h3>
                    <div className="mt-3 space-y-0.5 text-sm text-gray-800">
                      {c.lines.map((l) =>
                        l.href ? (
                          <a key={l.text} href={l.href} className="block underline-offset-2 hover:text-magenta hover:underline">
                            {l.text}
                          </a>
                        ) : (
                          <p key={l.text}>{l.text}</p>
                        ),
                      )}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.2} className="mt-6 h-56 overflow-hidden sm:mt-7 sm:h-72 sm:w-2/3">
            <OfficeMap
              places={[{ ...headquarters, role: 'Head office' }]}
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
              <p className="mt-1 text-sm text-ink uppercase md:text-base">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </section>
      )}
    </div>
  )
}
