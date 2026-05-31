import type { Metadata } from 'next'
import Link from 'next/link'
import { firms } from '@/lib/firms'
import FirmStatusBadge from '@/components/FirmStatusBadge'
import { CheckCircle2, ExternalLink, AlertTriangle } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Payout Proof & Track Record',
  description:
    'Verified payout data, payout speed tracking, and red flags across reviewed futures prop firms.',
}

const communityLinks = [
  { label: 'r/Futures — payout flair posts', href: 'https://reddit.com/r/Futures' },
  { label: 'r/PropTrading — firm discussion', href: 'https://reddit.com/r/PropTrading' },
]

export default function PayoutsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
      {/* Header */}
      <div className="mb-10">
        <div className="inline-flex items-center gap-2 font-mono text-xs text-red-500 bg-red-500/10 border border-red-500/20 rounded-full px-3 py-1 mb-4">
          PAYOUT TRACKER
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-neutral-100 mb-3">
          Payout Track Record
        </h1>
        <p className="text-neutral-400 max-w-2xl leading-relaxed text-sm">
          Payout reliability is the only metric that ultimately matters. Review scores,
          rule analysis, and marketing copy are all secondary to a firm&apos;s actual payment history.
          This page tracks what we know — and flags what we don&apos;t.
        </p>
      </div>

      {/* Methodology */}
      <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-5 mb-8">
        <h2 className="text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-3">
          How payout data is collected
        </h2>
        <div className="space-y-2">
          {[
            'Community reports from Reddit, Discord, and Trustpilot — cross-referenced, not taken at face value',
            'Direct trading experience at reviewed firms',
            'Publicly documented payout disputes and their resolutions',
            'Red flags are documented when patterns emerge, not on isolated complaints',
          ].map((item, i) => (
            <div key={i} className="flex items-start gap-2 text-xs text-neutral-400">
              <CheckCircle2 size={12} className="text-green-400 mt-0.5 flex-shrink-0" />
              {item}
            </div>
          ))}
        </div>
      </div>

      {/* Firm payout status table */}
      <div className="mb-10">
        <h2 className="text-xl font-bold text-neutral-100 mb-4">Firm payout status</h2>
        <div className="space-y-3">
          {firms.map((firm) => (
            <div
              key={firm.slug}
              className="bg-neutral-900 border border-neutral-800 rounded-xl p-5"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="font-semibold text-neutral-100">{firm.name}</h3>
                    <FirmStatusBadge status={firm.status} />
                  </div>
                  <div className="grid sm:grid-cols-3 gap-3 text-xs">
                    <div>
                      <span className="text-neutral-600">Payout speed: </span>
                      <span className="text-neutral-300">{firm.payoutSpeed}</span>
                    </div>
                    <div>
                      <span className="text-neutral-600">Methods: </span>
                      <span className="text-neutral-300">{firm.payoutMethods.slice(0, 2).join(', ')}</span>
                    </div>
                    <div>
                      <span className="text-neutral-600">Trustpilot: </span>
                      <span className="text-neutral-300">
                        {firm.trustpilotScore}/5 ({firm.trustpilotReviewCount.toLocaleString()} reviews)
                      </span>
                    </div>
                  </div>
                </div>
                <Link
                  href={`/firms/${firm.slug}`}
                  className="text-xs text-neutral-600 hover:text-neutral-400 flex items-center gap-1 transition-colors whitespace-nowrap"
                >
                  Full review <ExternalLink size={10} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Red flag patterns */}
      <div className="mb-10">
        <h2 className="text-xl font-bold text-neutral-100 mb-4">Known payout red flag patterns</h2>
        <p className="text-sm text-neutral-400 mb-4 leading-relaxed">
          These are industry-wide patterns — not specific to any reviewed firm — that have been
          documented across the prop firm space. Know them before you start.
        </p>
        <div className="space-y-3">
          {[
            {
              title: 'Disqualification just before payout eligibility',
              body: 'Accounts closed or flagged for rule violations shortly before reaching the minimum payout threshold. Pattern: the rule cited is vague (e.g. "excessive drawdown behavior", "prohibited trading patterns") and the timing relative to the payout date is suspicious.',
            },
            {
              title: 'Retroactive rule application',
              body: 'New rules applied to evaluations started before the rule existed. Firms update T&Cs with language that allows changes to "apply to all active accounts." This can disqualify a trade that was legal when it was placed.',
            },
            {
              title: 'Vague "manipulation" or "toxic flow" disqualifications',
              body: 'Some firms use broad language around "market manipulation" or "toxic flow" without defining specific thresholds. A profitable scalper trading consistently can be disqualified under these terms with no clear violation.',
            },
            {
              title: 'Payout method delays introduced post-funding',
              body: 'Firms that advertise fast payouts change payment processors or introduce new KYC requirements after traders reach funded status, extending payout timelines significantly.',
            },
          ].map((item) => (
            <div
              key={item.title}
              className="border border-amber-900/40 bg-amber-500/5 rounded-xl p-4"
            >
              <div className="flex items-start gap-3">
                <AlertTriangle size={15} className="text-amber-500 mt-0.5 flex-shrink-0" />
                <div>
                  <div className="text-sm font-semibold text-neutral-200 mb-1">{item.title}</div>
                  <p className="text-xs text-neutral-400 leading-relaxed">{item.body}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Community sources */}
      <div className="mb-8">
        <h2 className="text-xl font-bold text-neutral-100 mb-3">Where to verify payouts independently</h2>
        <p className="text-sm text-neutral-400 mb-4">
          Don&apos;t rely solely on a review site (including this one) for payout verification.
          Cross-reference with these community sources before committing to a funded account.
        </p>
        <div className="grid sm:grid-cols-2 gap-3">
          {communityLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-neutral-900 border border-neutral-800 rounded-lg px-4 py-3 text-sm text-neutral-400 hover:text-neutral-200 hover:border-neutral-700 transition-all"
            >
              <ExternalLink size={13} />
              {link.label}
            </a>
          ))}
        </div>
      </div>

      {/* Submit CTA */}
      <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-6">
        <h3 className="font-semibold text-neutral-200 mb-2">Report a payout issue</h3>
        <p className="text-sm text-neutral-400 mb-4 leading-relaxed">
          If you&apos;ve experienced a payout delay, denial, or suspicious account closure, we want
          to document it. Documented patterns — not isolated complaints — inform the firm status
          updates on this site.
        </p>
        <p className="text-xs text-neutral-600">
          Contact coming soon. In the meantime, post in the Reddit communities above and tag
          PropAutopsy — we monitor those threads.
        </p>
      </div>
    </div>
  )
}
