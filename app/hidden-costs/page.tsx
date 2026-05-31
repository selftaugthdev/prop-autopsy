import type { Metadata } from 'next'
import Link from 'next/link'
import { firms } from '@/lib/firms'
import { AlertTriangle, CheckCircle2, ChevronRight, Info } from 'lucide-react'

export const metadata: Metadata = {
  title: 'The Real Cost of Futures Prop Trading — Hidden Fees Explained',
  description:
    'Sim-funded vs live-funded, platform fees, reset costs, funded account charges, and payout taxes. The complete breakdown of what futures prop trading actually costs.',
}

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="mb-12 scroll-mt-20">
      <h2 className="text-xl font-bold text-neutral-100 mb-4 pb-3 border-b border-neutral-800">
        {title}
      </h2>
      {children}
    </section>
  )
}

function Callout({
  type,
  children,
}: {
  type: 'info' | 'warning' | 'good'
  children: React.ReactNode
}) {
  const config = {
    info: { border: 'border-blue-500/20', bg: 'bg-blue-500/5', icon: <Info size={15} className="text-blue-400 flex-shrink-0 mt-0.5" /> },
    warning: { border: 'border-amber-500/20', bg: 'bg-amber-500/5', icon: <AlertTriangle size={15} className="text-amber-400 flex-shrink-0 mt-0.5" /> },
    good: { border: 'border-green-500/20', bg: 'bg-green-500/5', icon: <CheckCircle2 size={15} className="text-green-400 flex-shrink-0 mt-0.5" /> },
  }
  const c = config[type]
  return (
    <div className={`rounded-xl border p-4 flex items-start gap-3 ${c.border} ${c.bg}`}>
      {c.icon}
      <div className="text-sm text-neutral-300 leading-relaxed">{children}</div>
    </div>
  )
}

const tocItems = [
  { id: 'sim-vs-live', label: 'Sim vs. Live Funding' },
  { id: 'platform-fees', label: 'Platform Fees' },
  { id: 'eval-costs', label: 'Eval-Specific Costs' },
  { id: 'funded-costs', label: 'Funded Account Costs' },
  { id: 'payout-costs', label: 'Payout Costs & Tax' },
  { id: 'total', label: 'The Real Total' },
]

export default function HiddenCostsPage() {
  const simFirms = firms.filter((f) => f.fundingType === 'sim')

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
      {/* Header */}
      <div className="mb-10">
        <div className="inline-flex items-center gap-2 font-mono text-xs text-red-500 bg-red-500/10 border border-red-500/20 rounded-full px-3 py-1 mb-4">
          COST GUIDE
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-neutral-100 mb-4 leading-tight">
          The Real Cost of Futures Prop Trading
        </h1>
        <p className="text-neutral-400 leading-relaxed text-sm max-w-2xl">
          The eval fee you see on a firm&apos;s homepage is the smallest part of your total cost.
          This guide covers every cost category — one-time and recurring — so you can model the
          real number before you start.
        </p>
        <div className="mt-4 flex items-center gap-3">
          <Link
            href="/calculator"
            className="inline-flex items-center gap-2 text-sm text-red-400 hover:text-red-300 transition-colors"
          >
            True Cost Calculator <ChevronRight size={14} />
          </Link>
        </div>
      </div>

      {/* Quick cost summary table */}
      <div className="bg-neutral-900 border border-neutral-800 rounded-xl overflow-hidden mb-10">
        <div className="px-5 py-3 border-b border-neutral-800 bg-neutral-800/40">
          <h2 className="text-xs font-semibold text-neutral-400 uppercase tracking-wider">
            Cost categories at a glance
          </h2>
        </div>
        <div className="divide-y divide-neutral-800">
          {[
            {
              category: 'Evaluation fee',
              type: 'One-time (or monthly)',
              amount: '$50–$300',
              who: 'Everyone',
              notes: 'The headline price. One-time or subscription depending on firm.',
            },
            {
              category: 'Additional eval attempts',
              type: 'One-time per attempt',
              amount: 'Same as eval fee × attempts',
              who: 'Everyone',
              notes: 'You pay per attempt until you pass. Most traders need multiple.',
            },
            {
              category: 'Reset fee',
              type: 'One-time (optional)',
              amount: '30–60% of eval fee',
              who: 'Traders who breach drawdown mid-eval',
              notes: 'Cheaper than a full new eval. Not all firms offer this.',
            },
            {
              category: 'Trading platform subscription',
              type: 'Recurring monthly',
              amount: '$49–$99/month',
              who: 'Everyone',
              notes: 'Independent of the prop firm. You pay this regardless of eval status.',
            },
            {
              category: 'CME professional data fees',
              type: 'Recurring monthly',
              amount: '$85–$150+/month',
              who: 'Live-funded traders only',
              notes: 'Does NOT apply to sim-funded firms. See section below.',
            },
            {
              category: 'Funded account activation fee',
              type: 'One-time',
              amount: '$0–$150',
              who: 'Varies by firm',
              notes: 'Some firms charge a fee to activate your funded account after passing.',
            },
            {
              category: 'Payout withdrawal fees',
              type: 'Per withdrawal',
              amount: '$0–$35',
              who: 'Wire transfer users',
              notes: 'Crypto and ACH are usually free or near-free.',
            },
            {
              category: 'Tax on funded account profits',
              type: 'Annual',
              amount: 'Depends on jurisdiction',
              who: 'Everyone',
              notes: 'Profits from funded accounts are taxable income. How they\'re classified varies.',
            },
          ].map((row) => (
            <div key={row.category} className="grid grid-cols-12 gap-2 px-5 py-3 text-xs items-start">
              <div className="col-span-3 font-medium text-neutral-200">{row.category}</div>
              <div className="col-span-2 text-neutral-500">{row.type}</div>
              <div className="col-span-2 font-mono text-amber-400">{row.amount}</div>
              <div className="col-span-5 text-neutral-500">{row.notes}</div>
            </div>
          ))}
        </div>
      </div>

      {/* TOC */}
      <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-4 mb-10">
        <div className="text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-2">
          Jump to section
        </div>
        <div className="flex flex-wrap gap-2">
          {tocItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="text-xs text-neutral-400 hover:text-neutral-200 bg-neutral-800 hover:bg-neutral-700 rounded px-2.5 py-1 transition-colors"
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>

      {/* ── SECTION 1: SIM VS LIVE ── */}
      <Section id="sim-vs-live" title="1. Sim-funded vs. live-funded — the most misunderstood cost question">
        <p className="text-sm text-neutral-400 leading-relaxed mb-4">
          The most common piece of cost misinformation floating around prop trading communities is
          the claim that &ldquo;prop firms charge $124/month in CME data fees.&rdquo; This is only true for
          one specific type of firm. Understanding the distinction saves you from budgeting for a
          cost you may never incur.
        </p>

        <div className="grid sm:grid-cols-2 gap-4 mb-6">
          <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-5">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xs font-bold text-blue-400 bg-blue-400/10 border border-blue-400/20 rounded px-2 py-0.5">
                SIM-FUNDED
              </span>
            </div>
            <h3 className="font-semibold text-neutral-100 mb-2">You are not hitting the exchange</h3>
            <p className="text-xs text-neutral-400 leading-relaxed mb-3">
              Your trades execute on a simulated account that mirrors real market prices. You are
              not a market participant. The prop firm routes your orders through their system — they
              absorb market risk on their end.
            </p>
            <div className="space-y-1.5">
              {[
                'No CME professional data fee',
                'Not classified as a professional trader',
                'Platform fees apply as normal',
                'All 8 firms currently reviewed here are sim-funded',
              ].map((point, i) => (
                <div key={i} className="flex items-start gap-2 text-xs text-neutral-300">
                  <CheckCircle2 size={11} className="text-green-400 mt-0.5 flex-shrink-0" />
                  {point}
                </div>
              ))}
            </div>
          </div>

          <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-5">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xs font-bold text-purple-400 bg-purple-400/10 border border-purple-400/20 rounded px-2 py-0.5">
                LIVE-FUNDED
              </span>
            </div>
            <h3 className="font-semibold text-neutral-100 mb-2">Your trades go to the actual exchange</h3>
            <p className="text-xs text-neutral-400 leading-relaxed mb-3">
              You receive a real CME account. Your orders go to the exchange as a real market
              participant. This is institutional-grade — and comes with the associated regulatory
              and data fee requirements.
            </p>
            <div className="space-y-1.5">
              {[
                'CME professional data fees apply',
                'Classified as a professional trader on the exchange',
                'Data fees are in addition to platform fees',
                'Examples: EdgeClear (not currently reviewed here)',
              ].map((point, i) => (
                <div key={i} className="flex items-start gap-2 text-xs text-neutral-300">
                  <AlertTriangle size={11} className="text-amber-400 mt-0.5 flex-shrink-0" />
                  {point}
                </div>
              ))}
            </div>
          </div>
        </div>

        <Callout type="good">
          <strong>All {simFirms.length} firms currently reviewed on PropAutopsy are sim-funded.</strong>{' '}
          You will not incur CME professional data fees by trading at any of them. The data fee
          question only becomes relevant if you choose a live-funded firm like EdgeClear, or if a
          firm you&apos;re already at transitions from sim to live funding (which would be a major rule
          change — tracked on the{' '}
          <Link href="/rule-changes" className="underline text-green-300 hover:text-white">
            Rule Change Tracker
          </Link>
          ).
        </Callout>

        <div className="mt-4">
          <h3 className="text-sm font-semibold text-neutral-300 mb-2">Funding type of reviewed firms</h3>
          <div className="bg-neutral-900 border border-neutral-800 rounded-xl overflow-hidden">
            <div className="divide-y divide-neutral-800">
              {firms.map((f) => (
                <div key={f.slug} className="flex items-center gap-3 px-4 py-3">
                  <Link
                    href={`/firms/${f.slug}`}
                    className="text-sm text-neutral-300 hover:text-white transition-colors flex-1"
                  >
                    {f.name}
                  </Link>
                  <span
                    className={`text-xs font-medium px-2 py-0.5 rounded ${
                      f.fundingType === 'sim'
                        ? 'text-blue-400 bg-blue-400/10'
                        : 'text-purple-400 bg-purple-400/10'
                    }`}
                  >
                    {f.fundingType === 'sim' ? 'Sim-funded' : 'Live-funded'}
                  </span>
                  <span className="text-xs text-neutral-600">
                    {f.fundingType === 'sim' ? 'No CME data fee' : 'CME data fee applies'}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* ── SECTION 2: PLATFORM FEES ── */}
      <Section id="platform-fees" title="2. Platform fees — the recurring cost everyone forgets to budget">
        <p className="text-sm text-neutral-400 leading-relaxed mb-4">
          To trade futures you need trading software. That software is separate from your prop
          firm — you pay for it regardless of whether you&apos;re in an evaluation, funded, or on a
          break. It runs whether you&apos;re actively trading or not.
        </p>

        <Callout type="warning">
          Platform fees are often the largest recurring cost for traders who take multiple months
          to get funded. A 6-month journey at $75/month in platform fees adds $450 to your true
          cost — before accounting for a single eval fee.
        </Callout>

        <div className="mt-5 space-y-3">
          {[
            {
              name: 'NinjaTrader',
              model: 'Monthly subscription or lifetime license',
              cost: '~$60–75/month · or ~$1,099 lifetime',
              notes:
                'Most widely used platform at reviewed firms. Monthly subscription makes sense during evaluation phase. If you plan to trade futures long-term, the lifetime license pays for itself in ~15 months.',
              firmCompat: 'Apex, Tradeify, TradeDay, MFF, TPT, Bulenox',
            },
            {
              name: 'Tradovate',
              model: 'Monthly or annual subscription',
              cost: '~$49–99/month (tiered)',
              notes:
                'Clean browser-based platform, lower barrier to entry. Has a free tier with limitations on historical data and charting tools. Most traders need the paid tier for serious use.',
              firmCompat: 'Topstep, some others',
            },
            {
              name: 'Rithmic',
              model: 'Data and connectivity fees',
              cost: 'Varies — typically $10–30/month for data',
              notes:
                'Rithmic is a data and order routing infrastructure provider, not a charting platform. Often used as the back-end for NinjaTrader or other platforms. Some firms bundle Rithmic data access; others charge separately.',
              firmCompat: 'Infrastructure layer — used by multiple platforms',
            },
            {
              name: 'Sierra Chart',
              model: 'Annual subscription',
              cost: '~$30–45/month equivalent',
              notes:
                'Highly customizable, lower cost, popular among experienced traders. Less beginner-friendly. Not supported by all prop firms — verify compatibility before switching.',
              firmCompat: 'Varies — check with your firm',
            },
          ].map((p) => (
            <div key={p.name} className="bg-neutral-900 border border-neutral-800 rounded-xl p-5">
              <div className="flex items-start justify-between gap-4 mb-2">
                <div>
                  <h3 className="font-semibold text-neutral-100">{p.name}</h3>
                  <div className="text-xs text-neutral-500">{p.model}</div>
                </div>
                <div className="text-right flex-shrink-0">
                  <div className="font-mono text-sm font-medium text-amber-400">{p.cost}</div>
                </div>
              </div>
              <p className="text-xs text-neutral-400 leading-relaxed mb-2">{p.notes}</p>
              <div className="text-xs text-neutral-600">
                Compatible with: <span className="text-neutral-500">{p.firmCompat}</span>
              </div>
            </div>
          ))}
        </div>

        <Callout type="info">
          <strong>Always verify platform compatibility with your specific firm before purchasing
          a subscription.</strong> Some firms provide platform access as part of the evaluation
          fee; others require you to bring your own. Check the firm&apos;s FAQ or contact support
          before committing.
        </Callout>
      </Section>

      {/* ── SECTION 3: EVAL-SPECIFIC COSTS ── */}
      <Section id="eval-costs" title="3. Eval-specific costs beyond the headline price">

        <h3 className="text-sm font-semibold text-neutral-300 mb-3">Reset fees</h3>
        <p className="text-sm text-neutral-400 leading-relaxed mb-3">
          Most firms offer a &ldquo;reset&rdquo; option: if you breach the drawdown limit mid-evaluation,
          you can pay a fee to restart the evaluation from scratch without purchasing a completely
          new eval. Resets are typically 30–60% of the original eval price.
        </p>
        <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-4 mb-4 text-sm text-neutral-400">
          <div className="grid sm:grid-cols-3 gap-4">
            <div>
              <div className="text-xs text-neutral-600 mb-1">When to reset</div>
              <div className="text-xs text-neutral-300">You breached drawdown but had a profitable run before it. A reset preserves that progress mentally and is cheaper than a full new eval.</div>
            </div>
            <div>
              <div className="text-xs text-neutral-600 mb-1">When to buy a new eval</div>
              <div className="text-xs text-neutral-300">Firm is running a deep promo (70%+ off). The promo price may be cheaper than the reset fee.</div>
            </div>
            <div>
              <div className="text-xs text-neutral-600 mb-1">Reset vs new eval math</div>
              <div className="text-xs text-neutral-300">If a reset costs $80 and a promo eval costs $50, buy the new eval. Always check current promo pricing first.</div>
            </div>
          </div>
        </div>

        <h3 className="text-sm font-semibold text-neutral-300 mb-3 mt-6">Funded account activation fees</h3>
        <p className="text-sm text-neutral-400 leading-relaxed mb-3">
          Some firms charge a one-time fee to activate your funded account after passing the
          evaluation. This is separate from the eval fee. Not all firms charge this — it varies
          and should be verified on the firm&apos;s current pricing page before you complete your
          evaluation.
        </p>

        <Callout type="warning">
          Activation fees are sometimes buried in the fine print. Verify the total activation cost
          before you hit the profit target — not after. Finding out there&apos;s a $150 activation
          fee when you expected to start trading funded immediately is an unpleasant surprise.
        </Callout>
      </Section>

      {/* ── SECTION 4: FUNDED ACCOUNT COSTS ── */}
      <Section id="funded-costs" title="4. Funded account ongoing costs">
        <p className="text-sm text-neutral-400 leading-relaxed mb-5">
          Getting funded doesn&apos;t stop the cost clock. Several cost categories continue or begin
          once you&apos;re on a funded account.
        </p>

        <div className="space-y-4">
          <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-5">
            <h3 className="font-semibold text-neutral-200 mb-2">Monthly funded account fees</h3>
            <p className="text-sm text-neutral-400 leading-relaxed">
              Some firms charge a monthly fee to maintain your funded account — separate from
              the evaluation subscription. Others charge nothing ongoing after the initial
              activation. Verify this before signing up: a monthly funded account fee of $50–100
              changes the economics of a small funded account significantly.
            </p>
          </div>

          <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-5">
            <h3 className="font-semibold text-neutral-200 mb-2">Platform fees continue</h3>
            <p className="text-sm text-neutral-400 leading-relaxed">
              Your trading platform subscription continues regardless of eval vs. funded status.
              Some firms include platform access as part of the funded account — verify whether
              you still need to maintain your own subscription after funding.
            </p>
          </div>

          <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-5">
            <h3 className="font-semibold text-neutral-200 mb-2">
              Data feeds — only for live-funded
            </h3>
            <p className="text-sm text-neutral-400 leading-relaxed">
              If you&apos;re at a live-funded firm, CME professional data fees apply from the moment
              your funded account is activated. At sim-funded firms (all reviewed firms here),
              this cost category is zero.
            </p>
          </div>
        </div>
      </Section>

      {/* ── SECTION 5: PAYOUT COSTS & TAX ── */}
      <Section id="payout-costs" title="5. Payout costs and tax treatment">

        <h3 className="text-sm font-semibold text-neutral-300 mb-3">Withdrawal fees by method</h3>
        <div className="bg-neutral-900 border border-neutral-800 rounded-xl overflow-hidden mb-6">
          <div className="divide-y divide-neutral-800">
            {[
              { method: 'Crypto (USDC / USDT)', fee: 'Free or near-free', speed: 'Usually same day', note: 'Fastest and cheapest. Requires a crypto wallet.' },
              { method: 'ACH (US bank transfer)', fee: 'Usually free', speed: '1–3 business days', note: 'Standard for US traders. Clean and simple.' },
              { method: 'Wire transfer', fee: '$15–35 per transfer', speed: '1–5 business days', note: 'Bank charges a fee on receipt. Worth batching into larger withdrawals to minimize per-payout cost.' },
              { method: 'Payroll (e.g. Apex)', fee: 'Variable — embedded in processing', speed: '1–3 business days', note: 'Apex specifically pays via a payroll provider. Treated as employee income on paper — consult a tax professional.' },
            ].map((row) => (
              <div key={row.method} className="px-5 py-3 grid grid-cols-12 gap-2 text-xs items-start">
                <div className="col-span-3 font-medium text-neutral-200">{row.method}</div>
                <div className="col-span-2 font-mono text-amber-400">{row.fee}</div>
                <div className="col-span-2 text-neutral-500">{row.speed}</div>
                <div className="col-span-5 text-neutral-500">{row.note}</div>
              </div>
            ))}
          </div>
        </div>

        <h3 className="text-sm font-semibold text-neutral-300 mb-3">Tax treatment</h3>
        <p className="text-sm text-neutral-400 leading-relaxed mb-3">
          Prop firm payouts are taxable income in virtually every jurisdiction. How they&apos;re
          classified depends on the firm&apos;s payment structure:
        </p>
        <div className="space-y-3 mb-4">
          {[
            {
              title: 'Self-employment income (most firms)',
              body: 'Most firms pay you as an independent contractor. You receive a 1099 or equivalent, and you\'re responsible for self-employment taxes (~15.3% in the US on top of income tax). Budget for quarterly estimated tax payments if you\'re generating consistent funded income.',
            },
            {
              title: 'Payroll income (Apex specifically)',
              body: 'Apex pays via a payroll provider, treating funded payouts as employee wages. This means automatic withholding, a W-2 at year-end, and simpler tax filing — but it also means the firm withholds taxes before you see the money. The net payout is lower than the gross profit split amount.',
            },
            {
              title: '60/40 futures tax treatment (US)',
              body: 'In the US, regulated futures contracts (NQ, ES, CL) receive 60/40 tax treatment under Section 1256: 60% of gains are taxed as long-term capital gains (lower rate) and 40% as short-term, regardless of how long you held the position. Whether funded account profits qualify for this treatment depends on how the firm structures your account — consult a tax professional familiar with prop trading.',
            },
          ].map((item) => (
            <div key={item.title} className="bg-neutral-900 border border-neutral-800 rounded-xl p-4">
              <h4 className="text-sm font-semibold text-neutral-200 mb-1">{item.title}</h4>
              <p className="text-xs text-neutral-400 leading-relaxed">{item.body}</p>
            </div>
          ))}
        </div>

        <Callout type="warning">
          <strong>This is not tax advice.</strong> Tax treatment of prop trading income varies by
          country, firm structure, and individual circumstances. Consult a tax professional who
          specifically understands futures trading before making tax-related decisions.
        </Callout>
      </Section>

      {/* ── SECTION 6: TOTAL ── */}
      <Section id="total" title="6. Putting it together — the real total">
        <p className="text-sm text-neutral-400 leading-relaxed mb-5">
          Here&apos;s what a realistic cost model looks like for a trader at a mid-range sim-funded
          firm (e.g. Tradeify, 50K eval), taking 4 attempts to pass over 3 months:
        </p>

        <div className="bg-neutral-900 border border-neutral-800 rounded-xl overflow-hidden mb-6">
          <div className="px-5 py-3 border-b border-neutral-800 bg-neutral-800/40">
            <div className="text-xs font-semibold text-neutral-400 uppercase tracking-wider">
              Example: Tradeify 50K, 4 attempts, 3 months to funded
            </div>
          </div>
          <div className="divide-y divide-neutral-800">
            {[
              { item: 'Eval fees (4 attempts × $97)', cost: '$388', type: 'one-time' },
              { item: 'Platform fees (3 months × $75)', cost: '$225', type: 'recurring' },
              { item: 'Reset fee (1 reset during attempt 2)', cost: '$55', type: 'one-time' },
              { item: 'Activation fee', cost: '$0', type: 'one-time', note: 'Tradeify does not charge activation' },
              { item: 'CME data fees', cost: '$0', type: 'recurring', note: 'Sim-funded — does not apply' },
            ].map((row) => (
              <div key={row.item} className="flex items-center gap-3 px-5 py-3">
                <div className="flex-1">
                  <div className="text-sm text-neutral-300">{row.item}</div>
                  {row.note && <div className="text-xs text-neutral-600">{row.note}</div>}
                </div>
                <div className="font-mono text-sm text-neutral-200">{row.cost}</div>
                <div className={`text-xs rounded px-2 py-0.5 ${row.type === 'one-time' ? 'text-blue-400 bg-blue-400/10' : 'text-amber-400 bg-amber-400/10'}`}>
                  {row.type}
                </div>
              </div>
            ))}
            <div className="flex items-center gap-3 px-5 py-3 bg-neutral-800/40">
              <div className="flex-1 font-semibold text-neutral-100">Total before first payout</div>
              <div className="font-mono font-bold text-amber-400 text-lg">$668</div>
            </div>
          </div>
        </div>

        <p className="text-sm text-neutral-400 leading-relaxed mb-4">
          That&apos;s the break-even point. At a 90% profit split, you need to withdraw approximately
          $742 in gross funded-account profits before you&apos;ve recovered total costs. On a 50K
          account with a $3,000 profit target, that&apos;s about one full funded-month of consistent
          trading.
        </p>

        <div className="flex flex-col sm:flex-row gap-3">
          <Link
            href="/calculator"
            className="inline-flex items-center gap-2 px-4 py-3 bg-red-600 hover:bg-red-500 text-white font-semibold rounded-lg transition-colors text-sm"
          >
            Model your specific scenario <ChevronRight size={14} />
          </Link>
          <Link
            href="/compare"
            className="inline-flex items-center gap-2 px-4 py-3 bg-neutral-800 hover:bg-neutral-700 text-neutral-200 font-semibold rounded-lg transition-colors text-sm"
          >
            Compare firm costs
          </Link>
        </div>
      </Section>

      {/* Disclaimer */}
      <p className="text-xs text-neutral-700 leading-relaxed border-t border-neutral-800 pt-6">
        All fees and cost figures in this guide are approximate and subject to change. Verify
        current pricing directly with each firm before making financial decisions. Platform
        pricing is independent of prop firms and should be confirmed with the respective software
        provider. This is not tax, legal, or financial advice.
      </p>
    </div>
  )
}
