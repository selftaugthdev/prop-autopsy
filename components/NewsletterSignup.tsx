'use client'

import { useState } from 'react'
import { Bell, CheckCircle2, Tag, TrendingDown, BarChart3, Loader2 } from 'lucide-react'
import clsx from 'clsx'

interface Props {
  variant?: 'card' | 'inline' | 'minimal'
  heading?: string
  subheading?: string
  showBenefits?: boolean
  source?: string // tracks where the signup came from
}

const DEFAULT_BENEFITS = [
  {
    icon: <Tag size={13} />,
    title: 'Subscriber-only discount codes',
    body: 'When firms run 70%+ off promos, subscribers get the code before it goes public.',
  },
  {
    icon: <Bell size={13} />,
    title: 'Rule change alerts',
    body: 'Notified the moment a firm changes drawdown, consistency, or payout rules.',
  },
  {
    icon: <TrendingDown size={13} />,
    title: 'Firm status updates',
    body: 'Payout slowdowns, pauses, and closures reported as soon as they\'re verified.',
  },
  {
    icon: <BarChart3 size={13} />,
    title: 'Weekly macro + firm fit',
    body: 'Upcoming FOMC, CPI, and NFP dates matched against which firms handle the vol.',
  },
]

export default function NewsletterSignup({
  variant = 'card',
  heading,
  subheading,
  showBenefits = true,
  source = 'unknown',
}: Props) {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [errorMsg, setErrorMsg] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email || !email.includes('@')) {
      setErrorMsg('Please enter a valid email address.')
      setStatus('error')
      return
    }

    setStatus('loading')
    setErrorMsg('')

    // TODO: Replace this block with your Beehiiv API call.
    // Option A — drop in Beehiiv's official embed snippet and remove this form.
    // Option B — create app/api/subscribe/route.ts and call it here:
    //   const res = await fetch('/api/subscribe', {
    //     method: 'POST',
    //     body: JSON.stringify({ email, source }),   // source prop tracks origin
    //     headers: { 'Content-Type': 'application/json' },
    //   })
    //   if (!res.ok) { setStatus('error'); setErrorMsg('Something went wrong.'); return }
    void source // used by the API call above once wired up

    await new Promise((r) => setTimeout(r, 800))
    setStatus('success')
  }

  // ── Minimal variant ──────────────────────────────────────────────────────
  if (variant === 'minimal') {
    if (status === 'success') {
      return (
        <div className="flex items-center gap-2 text-sm text-green-400">
          <CheckCircle2 size={14} />
          You&apos;re in. Check your inbox.
        </div>
      )
    }
    return (
      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="your@email.com"
          className="flex-1 min-w-0 bg-neutral-800 border border-neutral-700 rounded-lg px-3 py-2 text-sm text-neutral-200 placeholder-neutral-600 focus:outline-none focus:border-neutral-500"
        />
        <button
          type="submit"
          disabled={status === 'loading'}
          className="flex-shrink-0 px-4 py-2 bg-red-600 hover:bg-red-500 disabled:opacity-50 text-white text-sm font-semibold rounded-lg transition-colors"
        >
          {status === 'loading' ? <Loader2 size={14} className="animate-spin" /> : 'Subscribe'}
        </button>
      </form>
    )
  }

  // ── Inline variant ───────────────────────────────────────────────────────
  if (variant === 'inline') {
    return (
      <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-5">
        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          <div className="flex-1">
            <div className="font-semibold text-neutral-100 mb-0.5">
              {heading ?? 'Get discount codes + rule change alerts'}
            </div>
            <div className="text-xs text-neutral-500">
              {subheading ?? 'Free. Unsubscribe any time.'}
            </div>
          </div>
          {status === 'success' ? (
            <div className="flex items-center gap-2 text-sm text-green-400 flex-shrink-0">
              <CheckCircle2 size={14} />
              You&apos;re in — check your inbox.
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex gap-2 flex-shrink-0">
              <input
                type="email"
                value={email}
                onChange={(e) => { setEmail(e.target.value); if (status === 'error') setStatus('idle') }}
                placeholder="your@email.com"
                className={clsx(
                  'w-52 bg-neutral-800 border rounded-lg px-3 py-2 text-sm text-neutral-200 placeholder-neutral-600 focus:outline-none',
                  status === 'error' ? 'border-red-500' : 'border-neutral-700 focus:border-neutral-500'
                )}
              />
              <button
                type="submit"
                disabled={status === 'loading'}
                className="flex-shrink-0 px-4 py-2 bg-red-600 hover:bg-red-500 disabled:opacity-50 text-white text-sm font-semibold rounded-lg transition-colors"
              >
                {status === 'loading' ? <Loader2 size={14} className="animate-spin" /> : 'Subscribe'}
              </button>
            </form>
          )}
        </div>
        {status === 'error' && errorMsg && (
          <p className="mt-2 text-xs text-red-400">{errorMsg}</p>
        )}
      </div>
    )
  }

  // ── Card variant (default) ───────────────────────────────────────────────
  return (
    <div className="bg-neutral-900 border border-neutral-800 rounded-xl overflow-hidden">
      <div className="p-6">
        {status === 'success' ? (
          <div className="text-center py-6">
            <CheckCircle2 size={36} className="text-green-400 mx-auto mb-3" />
            <div className="font-bold text-neutral-100 text-lg mb-1">You&apos;re in.</div>
            <div className="text-sm text-neutral-400">
              Check your inbox for a confirmation. First discount code drops in the welcome email.
            </div>
          </div>
        ) : (
          <>
            <h3 className="font-bold text-neutral-100 text-lg mb-1">
              {heading ?? 'Get the insider edge'}
            </h3>
            <p className="text-sm text-neutral-400 mb-5">
              {subheading ??
                'Discount codes, rule change alerts, payout warnings, and weekly macro + firm fit. Free.'}
            </p>

            {showBenefits && (
              <ul className="space-y-3 mb-5">
                {DEFAULT_BENEFITS.map((b) => (
                  <li key={b.title} className="flex items-start gap-3">
                    <span className="text-red-400 mt-0.5 flex-shrink-0">{b.icon}</span>
                    <div>
                      <div className="text-xs font-semibold text-neutral-300">{b.title}</div>
                      <div className="text-xs text-neutral-500 leading-relaxed">{b.body}</div>
                    </div>
                  </li>
                ))}
              </ul>
            )}

            <form onSubmit={handleSubmit} className="space-y-2">
              <input
                type="email"
                value={email}
                onChange={(e) => { setEmail(e.target.value); if (status === 'error') setStatus('idle') }}
                placeholder="your@email.com"
                className={clsx(
                  'w-full bg-neutral-800 border rounded-lg px-4 py-3 text-sm text-neutral-200 placeholder-neutral-600 focus:outline-none',
                  status === 'error' ? 'border-red-500' : 'border-neutral-700 focus:border-neutral-500'
                )}
              />
              {status === 'error' && errorMsg && (
                <p className="text-xs text-red-400">{errorMsg}</p>
              )}
              <button
                type="submit"
                disabled={status === 'loading'}
                className="w-full flex items-center justify-center gap-2 py-3 bg-red-600 hover:bg-red-500 disabled:opacity-60 text-white font-semibold rounded-lg transition-colors text-sm"
              >
                {status === 'loading' ? (
                  <><Loader2 size={15} className="animate-spin" /> Subscribing...</>
                ) : (
                  'Subscribe — it\'s free'
                )}
              </button>
            </form>

            <p className="text-xs text-neutral-700 mt-3 text-center">
              No spam. Affiliate relationships always disclosed. Unsubscribe any time.
            </p>
          </>
        )}
      </div>
    </div>
  )
}
