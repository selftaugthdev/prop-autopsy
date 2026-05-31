import type { Metadata } from 'next'
import Link from 'next/link'
import { firms } from '@/lib/firms'
import { CheckCircle2, AlertTriangle } from 'lucide-react'

export const metadata: Metadata = {
  title: 'About & Transparency',
  description:
    'Who writes PropAutopsy, how reviews are conducted, and full disclosure of every affiliate relationship.',
}

export default function AboutPage() {
  const affiliateFirms = firms.filter((f) => f.hasAffiliateProgram)
  const nonAffiliateFirms = firms.filter((f) => !f.hasAffiliateProgram)

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
      {/* Header */}
      <div className="mb-10">
        <h1 className="text-3xl sm:text-4xl font-black text-neutral-100 mb-4">
          About & Transparency
        </h1>
        <p className="text-neutral-400 leading-relaxed">
          Everything you need to know about who writes this site, how reviews are conducted, and
          where the money comes from.
        </p>
      </div>

      {/* Who writes this */}
      <section className="mb-10">
        <h2 className="text-xl font-bold text-neutral-100 mb-4">Who writes PropAutopsy</h2>
        <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-6">
          <p className="text-neutral-300 text-sm leading-relaxed mb-4">
            PropAutopsy is written by a retail NQ/MNQ futures trader who has evaluated and traded
            at multiple prop firms. The site exists because most prop firm review content is
            either affiliate-first fluff (firms ranked by commission) or shallow (rules summarized
            without failure analysis).
          </p>
          <p className="text-neutral-300 text-sm leading-relaxed mb-4">
            I trade NQ and MNQ primarily. My edge involves both intraday scalping and
            macro event trading, which means I have direct experience with the friction points —
            consistency rules, news restrictions, and drawdown structures — that most review sites
            never actually encounter.
          </p>
          <p className="text-neutral-300 text-sm leading-relaxed">
            I built the tools I needed and didn&apos;t find anywhere else: a true cost calculator
            that models pass rates, a comparison table that filters by what actually matters
            (drawdown type, consistency rules, news policy), and forensic failure scenario analysis
            for each firm.
          </p>
        </div>
      </section>

      {/* Review methodology */}
      <section className="mb-10">
        <h2 className="text-xl font-bold text-neutral-100 mb-4">Review methodology</h2>
        <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-6 space-y-4">
          {[
            {
              icon: '01',
              title: 'Direct trading or simulator testing',
              body: 'Every reviewed firm has been directly evaluated or thoroughly tested via their simulator. Rule claims are verified against the actual trading interface, not just the FAQ.',
            },
            {
              icon: '02',
              title: 'Community payout verification cross-reference',
              body: 'Payout claims are cross-referenced against verified community reports on Reddit, Discord communities, and Trustpilot reviews. Unverified payout claims are not presented as facts.',
            },
            {
              icon: '03',
              title: 'Failure scenario development from real sequences',
              body: 'Failure scenarios are developed from real market sequences — actual FOMC reactions, CPI prints, and volatility events — not hypothetical edge cases.',
            },
            {
              icon: '04',
              title: 'Score independence from affiliate relationship',
              body: 'Review scores are assigned before affiliate status is considered. Having an affiliate arrangement with a firm does not improve or worsen its score.',
            },
          ].map((item) => (
            <div key={item.icon} className="flex items-start gap-4">
              <span className="font-mono text-xs text-red-500 font-bold mt-0.5 flex-shrink-0">
                {item.icon}
              </span>
              <div>
                <div className="text-sm font-semibold text-neutral-200 mb-1">{item.title}</div>
                <div className="text-xs text-neutral-400 leading-relaxed">{item.body}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Full affiliate disclosure */}
      <section className="mb-10">
        <h2 className="text-xl font-bold text-neutral-100 mb-4">Affiliate disclosure — full list</h2>
        <p className="text-sm text-neutral-400 mb-4 leading-relaxed">
          The following is a complete list of every firm PropAutopsy has or has had an affiliate
          relationship with. This list is updated whenever a relationship changes.
        </p>

        {/* Affiliate firms */}
        <div className="bg-neutral-900 border border-neutral-800 rounded-xl overflow-hidden mb-4">
          <div className="px-5 py-3 border-b border-neutral-800 bg-neutral-800/40">
            <h3 className="text-xs font-semibold text-neutral-400 uppercase tracking-wider">
              Firms with affiliate relationship
            </h3>
          </div>
          <div className="divide-y divide-neutral-800">
            {affiliateFirms.map((firm) => (
              <div key={firm.slug} className="flex items-center gap-3 px-5 py-4">
                <AlertTriangle size={14} className="text-amber-400 flex-shrink-0" />
                <div className="flex-1">
                  <div className="text-sm font-medium text-neutral-200">{firm.name}</div>
                  <div className="text-xs text-neutral-500">
                    Commission: {firm.affiliateCommission} ·{' '}
                    {firm.affiliateProgramOpen ? 'Program currently open' : 'Program closed'}
                  </div>
                </div>
                <Link
                  href={`/firms/${firm.slug}`}
                  className="text-xs text-neutral-600 hover:text-neutral-400 transition-colors"
                >
                  View review →
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* Non-affiliate firms */}
        {nonAffiliateFirms.length > 0 && (
          <div className="bg-neutral-900 border border-neutral-800 rounded-xl overflow-hidden">
            <div className="px-5 py-3 border-b border-neutral-800 bg-neutral-800/40">
              <h3 className="text-xs font-semibold text-neutral-400 uppercase tracking-wider">
                Firms with no affiliate relationship
              </h3>
            </div>
            <div className="divide-y divide-neutral-800">
              {nonAffiliateFirms.map((firm) => (
                <div key={firm.slug} className="flex items-center gap-3 px-5 py-4">
                  <CheckCircle2 size={14} className="text-green-400 flex-shrink-0" />
                  <div className="flex-1">
                    <div className="text-sm font-medium text-neutral-200">{firm.name}</div>
                    <div className="text-xs text-neutral-500">No affiliate arrangement</div>
                  </div>
                  <Link
                    href={`/firms/${firm.slug}`}
                    className="text-xs text-neutral-600 hover:text-neutral-400 transition-colors"
                  >
                    View review →
                  </Link>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Affiliate policy statement */}
      <section className="mb-10">
        <h2 className="text-xl font-bold text-neutral-100 mb-4">Affiliate policy</h2>
        <div className="space-y-3 text-sm text-neutral-400 leading-relaxed">
          <p>
            PropAutopsy uses affiliate links for monetization. When you click an affiliate link
            and make a purchase, the site receives a commission. This is how independent review
            sites can exist without selling sponsored placements.
          </p>
          <p>
            The policy on affiliate relationships and editorial independence:
          </p>
          <ul className="space-y-2 ml-4">
            {[
              'Affiliate status does not influence review scores or rankings.',
              'Affiliate links are never disguised as non-affiliate links.',
              'Review content is written before applying to affiliate programs.',
              "Firms with bad payout records are reported as such, regardless of affiliate status.",
              'All affiliate links route through /go/[firm] for transparency and tracking.',
            ].map((point, i) => (
              <li key={i} className="flex items-start gap-2">
                <CheckCircle2 size={14} className="text-green-400 mt-0.5 flex-shrink-0" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Contact */}
      <section>
        <h2 className="text-xl font-bold text-neutral-100 mb-4">Contact & corrections</h2>
        <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-5 text-sm text-neutral-400 leading-relaxed">
          <p className="mb-3">
            If a rule has changed, a payout situation has changed, or you have information that
            should correct something in a review — please reach out. PropAutopsy prioritizes
            accuracy over being right the first time.
          </p>
          <p>
            The goal is for every review to be the most accurate public information available
            about that firm. That requires corrections when things change.
          </p>
        </div>
      </section>
    </div>
  )
}
