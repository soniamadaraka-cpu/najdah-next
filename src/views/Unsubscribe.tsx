'use client'

import { useState, type FormEvent } from 'react'
import { api } from '@/lib/api'
import { useT } from '@/i18n/LangProvider'

export default function Unsubscribe() {
  const t = useT()
  const [state, setState] = useState('idle') // idle | sending | done
  const [error, setError] = useState('')

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setState('sending')
    setError('')
    try {
      await api('/newsletter/unsubscribe', { method: 'POST', body: Object.fromEntries(new FormData(e.currentTarget)) })
      setState('done')
    } catch (err) {
      setError((err as Error).message)
      setState('idle')
    }
  }

  return (
    <section className="container-x max-w-xl py-16 md:py-24">
      <h1 className="text-3xl font-bold">{t.unsubscribe.title}</h1>
      {state === 'done' ? (
        <p role="status" className="mt-6 rounded-2xl bg-teal/10 px-5 py-4 text-lg text-ink">
          {t.unsubscribe.done}
        </p>
      ) : (
        <form onSubmit={submit} className="mt-6 space-y-4">
          <label htmlFor="unsub-email" className="block font-medium">
            {t.unsubscribe.email}
          </label>
          <input
            id="unsub-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className="w-full rounded-xl border border-gray-300 px-4 py-3 text-lg focus:border-magenta focus:outline-none"
          />
          {error && (
            <p role="alert" className="text-sm text-red-700">
              {error}
            </p>
          )}
          <button
            type="submit"
            disabled={state === 'sending'}
            className="rounded-full bg-orange-deep px-8 py-3 font-medium text-white transition-colors hover:bg-orange-deeper disabled:opacity-60"
          >
            {state === 'sending' ? t.unsubscribe.sending : t.unsubscribe.button}
          </button>
        </form>
      )}
    </section>
  )
}
