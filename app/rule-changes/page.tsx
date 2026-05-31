'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import {
  ruleChanges,
  getSeverityLabel,
  getCategoryLabel,
  type RuleChangeSeverity,
  type RuleChangeCategory,
} from '@/lib/ruleChanges'
import { firms } from '@/lib/firms'
import { AlertTriangle, CheckCircle2, Bell, ChevronRight } from 'lucide-react'
import clsx from 'clsx'

const severityConfig: Record<RuleChangeSeverity, { color: string; bg: string; icon: React.ReactNode }> = {
  minor: {
    color: 'text-blue-400',
    bg: 'bg-blue-400/10 border-blue-400/20',
    icon: <CheckCircle2 size={12} />,
  },
  major: {
    color: 'text-amber-400',
    bg: 'bg-amber-400/10 border-amber-400/20',
    icon: <AlertTriangle size={12} />,
  },
  critical: {
    color: 'text-red-400',
    bg: 'bg-red-400/10 border-red-400/20',
    icon: <AlertTriangle size={12} />,
  },
}

const sortedChanges = [...ruleChanges].sort(
  (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
)

const allFirmOptions = [
  { value: 'all', label: 'All Firms' },
  ...firms.map((f) => ({ value: f.slug, label: f.name })),
]

const severityOptions = [
  { value: 'all', label: 'All Severity' },
  { value: 'critical', label: 'Critical' },
  { value: 'major', label: 'Major' },
  { value: 'minor', label: 'Minor' },
]

const categoryOptions = [
  { value: 'all', label: 'All Categories' },
  { value: 'drawdown', label: 'Drawdown' },
  { value: 'consistency', label: 'Consistency Rule' },
  { value: 'news-trading', label: 'News Trading' },
  { value: 'payouts', label: 'Payouts' },
  { value: 'pricing', label: 'Pricing' },
  { value: 'firm-status', label: 'Firm Status' },
  { value: 'other', label: 'Other' },
]

export default function RuleChangesPage() {
  const [firmFilter, setFirmFilter] = useState('all')
  const [severityFilter, setSeverityFilter] = useState('all')
  const [categoryFilter, setCategoryFilter] = useState('all')

  const filtered = useMemo(
    () =>
      sortedChanges.filter((c) => {
        if (firmFilter !== 'all' && c.firmSlug !== firmFilter) return false
        if (severityFilter !== 'all' && c.severity !== severityFilter) return false
        if (categoryFilter !== 'all' && c.category !== categoryFilter) return false
        return true
      }),
    [firmFilter, severityFilter, categoryFilter]
  )

  const hasPlaceholders = filtered.some((c) => c.placeholder)

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
      {/* Header */}
      <div className="mb-8">
        <div className="inline-flex items-center gap-2 font-mono text-xs text-red-500 bg-red-500/10 border border-red-500/20 rounded-full px-3 py-1 mb-4">
          RULE CHANGE TRACKER
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-neutral-100 mb-3">
          Prop Firm Rule Changes
        </h1>
        <p className="text-neutral-400 text-sm leading-relaxed max-w-2xl">
          Futures prop firms change rules without announcement. This tracker documents every
          verified change — what it was, what it is now, and what it means for active traders.
          Sorted by date, newest first.
        </p>
        <div className="mt-4 flex items-center gap-3">
          <Link
            href="/newsletter"
            className="inline-flex items-center gap-2 px-3 py-2 bg-neutral-800 hover:bg-neutral-700 text-neutral-200 text-xs font-medium rounded-lg transition-colors"
          >
            <Bell size={12} />
            Get rule change alerts by email
          </Link>
        </div>
      </div>

      {/* Placeholder banner */}
      {hasPlaceholders && (
        <div className="bg-amber-500/5 border border-amber-500/20 rounded-xl p-4 mb-6 flex items-start gap-3">
          <AlertTriangle size={16} className="text-amber-400 flex-shrink-0 mt-0.5" />
          <div className="text-xs text-amber-400 leading-relaxed">
            <strong>Placeholder data.</strong> The entries below are example entries that illustrate
            the tracker format. Real verified rule changes will populate this page at launch. If you
            have a verified rule change to report, use the submission form at the bottom of this page.
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-4 mb-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            { label: 'Firm', value: firmFilter, setter: setFirmFilter, options: allFirmOptions },
            { label: 'Severity', value: severityFilter, setter: setSeverityFilter, options: severityOptions },
            { label: 'Category', value: categoryFilter, setter: setCategoryFilter, options: categoryOptions },
          ].map((f) => (
            <div key={f.label}>
              <label className="block text-xs text-neutral-500 mb-1">{f.label}</label>
              <select
                value={f.value}
                onChange={(e) => f.setter(e.target.value)}
                className="w-full bg-neutral-800 border border-neutral-700 rounded px-2 py-1.5 text-xs text-neutral-200 focus:outline-none focus:border-neutral-600"
              >
                {f.options.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between mt-3">
          <span className="text-xs text-neutral-600">
            {filtered.length} change{filtered.length !== 1 ? 's' : ''}
          </span>
          <button
            onClick={() => {
              setFirmFilter('all')
              setSeverityFilter('all')
              setCategoryFilter('all')
            }}
            className="text-xs text-neutral-600 hover:text-neutral-400 transition-colors"
          >
            Reset filters
          </button>
        </div>
      </div>

      {/* Severity legend */}
      <div className="flex flex-wrap gap-3 mb-6">
        {(['critical', 'major', 'minor'] as RuleChangeSeverity[]).map((s) => {
          const cfg = severityConfig[s]
          return (
            <span
              key={s}
              className={clsx(
                'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-xs font-medium',
                cfg.color,
                cfg.bg
              )}
            >
              {cfg.icon}
              {getSeverityLabel(s)}
              {s === 'critical' && ' — firm status / rule voids active evals'}
              {s === 'major' && ' — affects trading conditions or payout terms'}
              {s === 'minor' && ' — administrative, unlikely to affect outcomes'}
            </span>
          )
        })}
      </div>

      {/* Feed */}
      {filtered.length === 0 ? (
        <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-10 text-center text-neutral-500 text-sm">
          No changes match the current filters.
        </div>
      ) : (
        <div className="space-y-4 mb-12">
          {filtered.map((change) => {
            const cfg = severityConfig[change.severity]
            return (
              <article
                key={change.id}
                className={clsx(
                  'bg-neutral-900 border rounded-xl overflow-hidden',
                  change.severity === 'critical'
                    ? 'border-red-900/40'
                    : change.severity === 'major'
                    ? 'border-amber-900/30'
                    : 'border-neutral-800'
                )}
              >
                {/* Header row */}
                <div className="flex items-center gap-3 px-5 py-3 border-b border-neutral-800 bg-neutral-900/80 flex-wrap">
                  <Link
                    href={`/firms/${change.firmSlug}`}
                    className="text-sm font-semibold text-neutral-200 hover:text-white transition-colors"
                  >
                    {change.firmName}
                  </Link>
                  <span className="text-neutral-700">·</span>
                  <span className="text-xs text-neutral-500 font-mono">
                    {new Date(change.date).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                    })}
                  </span>
                  <span className="text-neutral-700">·</span>
                  <span
                    className={clsx(
                      'inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full border',
                      cfg.color,
                      cfg.bg
                    )}
                  >
                    {cfg.icon}
                    {getSeverityLabel(change.severity)}
                  </span>
                  <span className="text-xs text-neutral-600 bg-neutral-800 rounded px-2 py-0.5">
                    {getCategoryLabel(change.category as RuleChangeCategory)}
                  </span>
                  {change.affectsActiveEvals && (
                    <span className="text-xs text-red-400 bg-red-400/10 border border-red-400/20 rounded px-2 py-0.5">
                      Affects active evals
                    </span>
                  )}
                  {!change.verified && (
                    <span className="text-xs text-neutral-600 ml-auto">Unverified</span>
                  )}
                  {change.verified && (
                    <span className="text-xs text-green-400 ml-auto flex items-center gap-1">
                      <CheckCircle2 size={10} /> Verified
                    </span>
                  )}
                </div>

                {/* Body */}
                <div className="px-5 py-4">
                  <h3 className="font-semibold text-neutral-100 mb-3 leading-snug">
                    {change.title}
                  </h3>

                  <div className="grid sm:grid-cols-2 gap-3 mb-3">
                    {change.before && (
                      <div className="bg-red-500/5 border border-red-500/10 rounded-lg p-3">
                        <div className="text-xs font-semibold text-red-400 uppercase tracking-wider mb-1">
                          Before
                        </div>
                        <p className="text-xs text-neutral-400 leading-relaxed">{change.before}</p>
                      </div>
                    )}
                    <div
                      className={clsx(
                        'bg-green-500/5 border border-green-500/10 rounded-lg p-3',
                        !change.before && 'sm:col-span-2'
                      )}
                    >
                      <div className="text-xs font-semibold text-green-400 uppercase tracking-wider mb-1">
                        Now
                      </div>
                      <p className="text-xs text-neutral-400 leading-relaxed">{change.after}</p>
                    </div>
                  </div>

                  <div className="bg-neutral-950/60 rounded-lg p-3">
                    <div className="text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-1">
                      What it means for traders
                    </div>
                    <p className="text-xs text-neutral-300 leading-relaxed">{change.impact}</p>
                  </div>

                  {change.source && (
                    <div className="mt-2 text-xs text-neutral-600">
                      Source: {change.source}
                    </div>
                  )}
                </div>
              </article>
            )
          })}
        </div>
      )}

      {/* Submit section */}
      <div className="border-t border-neutral-800 pt-10">
        <h2 className="text-lg font-bold text-neutral-100 mb-2">Report a rule change</h2>
        <p className="text-sm text-neutral-400 mb-4 leading-relaxed max-w-2xl">
          If you&apos;ve received a firm email, seen a website update, or confirmed a rule change
          directly with a firm&apos;s support team, report it here. Include the firm name, what
          changed, when it took effect, and your source. We verify before publishing.
        </p>
        <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-5">
          <p className="text-sm text-neutral-500">
            Submission form coming at launch. In the meantime, post in{' '}
            <a
              href="https://reddit.com/r/PropTrading"
              target="_blank"
              rel="noopener noreferrer"
              className="text-neutral-300 underline hover:text-white"
            >
              r/PropTrading
            </a>{' '}
            and tag PropAutopsy — we monitor those threads.
          </p>
        </div>
      </div>

      {/* Newsletter CTA */}
      <div className="mt-8 bg-neutral-900 border border-neutral-800 rounded-xl p-5 flex items-center justify-between gap-4 flex-wrap">
        <div>
          <div className="font-semibold text-neutral-200 mb-1">Get rule change alerts</div>
          <div className="text-xs text-neutral-500">
            New rule changes sent to subscribers before they&apos;re posted here.
          </div>
        </div>
        <Link
          href="/newsletter"
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-neutral-800 hover:bg-neutral-700 text-neutral-200 text-sm font-medium rounded-lg transition-colors whitespace-nowrap"
        >
          Subscribe <ChevronRight size={14} />
        </Link>
      </div>
    </div>
  )
}
