'use client'

import { useState, type FormEvent } from 'react'
import Link from 'next/link'
import { Reveal } from '@/lib/motion'
import { api } from '@/lib/api'

export default function Newsletter() {
  const [state, setState] = useState('idle') // idle | sending | done
  const [error, setError] = useState('')

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setState('sending')
    setError('')
    try {
      await api('/newsletter', { method: 'POST', body: Object.fromEntries(new FormData(e.currentTarget)) })
      setState('done')
    } catch (err) {
      setError((err as Error).message)
      setState('idle')
    }
  }

  return (
    <section className="container-x py-10 md:py-20">
      <Reveal className="grid items-center gap-6 md:gap-8 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <h2 className="text-2xl font-extrabold text-amber-bold md:text-3xl">Stay close to the work</h2>
          <p className="mt-2 max-w-md text-lg text-ink">
            Field updates, appeal alerts and impact reports monthly, to your inbox.
          </p>
        </div>
        <div>
          {state === 'done' ? (
            <p role="status" className="rounded-full bg-teal/10 px-8 py-4 text-lg font-medium text-ink">
              Thank you for subscribing — look out for our next update.
            </p>
          ) : (
            <form className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-12" onSubmit={submit}>
              <input
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder="Your email address"
                aria-label="Your email address"
                className="w-full flex-1 rounded-full border-2 border-ink px-6 py-2.5 md:px-8 md:py-3 md:text-lg placeholder:text-gray-500 focus:border-magenta focus:outline-none"
              />
              {/* honeypot: hidden from people, bots fill it in */}
              <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
              <button
                type="submit"
                disabled={state === 'sending'}
                className="shrink-0 rounded-full bg-orange-deep px-12 py-3 md:py-3.5 md:text-lg font-medium text-white transition-colors hover:bg-orange-deeper disabled:opacity-60"
              >
                {state === 'sending' ? 'Subscribing…' : 'Subscribe'}
              </button>
            </form>
          )}
          {error && (
            <p role="alert" className="mt-3 pl-8 text-sm text-red-700">
              {error}
            </p>
          )}
          {state !== 'done' && (
            <p className="mt-3 text-sm text-gray-600 sm:pl-8">
              We'll only use your email to send these updates. Unsubscribe any time.{' '}
              <Link href="/privacy" className="text-magenta underline">
                Privacy policy
              </Link>
            </p>
          )}
        </div>
      </Reveal>
    </section>
  )
}
