'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ChevronUp, ChevronDown, ExternalLink } from 'lucide-react'
import { firms, getDrawdownLabel, getNewsTradingLabel, getFundingTypeLabel } from '@/lib/firms'
import FirmStatusBadge from './FirmStatusBadge'
import type { Firm } from '@/lib/types'
import clsx from 'clsx'

type SortField = 'name' | 'price50k' | 'overallScore' | 'profitSplit' | 'drawdownAmount'
type SortDir = 'asc' | 'desc'

const filterDefaults = {
  drawdownType: 'all',
  feeModel: 'all',
  consistencyRule: 'all',
  newsTrading: 'all',
  affiliateProgram: 'all',
  weekendHolds: 'all',
  fundingType: 'all',
}

export default function ComparisonTable() {
  const [filters, setFilters] = useState(filterDefaults)
  const [sortField, setSortField] = useState<SortField>('overallScore')
  const [sortDir, setSortDir] = useState<SortDir>('desc')

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDir(sortDir === 'asc' ? 'desc' : 'asc')
    } else {
      setSortField(field)
      setSortDir('desc')
    }
  }

  const filtered = firms
    .filter((f) => {
      if (filters.drawdownType !== 'all' && f.drawdownType !== filters.drawdownType) return false
      if (filters.feeModel !== 'all' && f.feeModel !== filters.feeModel) return false
      if (filters.consistencyRule === 'yes' && !f.hasConsistencyRule) return false
      if (filters.consistencyRule === 'no' && f.hasConsistencyRule) return false
      if (filters.newsTrading !== 'all' && f.newsTrading !== filters.newsTrading) return false
      if (filters.affiliateProgram === 'yes' && !f.hasAffiliateProgram) return false
      if (filters.affiliateProgram === 'no' && f.hasAffiliateProgram) return false
      if (filters.weekendHolds === 'yes' && !f.holdOverWeekend) return false
      if (filters.weekendHolds === 'no' && f.holdOverWeekend) return false
      if (filters.fundingType !== 'all' && f.fundingType !== filters.fundingType) return false
      return true
    })
    .sort((a, b) => {
      const va = a[sortField as keyof Firm] as number | string
      const vb = b[sortField as keyof Firm] as number | string
      const mult = sortDir === 'asc' ? 1 : -1
      if (typeof va === 'number' && typeof vb === 'number') return (va - vb) * mult
      return String(va).localeCompare(String(vb)) * mult
    })

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) return <span className="text-neutral-700 ml-1">↕</span>
    return sortDir === 'asc' ? (
      <ChevronUp size={12} className="inline ml-1 text-red-400" />
    ) : (
      <ChevronDown size={12} className="inline ml-1 text-red-400" />
    )
  }

  const FilterSelect = ({
    label,
    field,
    options,
  }: {
    label: string
    field: keyof typeof filterDefaults
    options: { value: string; label: string }[]
  }) => (
    <div>
      <label className="block text-xs text-neutral-500 mb-1">{label}</label>
      <select
        value={filters[field]}
        onChange={(e) => setFilters((f) => ({ ...f, [field]: e.target.value }))}
        className="w-full bg-neutral-800 border border-neutral-700 rounded px-2 py-1.5 text-xs text-neutral-200 focus:outline-none focus:border-neutral-600"
      >
        <option value="all">All</option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </div>
  )

  return (
    <div>
      {/* Filters */}
      <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-4 mb-6">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold text-neutral-300">Filter</h3>
          <button
            onClick={() => setFilters(filterDefaults)}
            className="text-xs text-neutral-500 hover:text-neutral-300 transition-colors"
          >
            Reset
          </button>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3">
          <FilterSelect
            label="Drawdown Type"
            field="drawdownType"
            options={[
              { value: 'EOD-trailing', label: 'EOD Trailing' },
              { value: 'intraday-trailing', label: 'Intraday Trailing' },
              { value: 'static', label: 'Static' },
            ]}
          />
          <FilterSelect
            label="Fee Model"
            field="feeModel"
            options={[
              { value: 'one-time', label: 'One-time' },
              { value: 'subscription', label: 'Subscription' },
            ]}
          />
          <FilterSelect
            label="Consistency Rule"
            field="consistencyRule"
            options={[
              { value: 'no', label: 'None' },
              { value: 'yes', label: 'Has Rule' },
            ]}
          />
          <FilterSelect
            label="News Trading"
            field="newsTrading"
            options={[
              { value: 'allowed', label: 'Allowed' },
              { value: 'restricted', label: 'Restricted' },
              { value: 'prohibited', label: 'Prohibited' },
            ]}
          />
          <FilterSelect
            label="Weekend Holds"
            field="weekendHolds"
            options={[
              { value: 'yes', label: 'Allowed' },
              { value: 'no', label: 'Not Allowed' },
            ]}
          />
          <FilterSelect
            label="Affiliate Program"
            field="affiliateProgram"
            options={[
              { value: 'yes', label: 'Has Program' },
              { value: 'no', label: 'No Program' },
            ]}
          />
          <FilterSelect
            label="Funding Type"
            field="fundingType"
            options={[
              { value: 'sim', label: 'Sim-Funded' },
              { value: 'live', label: 'Live-Funded' },
            ]}
          />
        </div>
      </div>

      <p className="text-xs text-neutral-600 mb-3">
        Showing {filtered.length} of {firms.length} firms
      </p>

      {/* Table wrapper */}
      <div className="rounded-xl border border-neutral-800 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-neutral-800 bg-neutral-900/80">
                <th
                  className="text-left px-4 py-3 font-semibold text-neutral-400 text-xs uppercase tracking-wider cursor-pointer hover:text-neutral-200 whitespace-nowrap"
                  onClick={() => handleSort('name')}
                >
                  Firm <SortIcon field="name" />
                </th>
                <th
                  className="text-left px-4 py-3 font-semibold text-neutral-400 text-xs uppercase tracking-wider cursor-pointer hover:text-neutral-200 whitespace-nowrap"
                  onClick={() => handleSort('price50k')}
                >
                  50K Price <SortIcon field="price50k" />
                </th>
                <th className="text-left px-4 py-3 font-semibold text-neutral-400 text-xs uppercase tracking-wider whitespace-nowrap">
                  Drawdown
                </th>
                <th className="text-left px-4 py-3 font-semibold text-neutral-400 text-xs uppercase tracking-wider whitespace-nowrap">
                  Consistency
                </th>
                <th
                  className="text-left px-4 py-3 font-semibold text-neutral-400 text-xs uppercase tracking-wider cursor-pointer hover:text-neutral-200 whitespace-nowrap"
                  onClick={() => handleSort('profitSplit')}
                >
                  Split <SortIcon field="profitSplit" />
                </th>
                <th className="text-left px-4 py-3 font-semibold text-neutral-400 text-xs uppercase tracking-wider whitespace-nowrap">
                  News Trading
                </th>
                <th className="text-left px-4 py-3 font-semibold text-neutral-400 text-xs uppercase tracking-wider whitespace-nowrap">
                  Payout Speed
                </th>
                <th className="text-left px-4 py-3 font-semibold text-neutral-400 text-xs uppercase tracking-wider whitespace-nowrap">
                  Funding
                </th>
                <th className="text-left px-4 py-3 font-semibold text-neutral-400 text-xs uppercase tracking-wider whitespace-nowrap">
                  Status
                </th>
                <th
                  className="text-left px-4 py-3 font-semibold text-neutral-400 text-xs uppercase tracking-wider cursor-pointer hover:text-neutral-200 whitespace-nowrap"
                  onClick={() => handleSort('overallScore')}
                >
                  Score <SortIcon field="overallScore" />
                </th>
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={11} className="px-4 py-10 text-center text-neutral-500 text-sm">
                    No firms match the current filters.
                  </td>
                </tr>
              ) : (
                filtered.map((firm, i) => (
                  <tr
                    key={firm.slug}
                    className={clsx(
                      'border-b border-neutral-800/50 hover:bg-neutral-900/50 transition-colors',
                      i === filtered.length - 1 && 'border-b-0'
                    )}
                  >
                    <td className="px-4 py-4">
                      <div className="font-medium text-neutral-100 whitespace-nowrap">
                        {firm.name}
                      </div>
                      <div className="text-xs text-neutral-600 font-mono">#{firm.reportNumber}</div>
                    </td>
                    <td className="px-4 py-4 font-mono text-neutral-200 whitespace-nowrap">
                      ${firm.price50k}
                      {firm.feeModel === 'subscription' && (
                        <span className="text-xs text-neutral-500 font-sans">/mo</span>
                      )}
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap">
                      <span
                        className={clsx(
                          'text-xs font-medium',
                          firm.drawdownType === 'intraday-trailing'
                            ? 'text-red-400'
                            : firm.drawdownType === 'EOD-trailing'
                            ? 'text-amber-400'
                            : 'text-green-400'
                        )}
                      >
                        {getDrawdownLabel(firm.drawdownType)}
                      </span>
                      <div className="text-xs text-neutral-600 font-mono">
                        ${firm.drawdownAmount.toLocaleString()}
                      </div>
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap">
                      <span
                        className={clsx(
                          'text-xs font-medium',
                          firm.hasConsistencyRule ? 'text-red-400' : 'text-green-400'
                        )}
                      >
                        {firm.hasConsistencyRule ? 'Yes' : 'None'}
                      </span>
                    </td>
                    <td className="px-4 py-4 font-mono text-neutral-200 whitespace-nowrap">
                      {firm.profitSplit}%
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap">
                      <span
                        className={clsx(
                          'text-xs font-medium',
                          firm.newsTrading === 'allowed'
                            ? 'text-green-400'
                            : firm.newsTrading === 'restricted'
                            ? 'text-amber-400'
                            : 'text-red-400'
                        )}
                      >
                        {getNewsTradingLabel(firm.newsTrading)}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-xs text-neutral-400 whitespace-nowrap">
                      {firm.payoutSpeed}
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap">
                      <span className={clsx(
                        'text-xs font-medium',
                        firm.fundingType === 'sim' ? 'text-blue-400' : 'text-purple-400'
                      )}>
                        {getFundingTypeLabel(firm.fundingType)}
                      </span>
                    </td>
                    <td className="px-4 py-4">
                      <FirmStatusBadge status={firm.status} />
                    </td>
                    <td className="px-4 py-4">
                      <span className="font-mono font-bold text-amber-400">
                        {firm.overallScore}
                      </span>
                      <span className="text-xs text-neutral-600">/10</span>
                    </td>
                    <td className="px-4 py-4">
                      <Link
                        href={`/firms/${firm.slug}`}
                        className="text-xs text-neutral-500 hover:text-red-400 transition-colors flex items-center gap-1 whitespace-nowrap"
                      >
                        Autopsy <ExternalLink size={10} />
                      </Link>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
