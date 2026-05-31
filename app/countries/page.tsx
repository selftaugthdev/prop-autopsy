'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import {
  countries,
  REGIONS,
  flagEmoji,
  type EligibilityStatus,
} from '@/lib/countries'
import { Search, AlertTriangle, CheckCircle2, HelpCircle, XCircle, Info } from 'lucide-react'
import clsx from 'clsx'

const statusConfig: Record<EligibilityStatus, {
  label: string
  icon: React.ReactNode
  color: string
  bg: string
  border: string
}> = {
  eligible: {
    label: 'Eligible',
    icon: <CheckCircle2 size={13} />,
    color: 'text-green-400',
    bg: 'bg-green-400/10',
    border: 'border-green-400/20',
  },
  restricted: {
    label: 'Restricted',
    icon: <AlertTriangle size={13} />,
    color: 'text-amber-400',
    bg: 'bg-amber-400/10',
    border: 'border-amber-400/20',
  },
  ineligible: {
    label: 'Ineligible',
    icon: <XCircle size={13} />,
    color: 'text-red-400',
    bg: 'bg-red-400/10',
    border: 'border-red-400/20',
  },
  verify: {
    label: 'Verify with firm',
    icon: <HelpCircle size={13} />,
    color: 'text-neutral-400',
    bg: 'bg-neutral-400/10',
    border: 'border-neutral-400/20',
  },
}

const counts = {
  eligible: countries.filter((c) => c.status === 'eligible').length,
  restricted: countries.filter((c) => c.status === 'restricted').length,
  ineligible: countries.filter((c) => c.status === 'ineligible').length,
  verify: countries.filter((c) => c.status === 'verify').length,
}

export default function CountriesPage() {
  const [search, setSearch] = useState('')
  const [regionFilter, setRegionFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState<EligibilityStatus | 'all'>('all')
  const [expanded, setExpanded] = useState<string | null>(null)

  const filtered = useMemo(
    () =>
      countries.filter((c) => {
        if (search && !c.name.toLowerCase().includes(search.toLowerCase())) return false
        if (regionFilter !== 'all' && c.region !== regionFilter) return false
        if (statusFilter !== 'all' && c.status !== statusFilter) return false
        return true
      }),
    [search, regionFilter, statusFilter]
  )

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
      {/* Header */}
      <div className="mb-8">
        <div className="inline-flex items-center gap-2 font-mono text-xs text-red-500 bg-red-500/10 border border-red-500/20 rounded-full px-3 py-1 mb-4">
          COUNTRY ELIGIBILITY GUIDE
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-neutral-100 mb-3">
          Which countries can use futures prop firms?
        </h1>
        <p className="text-neutral-400 text-sm leading-relaxed max-w-2xl">
          Before paying an eval fee, confirm your country is accepted. Eligibility varies by firm,
          and some countries face restrictions on payout methods even when trading is permitted.
          This guide covers {countries.length} countries across all major trading regions.
        </p>
      </div>

      {/* Disclaimer */}
      <div className="bg-amber-500/5 border border-amber-500/20 rounded-xl p-4 mb-8 flex items-start gap-3">
        <AlertTriangle size={15} className="text-amber-400 flex-shrink-0 mt-0.5" />
        <div className="text-xs text-amber-400 leading-relaxed">
          <strong>Always verify directly with your firm before purchasing an evaluation.</strong>{' '}
          Eligibility changes without notice, varies by firm, and can depend on payment method
          availability in your country. This guide reflects general industry patterns — it is not
          a guarantee of acceptance at any specific firm.
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
        {(Object.keys(statusConfig) as EligibilityStatus[]).map((s) => {
          const cfg = statusConfig[s]
          return (
            <button
              key={s}
              onClick={() => setStatusFilter(statusFilter === s ? 'all' : s)}
              className={clsx(
                'rounded-xl border p-3 text-left transition-all',
                statusFilter === s ? `${cfg.bg} ${cfg.border}` : 'bg-neutral-900 border-neutral-800 hover:border-neutral-700'
              )}
            >
              <div className={clsx('flex items-center gap-1.5 text-xs font-medium mb-1', cfg.color)}>
                {cfg.icon}
                {cfg.label}
              </div>
              <div className="text-2xl font-black font-mono text-neutral-100">{counts[s]}</div>
              <div className="text-xs text-neutral-600">countries</div>
            </button>
          )
        })}
      </div>

      {/* US-specific callout */}
      <div className="bg-green-500/5 border border-green-500/20 rounded-xl p-4 mb-6 flex items-start gap-3">
        <CheckCircle2 size={15} className="text-green-400 flex-shrink-0 mt-0.5" />
        <div className="text-xs text-green-400 leading-relaxed">
          <strong>US traders are fully eligible.</strong> Unlike many forex prop firms which
          restrict US residents due to NFA regulations, futures prop firms are accessible to US
          traders. The underlying instruments (NQ, ES, CL) are US-regulated exchange products, and
          US residents can legally participate at all reviewed firms.
        </div>
      </div>

      {/* Filters */}
      <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-4 mb-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {/* Search */}
          <div className="relative sm:col-span-1">
            <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-600" />
            <input
              type="text"
              placeholder="Search country..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-neutral-800 border border-neutral-700 rounded pl-8 pr-3 py-1.5 text-xs text-neutral-200 placeholder-neutral-600 focus:outline-none focus:border-neutral-500"
            />
          </div>

          {/* Region */}
          <select
            value={regionFilter}
            onChange={(e) => setRegionFilter(e.target.value)}
            className="bg-neutral-800 border border-neutral-700 rounded px-2 py-1.5 text-xs text-neutral-200 focus:outline-none focus:border-neutral-500"
          >
            <option value="all">All Regions</option>
            {REGIONS.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>

          {/* Status */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as EligibilityStatus | 'all')}
            className="bg-neutral-800 border border-neutral-700 rounded px-2 py-1.5 text-xs text-neutral-200 focus:outline-none focus:border-neutral-500"
          >
            <option value="all">All Statuses</option>
            {(Object.keys(statusConfig) as EligibilityStatus[]).map((s) => (
              <option key={s} value={s}>
                {statusConfig[s].label}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center justify-between mt-3">
          <span className="text-xs text-neutral-600">
            Showing {filtered.length} of {countries.length} countries
          </span>
          <button
            onClick={() => { setSearch(''); setRegionFilter('all'); setStatusFilter('all') }}
            className="text-xs text-neutral-600 hover:text-neutral-400 transition-colors"
          >
            Reset
          </button>
        </div>
      </div>

      {/* Country list */}
      <div className="space-y-1.5 mb-12">
        {filtered.length === 0 ? (
          <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-10 text-center text-neutral-500 text-sm">
            No countries match your search.
          </div>
        ) : (
          filtered.map((country) => {
            const cfg = statusConfig[country.status]
            const isOpen = expanded === country.code
            return (
              <div
                key={country.code}
                className={clsx(
                  'bg-neutral-900 border rounded-xl overflow-hidden transition-all',
                  country.status === 'ineligible' ? 'border-red-900/30' : 'border-neutral-800',
                  isOpen && 'border-neutral-700'
                )}
              >
                <button
                  onClick={() => setExpanded(isOpen ? null : country.code)}
                  className="w-full flex items-center gap-4 px-4 py-3 hover:bg-neutral-800/40 transition-colors text-left"
                >
                  <span className="text-xl w-8 text-center flex-shrink-0" role="img" aria-label={country.name}>
                    {flagEmoji(country.code)}
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-sm font-medium text-neutral-200">{country.name}</span>
                      <span className="text-xs text-neutral-600">{country.region}</span>
                    </div>
                  </div>
                  <span
                    className={clsx(
                      'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-xs font-medium flex-shrink-0',
                      cfg.color, cfg.bg, cfg.border
                    )}
                  >
                    {cfg.icon}
                    {cfg.label}
                  </span>
                </button>

                {isOpen && country.note && (
                  <div className="px-4 pb-4 pt-1 border-t border-neutral-800">
                    <div className="flex items-start gap-2">
                      <Info size={12} className="text-neutral-600 mt-0.5 flex-shrink-0" />
                      <p className="text-xs text-neutral-400 leading-relaxed">{country.note}</p>
                    </div>
                    {country.status === 'verify' && (
                      <div className="mt-3 flex flex-wrap gap-2">
                        {['apex', 'tradeify', 'tradeday', 'topstep', 'myfundedfutures'].map((slug) => (
                          <Link
                            key={slug}
                            href={`/firms/${slug}`}
                            className="text-xs text-neutral-600 hover:text-neutral-400 bg-neutral-800 rounded px-2 py-1 transition-colors"
                          >
                            Check {slug} →
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            )
          })
        )}
      </div>

      {/* Firm-specific notes */}
      <div className="border-t border-neutral-800 pt-10 mb-10">
        <h2 className="text-xl font-bold text-neutral-100 mb-2">
          Known firm-specific restrictions
        </h2>
        <p className="text-sm text-neutral-400 mb-5 leading-relaxed">
          Some firms have publicly documented restrictions beyond standard OFAC compliance.
          These are general patterns — verify current policy directly with each firm.
        </p>
        <div className="space-y-3">
          {[
            {
              firmName: 'All reviewed firms',
              note: 'OFAC-sanctioned countries (Iran, North Korea, Cuba, Syria, and others) are universally ineligible. US regulations prohibit any financial transactions with OFAC-designated entities regardless of firm policy.',
              severity: 'ineligible' as EligibilityStatus,
            },
            {
              firmName: 'Most US-headquartered firms',
              note: 'Russia and Belarus face broad restrictions at US-based firms following 2022 sanctions. Some firms may still accept traders from these countries depending on their corporate structure — verify individually.',
              severity: 'restricted' as EligibilityStatus,
            },
            {
              firmName: 'EU-regulated firms',
              note: 'Some prop firms that operate under EU jurisdiction (rather than US) face MiFID II restrictions that affect EU retail traders differently. Firms reviewed here are primarily US-based — EU residents can generally participate, but specific products/account structures may be restricted.',
              severity: 'verify' as EligibilityStatus,
            },
            {
              firmName: 'Payout method availability',
              note: 'Even where trading is permitted, payout method access varies by country. Bank wire may be unavailable; crypto (USDC/USDT) is typically the most universally accessible payout method for traders in regions with limited banking integration.',
              severity: 'verify' as EligibilityStatus,
            },
          ].map((item, i) => {
            const cfg = statusConfig[item.severity]
            return (
              <div
                key={i}
                className={clsx('rounded-xl border p-4', cfg.bg, cfg.border)}
              >
                <div className={clsx('text-xs font-semibold mb-1', cfg.color)}>{item.firmName}</div>
                <p className="text-xs text-neutral-400 leading-relaxed">{item.note}</p>
              </div>
            )
          })}
        </div>
      </div>

      {/* How to verify */}
      <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-5">
        <h3 className="font-semibold text-neutral-200 mb-3">How to verify your eligibility</h3>
        <div className="space-y-2">
          {[
            'Check the firm\'s FAQ or Terms of Service for an eligible countries list',
            'Contact the firm\'s support team directly with your specific country',
            'Ask specifically about payout method availability in your country — not just account opening',
            'Check community forums (Reddit r/PropTrading, Discord servers) for reports from traders in your region',
            'Never assume: pay the eval fee only after confirming eligibility with the firm',
          ].map((step, i) => (
            <div key={i} className="flex items-start gap-2 text-xs text-neutral-400">
              <span className="font-mono text-neutral-600 flex-shrink-0">{i + 1}.</span>
              {step}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
