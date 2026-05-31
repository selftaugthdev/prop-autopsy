import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { categories, getCategoryBySlug, getAllCategorySlugs } from '@/lib/categories'
import FirmStatusBadge from '@/components/FirmStatusBadge'
import { ChevronRight, CheckCircle2 } from 'lucide-react'
import { getDrawdownLabel, getNewsTradingLabel } from '@/lib/firms'
import clsx from 'clsx'

export async function generateStaticParams() {
  return getAllCategorySlugs().map((category) => ({ category }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>
}): Promise<Metadata> {
  const { category } = await params
  const cat = getCategoryBySlug(category)
  if (!cat) return {}
  return { title: cat.title, description: cat.seoDescription }
}

export default async function BestCategoryPage({
  params,
}: {
  params: Promise<{ category: string }>
}) {
  const { category } = await params
  const cat = getCategoryBySlug(category)
  if (!cat) notFound()

  const ranked = cat.rankFirms()

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-xs text-neutral-600 mb-8">
        <Link href="/best" className="hover:text-neutral-400 transition-colors">Best Firms</Link>
        <ChevronRight size={12} />
        <span className="text-neutral-400">{cat.shortTitle}</span>
      </nav>

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-black text-neutral-100 mb-4 leading-tight">
          {cat.title}
        </h1>
        <p className="text-neutral-400 leading-relaxed text-sm max-w-2xl">{cat.intro}</p>
      </div>

      {/* Ranking criteria */}
      <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-5 mb-8">
        <h2 className="text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-3">
          Ranking criteria
        </h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {cat.criteria.map((c) => (
            <div key={c.label} className="flex items-start gap-2">
              <CheckCircle2 size={14} className="text-green-400 mt-0.5 flex-shrink-0" />
              <div>
                <div className="text-xs font-medium text-neutral-300">{c.label}</div>
                <div className="text-xs text-neutral-600 leading-relaxed">{c.explanation}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Ranked list */}
      <div className="space-y-4 mb-10">
        {ranked.map((r, i) => (
          <div
            key={r.firm.slug}
            className={clsx(
              'bg-neutral-900 border rounded-xl p-5',
              i === 0 ? 'border-amber-500/40' : 'border-neutral-800'
            )}
          >
            <div className="flex items-start gap-4">
              {/* Rank */}
              <div className="flex-shrink-0 text-center">
                <div
                  className={clsx(
                    'text-2xl font-black font-mono',
                    i === 0 ? 'text-amber-400' : i === 1 ? 'text-neutral-400' : 'text-neutral-600'
                  )}
                >
                  #{i + 1}
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-bold text-neutral-100">{r.firm.name}</h3>
                      <FirmStatusBadge status={r.firm.status} />
                    </div>
                    <p className="text-xs text-green-400 font-medium">{r.highlight}</p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <div className="font-mono font-bold text-amber-400">{r.firm.overallScore}</div>
                    <div className="text-xs text-neutral-600">/10</div>
                  </div>
                </div>

                <p className="text-xs text-neutral-400 leading-relaxed mb-3">{r.firm.tagline}</p>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {[
                    {
                      label: '50K Price',
                      value: `$${r.firm.price50k}${r.firm.feeModel === 'subscription' ? '/mo' : ''}`,
                      mono: true,
                    },
                    {
                      label: 'Drawdown',
                      value: getDrawdownLabel(r.firm.drawdownType),
                      highlight:
                        r.firm.drawdownType === 'intraday-trailing'
                          ? 'text-red-400'
                          : r.firm.drawdownType === 'EOD-trailing'
                          ? 'text-amber-400'
                          : 'text-green-400',
                    },
                    {
                      label: 'Consistency',
                      value: r.firm.hasConsistencyRule ? 'Yes' : 'None',
                      highlight: r.firm.hasConsistencyRule ? 'text-red-400' : 'text-green-400',
                    },
                    {
                      label: 'News Trading',
                      value: getNewsTradingLabel(r.firm.newsTrading),
                      highlight:
                        r.firm.newsTrading === 'allowed'
                          ? 'text-green-400'
                          : r.firm.newsTrading === 'restricted'
                          ? 'text-amber-400'
                          : 'text-red-400',
                    },
                  ].map((s) => (
                    <div key={s.label} className="bg-neutral-950/50 rounded p-2">
                      <div className="text-xs text-neutral-600 mb-0.5">{s.label}</div>
                      <div
                        className={clsx(
                          'text-xs font-medium',
                          s.mono && 'font-mono',
                          s.highlight ?? 'text-neutral-300'
                        )}
                      >
                        {s.value}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-3 flex gap-3">
                  <Link
                    href={`/firms/${r.firm.slug}`}
                    className="text-xs text-red-500 hover:text-red-400 font-medium flex items-center gap-1 transition-colors"
                  >
                    Read full autopsy <ChevronRight size={11} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Other categories */}
      <div className="border-t border-neutral-800 pt-8">
        <h3 className="text-sm font-semibold text-neutral-400 mb-4">Other rankings</h3>
        <div className="grid sm:grid-cols-3 gap-3">
          {categories
            .filter((c) => c.slug !== cat.slug)
            .map((c) => (
              <Link
                key={c.slug}
                href={`/best/${c.slug}`}
                className="group bg-neutral-900 border border-neutral-800 rounded-lg p-4 hover:border-neutral-700 transition-colors"
              >
                <div className="text-sm font-medium text-neutral-200 group-hover:text-white transition-colors">
                  {c.shortTitle}
                </div>
              </Link>
            ))}
        </div>
      </div>
    </div>
  )
}
