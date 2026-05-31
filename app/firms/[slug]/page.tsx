import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { firms, getFirmBySlug, getAllSlugs, getDrawdownLabel, getNewsTradingLabel } from '@/lib/firms'
import FirmStatusBadge from '@/components/FirmStatusBadge'
import AffiliateDisclosure from '@/components/AffiliateDisclosure'
import { CheckCircle2, XCircle, AlertTriangle, Calendar, ChevronRight, Star } from 'lucide-react'
import clsx from 'clsx'

export async function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const firm = getFirmBySlug(slug)
  if (!firm) return {}
  return {
    title: `${firm.name} Review — Forensic Analysis`,
    description: firm.verdict.slice(0, 160),
  }
}

function Section({
  number,
  title,
  children,
}: {
  number: string
  title: string
  children: React.ReactNode
}) {
  return (
    <div className="border border-neutral-800 rounded-xl overflow-hidden">
      <div className="flex items-center gap-3 px-5 py-3.5 border-b border-neutral-800 bg-neutral-900/60">
        <span className="font-mono text-xs text-red-500 font-bold">{number}</span>
        <h3 className="font-semibold text-neutral-200 text-sm uppercase tracking-wide">{title}</h3>
      </div>
      <div className="p-5 text-sm text-neutral-400 leading-relaxed">{children}</div>
    </div>
  )
}

export default async function FirmReviewPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const firm = getFirmBySlug(slug)
  if (!firm) notFound()

  const otherFirms = firms.filter((f) => f.slug !== firm.slug).slice(0, 3)

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-xs text-neutral-600 mb-8">
        <Link href="/firms" className="hover:text-neutral-400 transition-colors">
          Firms
        </Link>
        <ChevronRight size={12} />
        <span className="text-neutral-400">{firm.name}</span>
      </nav>

      {/* Report header */}
      <div className="border border-neutral-800 rounded-xl bg-neutral-900/30 p-6 mb-8">
        <div className="flex items-start justify-between mb-1">
          <span className="font-mono text-xs text-neutral-600 tracking-widest uppercase">
            Autopsy Report #{firm.reportNumber}
          </span>
          <FirmStatusBadge status={firm.status} size="md" />
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-neutral-100 mt-2 mb-1">
          {firm.name}
        </h1>
        <p className="text-neutral-400 text-sm mb-4">{firm.tagline}</p>
        <div className="flex items-center gap-4 text-xs text-neutral-600">
          <span className="flex items-center gap-1.5">
            <Calendar size={12} />
            Last verified:{' '}
            {new Date(firm.lastVerified).toLocaleDateString('en-US', {
              month: 'long',
              year: 'numeric',
            })}
          </span>
          <span>
            Trustpilot:{' '}
            <span className="text-neutral-400">
              {firm.trustpilotScore}/5 ({firm.trustpilotReviewCount.toLocaleString()} reviews)
            </span>
          </span>
        </div>
      </div>

      {/* Verdict box */}
      <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-6 mb-8">
        <div className="flex items-start justify-between mb-4">
          <div>
            <div className="text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-1">
              Verdict
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-5xl font-black font-mono text-amber-400">
                {firm.overallScore}
              </span>
              <span className="text-neutral-600 text-lg">/10</span>
              <div className="flex gap-0.5 ml-1">
                {Array.from({ length: 10 }).map((_, i) => (
                  <Star
                    key={i}
                    size={12}
                    className={
                      i < Math.floor(firm.overallScore)
                        ? 'text-amber-400 fill-amber-400'
                        : 'text-neutral-800'
                    }
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
        <p className="text-neutral-300 leading-relaxed mb-5 text-sm">{firm.verdict}</p>
        <div className="grid sm:grid-cols-2 gap-5 pt-4 border-t border-neutral-800">
          <div>
            <div className="text-xs font-semibold text-green-400 uppercase tracking-wider mb-2">
              Pros
            </div>
            <ul className="space-y-1.5">
              {firm.pros.map((pro, i) => (
                <li key={i} className="flex items-start gap-2 text-xs text-neutral-300">
                  <CheckCircle2
                    size={13}
                    className="text-green-400 mt-0.5 flex-shrink-0"
                  />
                  {pro}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <div className="text-xs font-semibold text-red-400 uppercase tracking-wider mb-2">
              Cons
            </div>
            <ul className="space-y-1.5">
              {firm.cons.map((con, i) => (
                <li key={i} className="flex items-start gap-2 text-xs text-neutral-300">
                  <XCircle size={13} className="text-red-400 mt-0.5 flex-shrink-0" />
                  {con}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Quick stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
        {[
          { label: 'Eval Type', value: firm.evalType.replace('-', ' '), mono: false },
          { label: 'Fee Model', value: firm.feeModel === 'one-time' ? 'One-time' : 'Subscription', mono: false },
          {
            label: '50K Price',
            value: `$${firm.price50k}${firm.feeModel === 'subscription' ? '/mo' : ''}`,
            mono: true,
          },
          {
            label: 'Profit Split',
            value: `${firm.profitSplit}%`,
            mono: true,
          },
          {
            label: 'Drawdown Type',
            value: getDrawdownLabel(firm.drawdownType),
            mono: false,
            highlight:
              firm.drawdownType === 'intraday-trailing'
                ? 'text-red-400'
                : firm.drawdownType === 'EOD-trailing'
                ? 'text-amber-400'
                : 'text-green-400',
          },
          {
            label: 'Drawdown Limit',
            value: `$${firm.drawdownAmount.toLocaleString()}`,
            mono: true,
          },
          {
            label: 'Consistency Rule',
            value: firm.hasConsistencyRule ? 'Yes' : 'None',
            mono: false,
            highlight: firm.hasConsistencyRule ? 'text-red-400' : 'text-green-400',
          },
          {
            label: 'News Trading',
            value: getNewsTradingLabel(firm.newsTrading),
            mono: false,
            highlight:
              firm.newsTrading === 'allowed'
                ? 'text-green-400'
                : firm.newsTrading === 'restricted'
                ? 'text-amber-400'
                : 'text-red-400',
          },
        ].map((stat) => (
          <div
            key={stat.label}
            className="bg-neutral-900 border border-neutral-800 rounded-lg p-3"
          >
            <div className="text-xs text-neutral-600 mb-1">{stat.label}</div>
            <div
              className={clsx(
                'text-sm font-medium capitalize',
                stat.mono && 'font-mono',
                stat.highlight ?? 'text-neutral-200'
              )}
            >
              {stat.value}
            </div>
          </div>
        ))}
      </div>

      {/* The Autopsy sections */}
      <div className="space-y-4 mb-8">
        <h2 className="text-xs font-semibold text-neutral-500 uppercase tracking-wider px-1">
          The Autopsy
        </h2>

        <Section number="01" title="Pricing & True Cost">
          {firm.pricing}
        </Section>

        <Section number="02" title="Drawdown Rules">
          {firm.drawdownRules}
        </Section>

        <Section number="03" title="Consistency Rules in Practice">
          {firm.consistencyRules}
          {firm.hasConsistencyRule && (
            <div className="mt-3 bg-red-500/5 border border-red-500/20 rounded-lg p-3 text-red-400 text-xs">
              <strong>Active rule:</strong> {firm.consistencyRuleDetail}
            </div>
          )}
        </Section>

        <Section number="04" title="Payout Experience">
          {firm.payoutExperience}
          <div className="mt-3 grid grid-cols-2 gap-2">
            <div className="text-xs">
              <span className="text-neutral-600">Payout speed: </span>
              <span className="text-neutral-300">{firm.payoutSpeed}</span>
            </div>
            <div className="text-xs">
              <span className="text-neutral-600">Cadence: </span>
              <span className="text-neutral-300">{firm.payoutCadence}</span>
            </div>
            <div className="text-xs col-span-2">
              <span className="text-neutral-600">Methods: </span>
              <span className="text-neutral-300">{firm.payoutMethods.join(', ')}</span>
            </div>
          </div>
        </Section>

        <Section number="05" title="Macro / Volatility Fit">
          {firm.macroFit}
        </Section>
      </div>

      {/* Failure scenarios */}
      <div className="mb-8">
        <h2 className="text-xs font-semibold text-neutral-500 uppercase tracking-wider px-1 mb-3">
          Failure Scenarios
        </h2>
        <div className="space-y-3">
          {firm.failureScenarios.map((scenario, i) => (
            <div
              key={i}
              className="border border-red-900/40 bg-red-500/5 rounded-xl p-5"
            >
              <div className="flex items-start gap-3">
                <AlertTriangle size={16} className="text-red-500 mt-0.5 flex-shrink-0" />
                <p className="text-sm text-neutral-400 leading-relaxed">{scenario}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom line */}
      <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-6 mb-6">
        <div className="text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-3">
          Bottom Line
        </div>
        <p className="text-neutral-200 leading-relaxed text-sm mb-4">{firm.bottomLine}</p>
        <div className="border-t border-neutral-800 pt-4">
          <div className="text-xs text-neutral-600 mb-1">Who this firm is actually for:</div>
          <p className="text-sm text-neutral-300 italic">{firm.whoIsItFor}</p>
        </div>
      </div>

      {/* Affiliate disclosure */}
      <AffiliateDisclosure
        firmName={firm.name}
        commission={firm.affiliateCommission}
        hasAffiliate={firm.hasAffiliateProgram}
      />

      {/* CTA */}
      {firm.hasAffiliateProgram && (
        <div className="mt-4 flex gap-3">
          <Link
            href={`/go/${firm.slug}`}
            target="_blank"
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-red-600 hover:bg-red-500 text-white text-sm font-medium rounded-lg transition-colors"
          >
            Start your evaluation
            <ChevronRight size={14} />
          </Link>
          <Link
            href="/compare"
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-neutral-800 hover:bg-neutral-700 text-neutral-200 text-sm font-medium rounded-lg transition-colors"
          >
            Compare all firms
          </Link>
        </div>
      )}

      {/* Other reviews */}
      <div className="mt-12 border-t border-neutral-800 pt-10">
        <h3 className="text-sm font-semibold text-neutral-400 mb-4">Other autopsies</h3>
        <div className="grid sm:grid-cols-3 gap-3">
          {otherFirms.map((f) => (
            <Link
              key={f.slug}
              href={`/firms/${f.slug}`}
              className="group bg-neutral-900 border border-neutral-800 rounded-lg p-4 hover:border-neutral-700 transition-colors"
            >
              <div className="text-xs font-mono text-neutral-600 mb-1">#{f.reportNumber}</div>
              <div className="text-sm font-medium text-neutral-200 group-hover:text-white mb-1 transition-colors">
                {f.name}
              </div>
              <div className="text-xs font-mono text-amber-400">{f.overallScore}/10</div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
