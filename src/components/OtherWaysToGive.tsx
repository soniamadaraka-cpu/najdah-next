'use client'

import { useState } from 'react'
import { Check, Copy, Landmark, Smartphone } from 'lucide-react'
import { Reveal } from '@/lib/motion'
import { BANK, GIVING_TYPES, PAYBILL, PAYBILL_NAME } from '@/data/giving'
import { useT } from '@/i18n/LangProvider'

function CopyButton({ value, label }: { value: string; label: string }) {
  const t = useT()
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
      aria-label={t.giving.copyLabel(label)}
      className="ms-2 inline-flex items-center gap-1 rounded-full border border-gray-300 px-2.5 py-0.5 text-xs font-medium text-gray-700 hover:border-magenta hover:text-magenta"
    >
      {done ? <Check size={13} aria-hidden="true" /> : <Copy size={13} aria-hidden="true" />}
      {done ? t.giving.copied : t.giving.copy}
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
  const t = useT()
  const chosen = GIVING_TYPES.find((g) => g.name === type) ?? GIVING_TYPES[0]
  return (
    <section className="container-x py-10 md:py-20" aria-labelledby="other-ways-h">
      <Reveal>
        <p className="text-lg font-medium text-magenta">{t.giving.kicker}</p>
        <h2 id="other-ways-h" className="mt-1 text-2xl font-medium md:text-3xl">
          {t.giving.title}
        </h2>
      </Reveal>

      <div className="mt-6 grid gap-4 md:mt-8 md:gap-6 lg:grid-cols-2">
        <Reveal className="rounded-lg border border-gray-200 p-5 shadow-md md:p-8">
          <h3 className="flex items-center gap-2 text-xl font-semibold">
            <Smartphone size={22} className="text-[#3aa335]" aria-hidden="true" /> {t.giving.paybill}
          </h3>
          <ol className="mt-4 list-decimal space-y-1.5 ps-5 text-gray-800">
            <li>{t.giving.step1[0]}<strong>{t.giving.step1[1]}</strong>{t.giving.step1[2]}<strong>{t.giving.step1[3]}</strong></li>
            <li>
              {t.giving.business} <strong>{PAYBILL}</strong> <CopyButton value={PAYBILL} label={t.giving.paybillNumber} />
            </li>
            <li>
              {t.giving.accountStep} <strong>{chosen.account}</strong>
            </li>
            <li>{t.giving.lastStep}</li>
          </ol>
          <p className="mt-4 text-sm font-medium text-gray-700 md:mt-5">{t.giving.accounts}</p>
          <ul className="mt-2 flex flex-wrap gap-1.5 md:gap-2">
            {GIVING_TYPES.map((g) => (
              <li key={g.name} className="rounded-full bg-cream px-2.5 py-0.5 text-sm md:px-3 md:py-1">
                {t.givingTypes[g.name]}: <strong dir="ltr">{g.account}</strong>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-gray-600">{t.giving.paybillName} {PAYBILL_NAME}</p>
        </Reveal>

        <Reveal delay={0.1} className="rounded-lg border border-gray-200 p-5 shadow-md md:p-8">
          <h3 className="flex items-center gap-2 text-xl font-semibold">
            <Landmark size={22} className="text-magenta" aria-hidden="true" /> {t.giving.bank}
          </h3>
          <dl className="mt-3">
            <Row label={t.giving.accountName} value={BANK.accountName} />
            <Row label={t.giving.accountNumber} value={BANK.accountNumber} copy />
            <Row label={t.giving.bankName} value={BANK.bank} />
            <Row label={t.giving.branch} value={BANK.branch} />
            <Row label={t.giving.swift} value={BANK.swift} copy />
          </dl>
          <p className="mt-4 text-sm text-gray-600">
            {t.giving.reference}
          </p>
        </Reveal>
      </div>
    </section>
  )
}
