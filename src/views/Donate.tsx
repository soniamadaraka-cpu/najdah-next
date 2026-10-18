'use client'

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { motion } from 'motion/react'
import { CheckCircle2, CreditCard, Loader2, Lock, Smartphone, XCircle, type LucideIcon } from 'lucide-react'
import { Reveal } from '@/lib/motion'
import { api } from '@/lib/api'
import { images } from '@/data/images'
import HeroSlideshow from '@/components/HeroSlideshow'
import OtherWaysToGive from '@/components/OtherWaysToGive'
import { GIVING_TYPES, PAYBILL, accountFor } from '@/data/giving'

const TYPES = GIVING_TYPES.map((t) => t.name)
type Method = 'mpesa' | 'card'
// What the backend has switched on (GET /api/donations/options)
type Options = { mpesa: boolean; card: false | { currency: string } }

const PRESETS: Record<Method, number[]> = { mpesa: [500, 1000, 2500, 5000], card: [25, 50, 100, 250] }
const POLL_MS = 3000
const POLL_LIMIT = 40 // ~2 minutes for the donor to enter their PIN

const field =
  'w-full rounded-lg border border-gray-300 bg-gray-50 px-4 py-3 placeholder:text-gray-500 focus:border-magenta focus:bg-white focus:outline-none focus:ring-2 focus:ring-magenta/20'

type ResultProps = { icon: LucideIcon; tone: string; title: string; children?: ReactNode }

function Result({ icon: Icon, tone, title, children }: ResultProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      role="status"
      className="flex min-h-95 flex-col items-center justify-center px-4 text-center"
    >
      <Icon size={56} className={tone} aria-hidden="true" />
      <h2 className="mt-4 text-2xl font-semibold">{title}</h2>
      <div className="mt-3 max-w-sm text-gray-600">{children}</div>
    </motion.div>
  )
}

export default function Donate() {
  const params = useSearchParams()
  const router = useRouter()
  const [options, setOptions] = useState<Options | null>(null) // what the server has switched on
  // The home page donation card sends ?type=Zakat&amount=150 (US dollars)
  const [type, setType] = useState(() =>
    TYPES.includes(params.get('type') ?? '') ? (params.get('type') as string) : 'Sadaqah',
  )
  const [method, setMethod] = useState<Method>('mpesa')
  const [amount, setAmount] = useState(1000)
  const [custom, setCustom] = useState('')
  // Back from Pesapal's payment page (?status=return&id=...): confirm the result with the server
  const backId = params.get('status') === 'return' ? params.get('id') : null
  const [phase, setPhase] = useState(backId ? 'checking' : 'form') // form | sending | waiting | checking | paid | failed
  const [error, setError] = useState('')
  // The gift as the server recorded it (shown on the thank-you message after a card payment)
  const [gift, setGift] = useState<{ type: string; amount: number; currency: string } | null>(null)
  const pollRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  const currency = method === 'mpesa' ? 'KES' : (options?.card && options.card.currency) || 'USD'
  const finalAmount = custom ? Number(custom) : amount

  useEffect(() => {
    api<Options>('/donations/options')
      .then((o) => {
        setOptions(o)
        const usd = Number(params.get('amount'))
        if (usd > 0 && o.card) {
          setMethod('card')
          if (PRESETS.card.includes(usd)) setAmount(usd)
          else setCustom(String(usd))
        } else if (!o.mpesa && o.card) {
          setMethod('card')
          setAmount(PRESETS.card[1])
        }
      })
      .catch(() => setOptions({ mpesa: false, card: false }))
    return () => clearTimeout(pollRef.current)
  }, [])

  // ?status=cancelled when the donor cancels on Pesapal's page
  const returned = params.get('status')

  const pickMethod = (m: Method) => {
    setMethod(m)
    setAmount(PRESETS[m][1])
    setCustom('')
    setError('')
  }

  const poll = (id: string, tries = 0) => {
    pollRef.current = setTimeout(async () => {
      try {
        const { status, note, ...recorded } = await api<{
          status: string
          note: string | null
          type: string
          amount: number
          currency: string
        }>(`/donations/${id}/status`)
        if (status === 'paid') {
          setGift(recorded)
          return setPhase('paid')
        }
        if (status === 'failed') {
          setError(note || 'The payment was not completed.')
          return setPhase('failed')
        }
      } catch {
        // network blip: keep waiting
      }
      if (tries + 1 >= POLL_LIMIT) {
        setError("We didn't get a confirmation yet. If you completed the payment, it will still be recorded.")
        return setPhase('failed')
      }
      poll(id, tries + 1)
    }, POLL_MS)
  }

  useEffect(() => {
    if (backId) poll(backId)
  }, [backId]) // eslint-disable-line react-hooks/exhaustive-deps

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError('')
    const form = Object.fromEntries(new FormData(e.currentTarget))
    setPhase('sending')
    try {
      if (method === 'mpesa') {
        const { id } = await api<{ id: string }>('/donations/mpesa', {
          method: 'POST',
          body: { type, amount: finalAmount, phone: form.phone, name: form.name },
        })
        setPhase('waiting')
        poll(id)
      } else {
        const { url } = await api<{ url: string }>('/donations/card', {
          method: 'POST',
          body: { type, amount: finalAmount, email: form.email, name: form.name },
        })
        window.location.assign(url)
      }
    } catch (err) {
      setError((err as Error).message)
      setPhase('form')
    }
  }

  const reset = () => {
    clearTimeout(pollRef.current)
    setPhase('form')
    setError('')
    setGift(null)
    router.replace('/donate', { scroll: false })
  }

  const nothingOn = options && !options.mpesa && !options.card

  let body
  if (phase === 'checking') {
    body = (
      <Result icon={CreditCard} tone="text-magenta animate-pulse" title="Confirming your payment">
        <span className="flex items-center justify-center gap-2 text-sm text-gray-500">
          <Loader2 size={16} className="animate-spin" /> Checking with Pesapal…
        </span>
      </Result>
    )
  } else if (returned === 'cancelled') {
    body = (
      <Result icon={XCircle} tone="text-gray-400" title="Payment cancelled">
        No money was taken. You can try again whenever you're ready.
        <button onClick={reset} className="mt-6 block w-full font-medium text-magenta underline">
          Back to donation form
        </button>
      </Result>
    )
  } else if (phase === 'waiting') {
    body = (
      <Result icon={Smartphone} tone="text-magenta animate-pulse" title="Check your phone">
        We've sent an M-Pesa prompt for{' '}
        <strong>
          KES {finalAmount.toLocaleString()}
        </strong>
        . Enter your M-Pesa PIN to complete your {type} donation.
        <span className="mt-5 flex items-center justify-center gap-2 text-sm text-gray-500">
          <Loader2 size={16} className="animate-spin" /> Waiting for confirmation…
        </span>
        <button onClick={reset} className="mt-6 text-sm text-gray-500 underline">
          Cancel
        </button>
      </Result>
    )
  } else if (phase === 'paid') {
    body = (
      <Result icon={CheckCircle2} tone="text-teal" title="Thank you — payment received">
        Your {gift?.type ?? type} of {gift?.currency ?? currency}{' '}
        {(gift?.amount ?? finalAmount).toLocaleString()} has been received. May it be accepted from you.
        <button onClick={reset} className="mt-6 block w-full font-medium text-magenta underline">
          Make another donation
        </button>
      </Result>
    )
  } else if (phase === 'failed') {
    body = (
      <Result icon={XCircle} tone="text-red-500" title="Payment not completed">
        {error}
        <button onClick={reset} className="mt-6 block w-full font-medium text-magenta underline">
          Try again
        </button>
      </Result>
    )
  } else if (nothingOn) {
    body = (
      <Result icon={Lock} tone="text-magenta" title="Give by M-Pesa Paybill">
        <span className="block text-3xl font-bold text-ink">{PAYBILL}</span>
        <span className="mt-1 block">
          Account: <strong className="text-ink">{accountFor(type)}</strong> ({type})
        </span>
        <span className="mt-3 block text-sm">
          Online payments are coming soon. Bank details and all account numbers are below.
        </span>
        <a
          href="#other-ways-h"
          className="mt-6 inline-block rounded-full bg-orange-deep px-8 py-3 font-medium text-white hover:bg-orange-deeper"
        >
          See all ways to give
        </a>
      </Result>
    )
  } else {
    body = (
      <form onSubmit={submit} className="space-y-4 p-5 md:space-y-5 md:p-8">
        {/* Donation type */}
        <div className="grid grid-cols-2 gap-1 rounded-xl bg-gray-100 p-1 sm:grid-cols-3">
          {TYPES.map((t) => (
            <button
              type="button"
              key={t}
              onClick={() => setType(t)}
              aria-pressed={type === t}
              className="relative rounded-lg py-2.5 text-sm font-semibold"
            >
              {type === t && (
                <motion.span
                  layoutId="donate-type"
                  className="absolute inset-0 rounded-lg bg-magenta"
                  transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                />
              )}
              <span className={`relative ${type === t ? 'text-white' : 'text-ink'}`}>{t}</span>
            </button>
          ))}
        </div>

        {/* Payment method */}
        <div className="grid grid-cols-2 gap-3">
          {[
            { id: 'mpesa' as Method, label: 'M-Pesa', icon: Smartphone, on: options?.mpesa },
            { id: 'card' as Method, label: 'Card', icon: CreditCard, on: Boolean(options?.card) },
          ].map(({ id, label, icon: Icon, on }) => (
            <button
              type="button"
              key={id}
              disabled={!on}
              onClick={() => pickMethod(id)}
              aria-pressed={method === id}
              className={`flex items-center justify-center gap-2 rounded-lg border-2 py-3 font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${
                method === id ? 'border-magenta text-magenta' : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <Icon size={18} /> {label}
              {!on && <span className="text-xs font-normal">(soon)</span>}
            </button>
          ))}
        </div>

        {/* Amount */}
        <div className="grid grid-cols-4 gap-2">
          {PRESETS[method].map((a) => (
            <button
              type="button"
              key={a}
              onClick={() => {
                setAmount(a)
                setCustom('')
              }}
              aria-pressed={amount === a && !custom}
              className={`rounded-lg border py-3 text-sm font-bold transition-all ${
                amount === a && !custom
                  ? 'border-magenta bg-magenta/5 text-magenta ring-2 ring-magenta/30'
                  : 'border-gray-300 bg-gray-50 hover:border-magenta'
              }`}
            >
              {a.toLocaleString()}
            </button>
          ))}
        </div>
        <div className="relative">
          <span className="absolute top-1/2 left-4 -translate-y-1/2 text-sm font-semibold text-gray-500">
            {currency}
          </span>
          <input
            inputMode="numeric"
            value={custom}
            onChange={(e) => setCustom(e.target.value.replace(/\D/g, '').slice(0, 6))}
            placeholder="Another amount"
            aria-label={`Another amount in ${currency}`}
            className={`${field} pl-14`}
          />
        </div>

        {/* Donor details */}
        <input name="name" maxLength={120} autoComplete="name" placeholder="Your name (optional)" aria-label="Your name" className={field} />
        {method === 'mpesa' ? (
          <input
            name="phone"
            required
            inputMode="tel"
            autoComplete="tel"
            placeholder="M-Pesa phone number, e.g. 0712 345 678"
            aria-label="M-Pesa phone number"
            className={field}
          />
        ) : (
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="Email for your receipt"
            aria-label="Email"
            className={field}
          />
        )}

        {error && (
          <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={phase === 'sending' || !finalAmount}
          className="flex w-full items-center justify-center gap-2 rounded-full bg-orange-deep py-3.5 text-lg font-semibold text-white transition-colors hover:bg-orange-deeper disabled:opacity-60"
        >
          {phase === 'sending' ? (
            <Loader2 size={20} className="animate-spin" aria-label="Sending" />
          ) : (
            <>
              Donate {currency} {finalAmount ? finalAmount.toLocaleString() : ''}
            </>
          )}
        </button>
        <p className="flex items-center justify-center gap-1.5 text-xs text-gray-500">
          <Lock size={12} />
          {method === 'mpesa'
            ? 'You will confirm with your M-Pesa PIN on your phone'
            : 'You will pay on Pesapal’s secure payment page'}
        </p>
        <p className="text-center text-xs text-gray-600">
          By donating you agree to our{' '}
          <Link href="/terms" className="underline hover:text-magenta">Terms</Link> and{' '}
          <Link href="/refunds" className="underline hover:text-magenta">Donation &amp; refund policy</Link>. We use your
          details only to process your gift. See our{' '}
          <Link href="/privacy" className="underline hover:text-magenta">Privacy policy</Link>.
        </p>
      </form>
    )
  }

  return (
    <div>
      <section className="relative overflow-hidden">
        <HeroSlideshow photos={images.homeHero} showDots={false} />
        <div className="absolute inset-0 bg-linear-to-r from-black/80 via-black/60 to-black/40" />
        <div className="container-x relative grid items-center gap-6 py-8 md:gap-10 md:py-20 lg:grid-cols-[1fr_minmax(0,520px)]">
          <Reveal>
            <p className="text-amber uppercase md:text-xl">Donate</p>
            <h1 className="mt-3 text-3xl leading-tight font-bold text-white md:mt-6 md:text-4xl">
              Your gift reaches families
              <br />
              when it matters most
            </h1>
            <p className="mt-4 max-w-md leading-relaxed text-white/90 md:mt-6">
              Give your Sadaqah, Zakat or Qurbani through Najdah — for emergency relief, clean water,
              education and livelihoods across Kenya and the Horn of Africa.
            </p>
          </Reveal>

          <Reveal delay={0.15} className="overflow-hidden rounded-3xl bg-white shadow-2xl">
            <div className="flex items-center justify-between bg-magenta px-6 py-4">
              <span className="text-lg font-semibold text-white">Make a donation</span>
              <span className="flex items-center gap-1.5 font-semibold text-amber-soft">
                <Lock size={14} /> Secure
              </span>
            </div>

              <div key={returned === 'cancelled' ? returned : phase}>
                {options ? (
                  body
                ) : (
                  <div className="flex min-h-95 items-center justify-center">
                    <Loader2 className="animate-spin text-magenta" aria-label="Loading" />
                  </div>
                )}
              </div>

          </Reveal>
        </div>
      </section>

      <OtherWaysToGive type={type} />
    </div>
  )
}
