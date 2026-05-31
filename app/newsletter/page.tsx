import type { Metadata } from 'next'
import { CheckCircle2 } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Newsletter — Weekly Prop Firm Briefing',
  description:
    'Get weekly prop firm status updates, rule changes, macro calendar + firm fit, and promo timing. Free.',
}

export default function NewsletterPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-16">
      {/* Header */}
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-2 font-mono text-xs text-red-500 bg-red-500/10 border border-red-500/20 rounded-full px-3 py-1 mb-5">
          FREE NEWSLETTER
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-neutral-100 mb-4">
          The PropAutopsy Briefing
        </h1>
        <p className="text-neutral-400 leading-relaxed">
          Weekly intelligence for funded futures traders. Firm status updates, rule changes,
          macro calendar + prop firm fit, and promo timing.
        </p>
      </div>

      {/* What you get */}
      <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-6 mb-8">
        <h2 className="font-semibold text-neutral-200 mb-4">What&apos;s in each issue</h2>
        <div className="space-y-3">
          {[
            {
              title: 'Firm status updates',
              body: 'Any changes to payout processing, rule updates, or firm closures — reported as they happen.',
            },
            {
              title: 'Rule change tracking',
              body: 'Prop firms change rules without warning. We catch them and explain what they mean for active traders.',
            },
            {
              title: 'Macro calendar + firm fit',
              body: 'Upcoming FOMC, CPI, and NFP dates matched to which firms handle the volatility better.',
            },
            {
              title: 'Promo timing',
              body: "Apex, Tradeify, and others run 70%+ off promos. We track the windows so you don't pay full price.",
            },
          ].map((item) => (
            <div key={item.title} className="flex items-start gap-3">
              <CheckCircle2 size={16} className="text-green-400 mt-0.5 flex-shrink-0" />
              <div>
                <div className="text-sm font-medium text-neutral-200">{item.title}</div>
                <div className="text-xs text-neutral-500 leading-relaxed">{item.body}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Beehiiv embed placeholder */}
      <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-6 mb-6">
        <h2 className="font-semibold text-neutral-200 mb-4">Subscribe</h2>
        {/* TODO: Replace with Beehiiv embed snippet */}
        <div className="space-y-3">
          <div>
            <label className="block text-xs text-neutral-500 mb-1.5">Email address</label>
            <input
              type="email"
              placeholder="your@email.com"
              className="w-full bg-neutral-800 border border-neutral-700 rounded-lg px-4 py-3 text-sm text-neutral-200 placeholder-neutral-600 focus:outline-none focus:border-neutral-500"
            />
          </div>
          <button className="w-full py-3 bg-red-600 hover:bg-red-500 text-white font-semibold rounded-lg transition-colors text-sm">
            Subscribe — it&apos;s free
          </button>
        </div>
        <p className="text-xs text-neutral-600 mt-3">
          No spam. Unsubscribe any time. Affiliate relationships are always disclosed.
        </p>
      </div>

      {/* Credibility */}
      <div className="text-center text-xs text-neutral-600 space-y-1">
        <div>Written by an active NQ/MNQ trader</div>
        <div>No paid placements · Affiliate relationships disclosed</div>
      </div>
    </div>
  )
}
