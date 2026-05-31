import type { Metadata } from 'next'
import ComparisonTable from '@/components/ComparisonTable'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Compare Futures Prop Firms',
  description:
    'Side-by-side comparison of futures prop firms. Filter by drawdown type, fee model, consistency rule, news trading policy, and more.',
}

export default function ComparePage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-black text-neutral-100 mb-3">
          Prop Firm Comparison
        </h1>
        <p className="text-neutral-400 max-w-2xl leading-relaxed text-sm">
          Filter and sort all reviewed firms. Click column headers to sort. Click{' '}
          <em>Autopsy</em> to read the full forensic review for each firm.
        </p>
        <div className="mt-3 flex items-center gap-4 text-sm">
          <Link
            href="/calculator"
            className="text-neutral-500 hover:text-neutral-300 flex items-center gap-1 transition-colors"
          >
            True cost calculator <ArrowRight size={14} />
          </Link>
          <span className="text-neutral-700">·</span>
          <Link
            href="/about"
            className="text-neutral-500 hover:text-neutral-300 flex items-center gap-1 transition-colors"
          >
            Review methodology <ArrowRight size={14} />
          </Link>
        </div>
      </div>

      <ComparisonTable />

      {/* Legend */}
      <div className="mt-8 bg-neutral-900 border border-neutral-800 rounded-xl p-4">
        <h3 className="text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-3">
          Color Legend
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <div>
            <div className="text-neutral-500 mb-1 font-medium">Drawdown Type</div>
            <div className="space-y-1">
              <div className="text-green-400">Static — floor never moves</div>
              <div className="text-amber-400">EOD Trailing — moves at close</div>
              <div className="text-red-400">Intraday Trailing — moves in realtime</div>
            </div>
          </div>
          <div>
            <div className="text-neutral-500 mb-1 font-medium">Consistency Rule</div>
            <div className="space-y-1">
              <div className="text-green-400">None — no restriction</div>
              <div className="text-red-400">Yes — has a rule (review details)</div>
            </div>
          </div>
          <div>
            <div className="text-neutral-500 mb-1 font-medium">News Trading</div>
            <div className="space-y-1">
              <div className="text-green-400">Allowed — fully permitted</div>
              <div className="text-amber-400">Restricted — blackout windows</div>
              <div className="text-red-400">Prohibited — cannot trade news</div>
            </div>
          </div>
          <div>
            <div className="text-neutral-500 mb-1 font-medium">Score</div>
            <div className="space-y-1">
              <div className="text-amber-400">
                Score reflects rule quality, payout reliability, and value — not affiliate revenue.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
