import type { Metadata } from 'next'
import Link from 'next/link'
import { categories } from '@/lib/categories'
import { ChevronRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Best Futures Prop Firms — Ranked by Category',
  description:
    'Futures prop firms ranked for specific trader types: beginners, NQ/MNQ traders, no-consistency-rule, and cheapest true cost.',
}

export default function BestPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
      <div className="mb-10">
        <h1 className="text-3xl sm:text-4xl font-black text-neutral-100 mb-3">
          Best Futures Prop Firms by Category
        </h1>
        <p className="text-neutral-400 max-w-2xl leading-relaxed text-sm">
          The best firm depends on your strategy. These rankings score firms against specific
          trader profiles — not a single generic leaderboard.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        {categories.map((cat) => {
          const ranked = cat.rankFirms()
          const top3 = ranked.slice(0, 3)
          return (
            <Link
              key={cat.slug}
              href={`/best/${cat.slug}`}
              className="group bg-neutral-900 border border-neutral-800 rounded-xl p-5 hover:border-neutral-700 transition-all"
            >
              <h2 className="font-bold text-neutral-100 mb-2 group-hover:text-white transition-colors leading-snug">
                {cat.shortTitle}
              </h2>
              <p className="text-xs text-neutral-500 leading-relaxed mb-4">
                {cat.seoDescription}
              </p>
              <div className="space-y-1.5 mb-4">
                {top3.map((r, i) => (
                  <div key={r.firm.slug} className="flex items-center gap-2">
                    <span className="font-mono text-xs text-neutral-600 w-4">#{i + 1}</span>
                    <span className="text-sm text-neutral-300">{r.firm.name}</span>
                    <span className="text-xs font-mono text-amber-400 ml-auto">
                      {r.firm.overallScore}
                    </span>
                  </div>
                ))}
              </div>
              <span className="text-xs text-neutral-600 group-hover:text-red-500 transition-colors flex items-center gap-0.5">
                See full ranking <ChevronRight size={12} />
              </span>
            </Link>
          )
        })}
      </div>

      <div className="mt-10 bg-neutral-900 border border-neutral-800 rounded-xl p-5 text-sm text-neutral-400">
        <p>
          Not sure which category fits you?{' '}
          <Link href="/quiz" className="text-neutral-200 hover:text-white underline">
            Try the Firm Finder quiz
          </Link>{' '}
          — answer 5 questions and get a personalized recommendation.
        </p>
      </div>
    </div>
  )
}
