'use client'

import { useState } from 'react'
import { Check, Copy, Landmark, Smartphone } from 'lucide-react'
import { Reveal } from '@/lib/motion'
import { BANK, GIVING_TYPES, PAYBILL, PAYBILL_NAME } from '@/data/giving'

function CopyButton({ value, label }: { value: string; label: string }) {
  const [done, setDone] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value)
      setDone(true)
      setTimeout(() => setDone(false), 1800)
    } catch {
      // clipboard blocked: the number stays visible to copy by hand
    }
  }
  return (
    <button
      onClick={copy}
      aria-label={`Copy ${label}`}
      className="ml-2 inline-flex items-center gap-1 rounded-full border border-gray-300 px-2.5 py-0.5 text-xs font-medium text-gray-700 hover:border-magenta hover:text-magenta"
    >
      {done ? <Check size={13} aria-hidden="true" /> : <Copy size={13} aria-hidden="true" />}
      {done ? 'Copied' : 'Copy'}
    </button>
  )
}

const Row = ({ label, value, copy = false }: { label: string; value: string; copy?: boolean }) => (
  <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b border-gray-200 py-2.5 last:border-0">
    <dt className="text-sm text-gray-600">{label}</dt>
    <dd className="flex items-center font-semibold">
      {value}
      {copy && <CopyButton value={value} label={label} />}
    </dd>
  </div>
)

// Paybill and bank transfer: work any time, with or without online payments switched on.
export default function OtherWaysToGive({ type }: { type: string }) {
  const chosen = GIVING_TYPES.find((t) => t.name === type) ?? GIVING_TYPES[0]
  return (
    <section className="container-x py-10 md:py-20" aria-labelledby="other-ways-h">
      <Reveal>
        <p className="text-lg font-medium text-magenta">Other ways to give</p>
        <h2 id="other-ways-h" className="mt-1 text-2xl font-medium md:text-3xl">
          Give by M-Pesa Paybill or bank transfer
        </h2>
      </Reveal>

      <div className="mt-6 grid gap-4 md:mt-8 md:gap-6 lg:grid-cols-2">
        <Reveal className="rounded-lg border border-gray-200 p-5 shadow-md md:p-8">
          <h3 className="flex items-center gap-2 text-xl font-semibold">
            <Smartphone size={22} className="text-[#3aa335]" aria-hidden="true" /> M-Pesa Paybill
          </h3>
          <ol className="mt-4 list-decimal space-y-1.5 pl-5 text-gray-800">
            <li>Go to M-Pesa → <strong>Lipa na M-Pesa</strong> → <strong>Pay Bill</strong></li>
            <li>
              Business number: <strong>{PAYBILL}</strong> <CopyButton value={PAYBILL} label="Paybill number" />
            </li>
            <li>
              Account number: the purpose of your gift, for example <strong>{chosen.account}</strong>
            </li>
            <li>Enter the amount and your M-Pesa PIN</li>
          </ol>
          <p className="mt-4 text-sm font-medium text-gray-700 md:mt-5">Account numbers:</p>
          <ul className="mt-2 flex flex-wrap gap-1.5 md:gap-2">
            {GIVING_TYPES.map((t) => (
              <li key={t.name} className="rounded-full bg-cream px-2.5 py-0.5 text-sm md:px-3 md:py-1">
                {t.name}: <strong>{t.account}</strong>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-gray-600">Paybill name: {PAYBILL_NAME}</p>
        </Reveal>

        <Reveal delay={0.1} className="rounded-lg border border-gray-200 p-5 shadow-md md:p-8">
          <h3 className="flex items-center gap-2 text-xl font-semibold">
            <Landmark size={22} className="text-magenta" aria-hidden="true" /> Bank transfer
          </h3>
          <dl className="mt-3">
            <Row label="Account name" value={BANK.accountName} />
            <Row label="Account number" value={BANK.accountNumber} copy />
            <Row label="Bank" value={BANK.bank} />
            <Row label="Branch" value={BANK.branch} />
            <Row label="SWIFT code (from abroad)" value={BANK.swift} copy />
          </dl>
          <p className="mt-4 text-sm text-gray-600">
            Please write the purpose of your gift (for example ZAKAT) as the payment reference.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
