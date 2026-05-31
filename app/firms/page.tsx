import type { Metadata } from 'next'
import { firms } from '@/lib/firms'
import FirmCard from '@/components/FirmCard'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Futures Prop Firm Reviews',
  description:
    'Forensic reviews of futures prop firms. Failure analysis, true cost modeling, and macro-aware firm fit for NQ/MNQ traders.',
}

export default function FirmsPage() {
  const sortedFirms = [...firms].sort((a, b) => b.overallScore - a.overallScore)

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
      {/* Header */}
      <div className="mb-10">
        <div className="flex items-center gap-2 mb-3">
          <span className="font-mono text-xs text-red-500 bg-red-500/10 border border-red-500/20 rounded-full px-3 py-1">
            {firms.length} FIRMS REVIEWED
          </span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-neutral-100 mb-4">
          Futures Prop Firm Autopsies
        </h1>
        <p className="text-neutral-400 max-w-2xl leading-relaxed">
          Each review covers pricing and true cost, drawdown rules with failure scenarios,
          consistency rules in practice, payout experience, and macro/volatility fit.
          Written by a trader who has actually used these firms.
        </p>
        <div className="mt-4 flex items-center gap-4">
          <Link
            href="/compare"
            className="text-sm text-neutral-400 hover:text-neutral-200 flex items-center gap-1 transition-colors"
          >
            Compare all firms side-by-side <ArrowRight size={14} />
          </Link>
          <span className="text-neutral-700">·</span>
          <Link
            href="/calculator"
            className="text-sm text-neutral-400 hover:text-neutral-200 flex items-center gap-1 transition-colors"
          >
            True cost calculator <ArrowRight size={14} />
          </Link>
        </div>
      </div>

      {/* Ranking note */}
      <div className="flex items-center gap-2 mb-5 text-xs text-neutral-600">
        <span>Sorted by review score (highest first)</span>
        <span>·</span>
        <span>Score reflects rule quality, payout reliability, and value — not affiliate revenue</span>
      </div>

      {/* Firm grid */}
      <div className="grid sm:grid-cols-2 gap-4">
        {sortedFirms.map((firm) => (
          <FirmCard key={firm.slug} firm={firm} showScore />
        ))}
      </div>

      {/* Methodology note */}
      <div className="mt-12 bg-neutral-900 border border-neutral-800 rounded-xl p-5">
        <h3 className="font-semibold text-neutral-200 mb-2">Review methodology</h3>
        <p className="text-sm text-neutral-400 leading-relaxed">
          Every review is based on direct trading experience with the firm or thorough testing of
          their simulator, supplemented by documented community payout reports and rule analysis.
          Scores are assigned independently of affiliate relationships — having an affiliate
          arrangement with a firm does not improve its score. See the{' '}
          <Link href="/about" className="text-neutral-300 hover:text-white underline">
            Transparency page
          </Link>{' '}
          for the full review methodology and all disclosed affiliate relationships.
        </p>
      </div>
    </div>
  )
}
