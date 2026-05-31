import type { Metadata } from 'next'
import NewsletterSignup from '@/components/NewsletterSignup'
import { Tag, Bell, TrendingDown, BarChart3, BookOpen } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Newsletter — Discount Codes, Rule Change Alerts & Firm Updates',
  description:
    'Subscriber-only discount codes for prop firm evaluations, rule change alerts, payout warnings, and weekly macro + firm fit briefing. Free.',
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
          The intel futures prop traders actually need: discount codes before they go
          public, rule changes the moment they&apos;re verified, payout warnings, and a
          weekly macro calendar matched to firm fit.
        </p>
      </div>

      {/* Social proof / credibility */}
      <div className="flex flex-wrap justify-center gap-4 mb-8 text-xs text-neutral-600">
        <span>Written by an active NQ/MNQ trader</span>
        <span className="text-neutral-800">·</span>
        <span>Affiliate relationships always disclosed</span>
        <span className="text-neutral-800">·</span>
        <span>No paid placements</span>
      </div>

      {/* Signup form */}
      <div className="mb-10">
        <NewsletterSignup
          variant="card"
          heading="Subscribe"
          subheading="Free. Unsubscribe any time. First email includes the current best discount code for each major firm."
          showBenefits={false}
          source="newsletter-page"
        />
      </div>

      {/* What's in each issue */}
      <div className="space-y-3 mb-10">
        <h2 className="text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-4">
          What&apos;s in each issue
        </h2>
        {[
          {
            icon: <Tag size={16} />,
            title: 'Subscriber-only discount codes',
            body: 'Prop firms run 70–80% off promos that open and close without warning. Subscribers get the code and the window — often before it\'s posted publicly anywhere. At Apex\'s full price of $167 vs a promo price of $35, this alone is worth the subscribe.',
            color: 'text-red-400',
          },
          {
            icon: <Bell size={16} />,
            title: 'Rule change alerts',
            body: 'Firms change drawdown rules, consistency caps, payout policies, and news restrictions without announcement. Subscribers are notified the moment a change is verified — not days later when someone posts about it on Reddit.',
            color: 'text-amber-400',
          },
          {
            icon: <TrendingDown size={16} />,
            title: 'Firm status updates',
            body: 'Payout slowdowns and pauses follow a pattern before they become public crises. Subscribers get early-warning reports when community signals indicate something is off at a firm, with context on whether it\'s a blip or a red flag.',
            color: 'text-blue-400',
          },
          {
            icon: <BarChart3 size={16} />,
            title: 'Weekly macro calendar + firm fit',
            body: 'Upcoming FOMC, CPI, and NFP dates, matched against which firm rules create friction or opportunity around those events. If you trade NQ around macro catalysts, this is the briefing that tells you which firm to be at — and which to avoid — heading into a big week.',
            color: 'text-green-400',
          },
          {
            icon: <BookOpen size={16} />,
            title: 'New analysis and guides',
            body: 'New forensic firm analysis, failure scenario posts, and tools posted to PropAutopsy delivered to your inbox. No need to check the site.',
            color: 'text-purple-400',
          },
        ].map((item) => (
          <div key={item.title} className="flex items-start gap-4 bg-neutral-900 border border-neutral-800 rounded-xl p-4">
            <span className={clsx('flex-shrink-0 mt-0.5', item.color)}>{item.icon}</span>
            <div>
              <div className="text-sm font-semibold text-neutral-200 mb-1">{item.title}</div>
              <div className="text-xs text-neutral-500 leading-relaxed">{item.body}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Transparency */}
      <div className="text-center text-xs text-neutral-700 leading-relaxed space-y-1 border-t border-neutral-800 pt-8">
        <div>Written by an active NQ/MNQ trader. Not financial advice.</div>
        <div>
          Affiliate relationships are disclosed in every relevant email and on the{' '}
          <a href="/about" className="text-neutral-600 hover:text-neutral-400 underline">
            Transparency page
          </a>
          .
        </div>
        <div>Discount codes are genuine — never a manufactured or expired link.</div>
      </div>
    </div>
  )
}

// clsx needed for server component
function clsx(...classes: (string | undefined | false | null)[]) {
  return classes.filter(Boolean).join(' ')
}
