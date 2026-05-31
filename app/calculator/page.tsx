import type { Metadata } from 'next'
import TrueCostCalculator from '@/components/TrueCostCalculator'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Futures Prop Firm True Cost Calculator',
  description:
    'Calculate the real cost of prop firm evaluations. Model expected attempts, resets, and break-even analysis before you start trading.',
}

export default function CalculatorPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
      {/* Header */}
      <div className="mb-10">
        <div className="inline-flex items-center gap-2 font-mono text-xs text-red-500 bg-red-500/10 border border-red-500/20 rounded-full px-3 py-1 mb-4">
          TRUE COST CALCULATOR
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-neutral-100 mb-4">
          What will this actually cost you?
        </h1>
        <p className="text-neutral-400 max-w-2xl leading-relaxed text-sm">
          The eval fee isn&apos;t the cost. The cost is the expected number of attempts times the
          fee. Model your realistic path to funded — including resets — to understand total
          investment before you start.
        </p>
        <div className="mt-3 flex items-center gap-4 text-sm">
          <Link
            href="/compare"
            className="text-neutral-500 hover:text-neutral-300 flex items-center gap-1 transition-colors"
          >
            Compare firm rules <ArrowRight size={14} />
          </Link>
          <span className="text-neutral-700">·</span>
          <Link
            href="/blog/true-cost-prop-firm-evaluations"
            className="text-neutral-500 hover:text-neutral-300 flex items-center gap-1 transition-colors"
          >
            Read the true cost analysis <ArrowRight size={14} />
          </Link>
        </div>
      </div>

      <TrueCostCalculator />

      {/* Context note */}
      <div className="mt-10 bg-neutral-900 border border-neutral-800 rounded-xl p-5">
        <h3 className="text-sm font-semibold text-neutral-300 mb-2">
          Why the pass rate matters more than the fee
        </h3>
        <p className="text-sm text-neutral-500 leading-relaxed mb-3">
          Industry estimates suggest realistic pass rates of 5–15% for most retail futures traders.
          That means the median trader pays for 7–20 evaluations before funding. At Apex&apos;s $167
          full-price, that&apos;s $1,169–$3,340 before a single funded payout.
        </p>
        <p className="text-sm text-neutral-500 leading-relaxed">
          But pass rate isn&apos;t just about your skill — it&apos;s about rule fit. If your strategy
          concentrates P&L around macro events and you&apos;re evaluating at a firm with a
          consistency rule, your personal pass rate at that firm may be far lower than your actual
          trading skill would suggest. Rule fit is part of cost modeling.
        </p>
      </div>

      {/* Disclaimer */}
      <p className="mt-6 text-xs text-neutral-700 leading-relaxed">
        This calculator is for illustrative purposes only. Actual costs depend on individual trading
        performance, which varies widely. Past evaluation performance is not indicative of future
        results. Futures trading involves substantial risk of loss.
      </p>
    </div>
  )
}
