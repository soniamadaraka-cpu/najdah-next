'use client'

import { useCallback, useEffect, useState, type FormEvent, type ReactNode } from 'react'
import Link from 'next/link'
import {
  CheckCircle2,
  Circle,
  Download,
  HandCoins,
  Inbox,
  Loader2,
  LogOut,
  Mail,
  RefreshCw,
  Trash2,
  Users,
  type LucideIcon,
} from 'lucide-react'
import { api, type ApiError } from '@/lib/api'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

// What the backend sends (MongoDB documents, with `id` and `created_at`)
type Message = { id: string; name: string; email: string; subject: string; message: string; handled: boolean; created_at: string }
type Subscriber = { id: string; email: string; created_at: string }
type Donation = {
  id: string
  created_at: string
  method: 'mpesa' | 'card'
  type: string
  amount: number
  currency: string
  name?: string
  email?: string
  phone?: string
  status: 'pending' | 'paid' | 'failed'
  receipt?: string
}
type Stats = { unreadMessages: number; subscribers: number; donationsPaid: number; totals: { currency: string; total: number }[] }
type Data = { stats: Stats; messages: Message[]; subscribers: Subscriber[]; donations: Donation[] }

// Accepts MongoDB dates ("2026-10-17T09:30:40.000Z") and the old SQLite style ("2026-10-17 09:30:40")
const fmtDate = (s: string) =>
  new Date(s.includes('T') ? s : `${s.replace(' ', 'T')}Z`).toLocaleString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })

function Login({ onDone }: { onDone: () => void }) {
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setBusy(true)
    setError('')
    try {
      await api('/admin/login', { method: 'POST', body: { password: (e.currentTarget.elements.namedItem('password') as HTMLInputElement).value } })
      onDone()
    } catch (err) {
      setError((err as Error).message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-cream p-5">
      <form onSubmit={submit} className="w-full max-w-sm rounded-2xl bg-white p-8 shadow-xl">
        <img src="/logo.png" alt="Najdah" className="mx-auto h-12" />
        <h1 className="mt-6 text-center text-xl font-semibold">Staff dashboard</h1>
        {/* shadcn/ui components (src/components/ui), in Najdah's colours */}
        <Label htmlFor="admin-password" className="mt-6 mb-2">
          Password
        </Label>
        <Input id="admin-password" name="password" type="password" required autoFocus className="h-11 px-4 focus-visible:outline-none" />
        {error && <p className="mt-3 text-sm text-red-700">{error}</p>}
        <Button type="submit" disabled={busy} className="mt-5 h-11 w-full rounded-full text-base font-semibold">
          {busy ? 'Signing in…' : 'Sign in'}
        </Button>
        <Link href="/" className="mt-5 block text-center text-sm text-gray-500 hover:text-magenta">
          ← Back to website
        </Link>
      </form>
    </div>
  )
}

function StatTile({ icon: Icon, label, value, tone }: { icon: LucideIcon; label: string; value: ReactNode; tone: string }) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5">
      <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${tone}`}>
        <Icon size={20} />
      </div>
      <p className="mt-4 text-2xl font-bold">{value}</p>
      <p className="text-sm text-gray-500">{label}</p>
    </div>
  )
}

function Messages({ rows, reload }: { rows: Message[]; reload: () => void }) {
  const [open, setOpen] = useState<string | null>(null)
  const toggle = async (m: Message) => {
    await api(`/admin/messages/${m.id}`, { method: 'PATCH', body: { handled: !m.handled } })
    reload()
  }
  const remove = async (m: Message) => {
    if (!confirm(`Delete the message from ${m.name}? This cannot be undone.`)) return
    await api(`/admin/messages/${m.id}`, { method: 'DELETE' })
    reload()
  }

  if (!rows.length) return <Empty text="No messages yet." />
  return (
    <ul className="divide-y divide-gray-100 rounded-xl border border-gray-200 bg-white">
      {rows.map((m) => (
        <li key={m.id} className={m.handled ? 'opacity-60' : ''}>
          <div className="flex items-start gap-3 p-4">
            <button
              onClick={() => toggle(m)}
              title={m.handled ? 'Mark as not handled' : 'Mark as handled'}
              className="mt-0.5 text-gray-400 hover:text-teal"
            >
              {m.handled ? <CheckCircle2 size={20} className="text-teal" /> : <Circle size={20} />}
            </button>
            <button onClick={() => setOpen(open === m.id ? null : m.id)} className="min-w-0 flex-1 text-left">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="font-semibold">{m.name}</span>
                <span className="rounded-full bg-magenta/10 px-2 py-0.5 text-xs font-medium text-magenta">
                  {m.subject}
                </span>
                <span className="ml-auto text-xs text-gray-500">{fmtDate(m.created_at)}</span>
              </div>
              <p className={`mt-1 text-sm text-gray-600 ${open === m.id ? 'whitespace-pre-wrap' : 'truncate'}`}>
                {m.message}
              </p>
            </button>
          </div>
          {open === m.id && (
            <div className="flex gap-3 px-4 pb-4 pl-12">
              <a
                href={`mailto:${m.email}?subject=${encodeURIComponent(`Re: ${m.subject}`)}`}
                className="flex items-center gap-1.5 rounded-full bg-orange px-4 py-1.5 text-sm font-medium text-white hover:bg-orange-light"
              >
                <Mail size={14} /> Reply to {m.email}
              </a>
              <button
                onClick={() => remove(m)}
                className="flex items-center gap-1.5 rounded-full border border-gray-300 px-4 py-1.5 text-sm text-gray-600 hover:border-red-400 hover:text-red-600"
              >
                <Trash2 size={14} /> Delete
              </button>
            </div>
          )}
        </li>
      ))}
    </ul>
  )
}

function Subscribers({ rows, reload }: { rows: Subscriber[]; reload: () => void }) {
  const remove = async (s: Subscriber) => {
    if (!confirm(`Remove ${s.email} from the newsletter list?`)) return
    await api(`/admin/subscribers/${s.id}`, { method: 'DELETE' })
    reload()
  }
  return (
    <div>
      <a
        href="/api/admin/subscribers.csv"
        className="mb-4 inline-flex items-center gap-2 rounded-full bg-teal px-5 py-2 text-sm font-medium text-white hover:opacity-90"
      >
        <Download size={16} /> Download list (CSV for Mailchimp / Excel)
      </a>
      {!rows.length ? (
        <Empty text="No subscribers yet." />
      ) : (
        <Table
          head={['Email', 'Subscribed', '']}
          rows={rows.map((s) => [
            s.email,
            fmtDate(s.created_at),
            <button key="x" onClick={() => remove(s)} className="text-gray-400 hover:text-red-600" title="Remove">
              <Trash2 size={16} />
            </button>,
          ])}
        />
      )}
    </div>
  )
}

const STATUS_STYLE: Record<Donation['status'], string> = {
  paid: 'bg-teal/10 text-teal',
  pending: 'bg-amber/15 text-orange',
  failed: 'bg-red-50 text-red-600',
}

function Donations({ rows }: { rows: Donation[] }) {
  if (!rows.length) return <Empty text="No donations yet." />
  return (
    <div>
      <a
        href="/api/admin/donations.csv"
        className="mb-4 inline-flex items-center gap-2 rounded-full bg-teal px-5 py-2 text-sm font-medium text-white hover:opacity-90"
      >
        <Download size={16} /> Download for the treasurer (Excel)
      </a>
    <Table
      head={['Date', 'Donor', 'Type', 'Amount', 'Method', 'Status', 'Receipt']}
      rows={rows.map((d) => [
        fmtDate(d.created_at),
        <span key="d">
          {d.name || 'Anonymous'}
          <span className="block text-xs text-gray-500">{d.phone || d.email || ''}</span>
        </span>,
        d.type,
        <strong key="a">
          {d.currency} {d.amount.toLocaleString()}
        </strong>,
        d.method === 'mpesa' ? 'M-Pesa' : 'Card',
        <span key="s" className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${STATUS_STYLE[d.status]}`}>
          {d.status}
        </span>,
        <span key="r" className="font-mono text-xs">
          {d.receipt || '—'}
        </span>,
      ])}
    />
    </div>
  )
}

function Table({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
      <table className="w-full text-left text-sm">
        <thead className="border-b border-gray-200 bg-gray-50 text-xs text-gray-500 uppercase">
          <tr>
            {head.map((h) => (
              <th key={h} className="px-4 py-3 font-medium whitespace-nowrap">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {rows.map((r, i) => (
            <tr key={i}>
              {r.map((c, j) => (
                <td key={j} className="px-4 py-3 whitespace-nowrap">
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

const Empty = ({ text }: { text: string }) => (
  <p className="rounded-xl border border-dashed border-gray-300 bg-white py-14 text-center text-gray-500">{text}</p>
)

const TABS: { id: 'messages' | 'subscribers' | 'donations'; label: string; icon: LucideIcon }[] = [
  { id: 'messages', label: 'Messages', icon: Inbox },
  { id: 'subscribers', label: 'Newsletter', icon: Users },
  { id: 'donations', label: 'Donations', icon: HandCoins },
]

function Dashboard({ onLogout }: { onLogout: () => void }) {
  const [tab, setTab] = useState<(typeof TABS)[number]['id']>('messages')
  const [data, setData] = useState<Data | null>(null)
  const [loading, setLoading] = useState(true)

  const load = useCallback(async () => {
    setLoading(true)
    try {
      const [stats, messages, subscribers, donations] = await Promise.all([
        api<Stats>('/admin/stats'),
        api<Message[]>('/admin/messages'),
        api<Subscriber[]>('/admin/subscribers'),
        api<Donation[]>('/admin/donations'),
      ])
      setData({ stats, messages, subscribers, donations })
    } catch (err) {
      if ((err as ApiError).status === 401) onLogout()
    } finally {
      setLoading(false)
    }
  }, [onLogout])

  useEffect(() => {
    load()
  }, [load])

  const logout = async () => {
    await api('/admin/logout', { method: 'POST' }).catch(() => {})
    onLogout()
  }

  const totals = data?.stats.totals.map((t) => `${t.currency} ${t.total.toLocaleString()}`).join(' · ') || '0'

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <Link href="/" className="flex items-center gap-3">
            <img src="/logo.png" alt="Najdah" className="h-9" />
            <span className="hidden text-sm text-gray-500 sm:inline">Staff dashboard</span>
          </Link>
          <div className="flex items-center gap-2">
            <button
              onClick={load}
              className="rounded-full p-2 text-gray-500 hover:bg-gray-100"
              title="Refresh"
              aria-label="Refresh"
            >
              <RefreshCw size={18} className={loading ? 'animate-spin' : ''} />
            </button>
            <button
              onClick={logout}
              className="flex items-center gap-1.5 rounded-full px-3 py-2 text-sm text-gray-600 hover:bg-gray-100"
            >
              <LogOut size={16} /> Sign out
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-8">
        {!data ? (
          <div className="flex justify-center py-20">
            <Loader2 className="animate-spin text-magenta" />
          </div>
        ) : (
          <>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <StatTile icon={Inbox} label="Messages to handle" value={data.stats.unreadMessages} tone="bg-orange/10 text-orange" />
              <StatTile icon={Users} label="Newsletter subscribers" value={data.stats.subscribers} tone="bg-teal/10 text-teal" />
              <StatTile icon={HandCoins} label="Completed donations" value={data.stats.donationsPaid} tone="bg-magenta/10 text-magenta" />
              <StatTile icon={HandCoins} label="Total raised online" value={totals} tone="bg-navy/10 text-navy" />
            </div>

            <nav className="mt-8 mb-5 flex gap-2 overflow-x-auto">
              {TABS.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => setTab(id)}
                  className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium whitespace-nowrap ${
                    tab === id ? 'bg-magenta text-white' : 'bg-white text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <Icon size={16} /> {label}
                  <span className={`rounded-full px-1.5 text-xs ${tab === id ? 'bg-white/20' : 'bg-gray-100'}`}>
                    {data[id].length}
                  </span>
                </button>
              ))}
            </nav>

            {tab === 'messages' && <Messages rows={data.messages} reload={load} />}
            {tab === 'subscribers' && <Subscribers rows={data.subscribers} reload={load} />}
            {tab === 'donations' && <Donations rows={data.donations} />}
          </>
        )}
      </main>
    </div>
  )
}

export default function Admin() {
  const [loggedIn, setLoggedIn] = useState<boolean | null>(null)

  useEffect(() => {
    api<{ loggedIn: boolean }>('/admin/me')
      .then((r) => setLoggedIn(r.loggedIn))
      .catch(() => setLoggedIn(false))
  }, [])

  const onLogout = useCallback(() => setLoggedIn(false), [])

  if (loggedIn === null) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Loader2 className="animate-spin text-magenta" />
      </div>
    )
  }
  return loggedIn ? <Dashboard onLogout={onLogout} /> : <Login onDone={() => setLoggedIn(true)} />
}
