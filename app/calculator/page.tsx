'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import TrueCostCalculator from '@/components/TrueCostCalculator'
import NQRiskCalculator from '@/components/NQRiskCalculator'
import ConsistencyCalculator from '@/components/ConsistencyCalculator'
import ProfitSplitConverter from '@/components/ProfitSplitConverter'
import clsx from 'clsx'

const tabs = [
  {
    id: 'truecost',
    label: 'True Cost',
    description: 'Total spend before funded',
  },
  {
    id: 'nqrisk',
    label: 'NQ/MNQ Position Size',
    description: 'Max contracts by drawdown rules',
  },
  {
    id: 'consistency',
    label: 'Consistency Rule',
    description: 'Will your biggest day fail the 30% cap?',
  },
  {
    id: 'splitter',
    label: 'Profit Split',
    description: 'Net take-home after fees & tax',
  },
]

export default function CalculatorPage() {
  const [activeTab, setActiveTab] = useState('truecost')

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
      {/* Header */}
      <div className="mb-8">
        <div className="inline-flex items-center gap-2 font-mono text-xs text-red-500 bg-red-500/10 border border-red-500/20 rounded-full px-3 py-1 mb-4">
          TOOLS
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-neutral-100 mb-3">Calculators</h1>
        <p className="text-neutral-400 text-sm leading-relaxed max-w-2xl">
          Three calculators built for futures prop traders. True cost modeling, position sizing
          within firm drawdown rules, and consistency rule compliance checking.
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-4 text-sm">
          <Link href="/compare" className="text-neutral-500 hover:text-neutral-300 flex items-center gap-1 transition-colors">
            Compare firm rules <ArrowRight size={14} />
          </Link>
          <span className="text-neutral-700">·</span>
          <Link href="/quiz" className="text-neutral-500 hover:text-neutral-300 flex items-center gap-1 transition-colors">
            Find your firm <ArrowRight size={14} />
          </Link>
          <span className="text-neutral-700">·</span>
          <Link href="/gex-converter" className="text-neutral-500 hover:text-neutral-300 flex items-center gap-1 transition-colors">
            GEX level converter <ArrowRight size={14} />
          </Link>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-neutral-900 border border-neutral-800 rounded-xl p-1 mb-8 overflow-x-auto">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={clsx(
              'flex-1 px-4 py-2.5 rounded-lg text-sm font-medium transition-all text-left whitespace-nowrap',
              activeTab === tab.id
                ? 'bg-neutral-800 text-neutral-100'
                : 'text-neutral-500 hover:text-neutral-300'
            )}
          >
            <div className="font-semibold">{tab.label}</div>
            <div className="text-xs font-normal text-neutral-600 mt-0.5 hidden sm:block">
              {tab.description}
            </div>
          </button>
        ))}
      </div>

      {/* Tab content */}
      {activeTab === 'truecost' && (
        <div>
          <div className="mb-6">
            <h2 className="text-xl font-bold text-neutral-100 mb-2">True Cost Calculator</h2>
            <p className="text-sm text-neutral-400 leading-relaxed max-w-2xl">
              The eval fee isn&apos;t the cost. Model expected attempts and resets to understand
              total investment before you start.
            </p>
          </div>
          <TrueCostCalculator />
          <div className="mt-8 bg-neutral-900 border border-neutral-800 rounded-xl p-5">
            <h3 className="text-sm font-semibold text-neutral-300 mb-2">
              Why pass rate matters more than the fee
            </h3>
            <p className="text-sm text-neutral-500 leading-relaxed">
              Industry estimates suggest realistic pass rates of 5–15% for most retail futures
              traders. At Apex&apos;s $167, that&apos;s $1,169–$3,340 before a single funded payout.
              Rule fit directly affects your personal pass rate — a strategy incompatible with a
              firm&apos;s rules lowers your pass rate dramatically regardless of skill.
            </p>
          </div>
        </div>
      )}

      {activeTab === 'nqrisk' && (
        <div>
          <div className="mb-6">
            <h2 className="text-xl font-bold text-neutral-100 mb-2">NQ / MNQ Position Sizing</h2>
            <p className="text-sm text-neutral-400 leading-relaxed max-w-2xl">
              How many contracts can you trade without a single stop-out breaching your firm&apos;s
              drawdown or daily loss limit? Set your stop, pick your firm, get the maximum.
            </p>
          </div>
          <NQRiskCalculator />
        </div>
      )}

      {activeTab === 'consistency' && (
        <div>
          <div className="mb-6">
            <h2 className="text-xl font-bold text-neutral-100 mb-2">Consistency Rule Checker</h2>
            <p className="text-sm text-neutral-400 leading-relaxed max-w-2xl">
              Enter your biggest day and total profits so far. Instantly see whether you&apos;re
              within the consistency cap — and how much more you need to earn if you&apos;re not.
            </p>
          </div>
          <ConsistencyCalculator />
        </div>
      )}

      {activeTab === 'splitter' && (
        <div>
          <div className="mb-6">
            <h2 className="text-xl font-bold text-neutral-100 mb-2">Profit Split Converter</h2>
            <p className="text-sm text-neutral-400 leading-relaxed max-w-2xl">
              Enter your gross funded profit, split percentage, payout method, and tax situation.
              See your real net take-home — and how much you need to earn to hit a target net amount.
            </p>
          </div>
          <ProfitSplitConverter />
        </div>
      )}

      <p className="mt-8 text-xs text-neutral-700 leading-relaxed">
        All calculators are for illustrative purposes only. Actual results depend on individual
        trading performance. Futures trading involves substantial risk of loss.
      </p>
    </div>
  )
}
