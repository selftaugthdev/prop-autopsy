import type { Metadata } from 'next'
import Link from 'next/link'
import { ChevronRight, AlertTriangle, CheckCircle2, Info } from 'lucide-react'
import NewsletterSignup from '@/components/NewsletterSignup'

export const metadata: Metadata = {
  title: 'Futures Trader\'s Guide to Prop Firm Success',
  description:
    'A complete guide to passing futures prop firm evaluations, staying funded, and building toward scale. Position sizing, drawdown discipline, firm selection, and the funded mindset.',
}

const TOC = [
  { id: 'mindset-shift', label: 'The mindset shift' },
  { id: 'choose-your-firm', label: 'Choosing the right firm' },
  { id: 'position-sizing', label: 'Position sizing for prop rules' },
  { id: 'drawdown-discipline', label: 'Drawdown discipline' },
  { id: 'consistency-trap', label: 'The consistency rule trap' },
  { id: 'news-events', label: 'Trading news events in an eval' },
  { id: 'late-eval', label: 'The late-eval danger zone' },
  { id: 'eval-vs-funded', label: 'Eval vs. funded — different skills' },
  { id: 'resets', label: 'Resets vs. new evals' },
  { id: 'once-funded', label: 'Once you\'re funded' },
  { id: 'scaling', label: 'Scaling across multiple firms' },
]

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-20 mb-14">
      <h2 className="text-2xl font-black text-neutral-100 mb-5 leading-snug">{title}</h2>
      <div className="space-y-4 text-sm text-neutral-400 leading-relaxed">{children}</div>
    </section>
  )
}

function Callout({ type, children }: { type: 'warning' | 'tip' | 'rule'; children: React.ReactNode }) {
  const cfg = {
    warning: { icon: <AlertTriangle size={14} className="text-amber-400 flex-shrink-0 mt-0.5" />, border: 'border-amber-500/20', bg: 'bg-amber-500/5', text: 'text-amber-300' },
    tip:     { icon: <CheckCircle2 size={14} className="text-green-400 flex-shrink-0 mt-0.5" />,  border: 'border-green-500/20',  bg: 'bg-green-500/5',  text: 'text-green-300' },
    rule:    { icon: <Info size={14} className="text-blue-400 flex-shrink-0 mt-0.5" />,           border: 'border-blue-500/20',   bg: 'bg-blue-500/5',   text: 'text-blue-300' },
  }[type]
  return (
    <div className={`rounded-xl border p-4 flex items-start gap-3 ${cfg.border} ${cfg.bg}`}>
      {cfg.icon}
      <div className={`text-xs leading-relaxed ${cfg.text}`}>{children}</div>
    </div>
  )
}

function Pull({ children }: { children: React.ReactNode }) {
  return (
    <blockquote className="border-l-2 border-red-500 pl-4 text-neutral-300 italic text-base leading-relaxed my-6">
      {children}
    </blockquote>
  )
}

export default function GuidePage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
      <div className="lg:grid lg:grid-cols-12 lg:gap-12">

        {/* Sticky ToC — desktop only */}
        <aside className="hidden lg:block lg:col-span-3">
          <div className="sticky top-20 space-y-1">
            <div className="text-xs font-semibold text-neutral-600 uppercase tracking-wider mb-3">
              Contents
            </div>
            {TOC.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="block text-xs text-neutral-500 hover:text-neutral-200 py-1 transition-colors leading-snug"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-6 border-t border-neutral-800 mt-4">
              <NewsletterSignup variant="minimal" source="guide-toc" />
            </div>
          </div>
        </aside>

        {/* Main content */}
        <main className="lg:col-span-9">

          {/* Header */}
          <div className="mb-12">
            <div className="inline-flex items-center gap-2 font-mono text-xs text-red-500 bg-red-500/10 border border-red-500/20 rounded-full px-3 py-1 mb-4">
              COMPLETE GUIDE
            </div>
            <h1 className="text-4xl sm:text-5xl font-black text-neutral-100 mb-5 leading-tight">
              Futures Trader&apos;s Guide to Prop Firm Success
            </h1>
            <p className="text-neutral-400 leading-relaxed text-base max-w-2xl">
              Most traders fail prop firm evaluations not because they can&apos;t trade — but because
              they don&apos;t understand the rules, don&apos;t pick the right firm for their strategy, or
              apply funded-account thinking to an evaluation context. This guide covers all of it.
            </p>

            {/* Mobile ToC */}
            <div className="lg:hidden mt-8 bg-neutral-900 border border-neutral-800 rounded-xl p-4">
              <div className="text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-3">Contents</div>
              <div className="grid grid-cols-2 gap-1">
                {TOC.map((item) => (
                  <a key={item.id} href={`#${item.id}`} className="text-xs text-neutral-500 hover:text-neutral-300 py-1 transition-colors">
                    {item.label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* ── 1. MINDSET SHIFT ─────────────────────────────────────────────── */}
          <Section id="mindset-shift" title="1. The mindset shift: you're not trading, you're being audited">
            <p>
              The most dangerous thing a trader can bring into a prop firm evaluation is their
              normal trading mindset. In your own account, you trade your edge. In an evaluation,
              you are demonstrating to an automated risk system that you are a controlled,
              consistent risk manager. Those are different objectives, and confusing them is the
              single most common reason experienced traders fail evals they should pass easily.
            </p>
            <Pull>
              The eval isn&apos;t a performance test. It&apos;s a risk audit. The firm isn&apos;t asking
              &ldquo;can you make money?&rdquo; — it&apos;s asking &ldquo;will you blow up our capital?&rdquo;
            </Pull>
            <p>
              In your own account, a losing week is a losing week. You adjust, continue, recover.
              In an eval, a losing week can be terminal — there&apos;s a hard floor below which you
              cannot go. This creates a completely different risk environment that requires
              different position sizing, different stop placement, and different trade selection.
            </p>
            <p>
              Specifically: traders who are profitable in their own accounts often fail evals
              because they trade at their normal risk-per-trade. Normal risk-per-trade at a retail
              account where you&apos;ve built up a buffer is very different from normal risk-per-trade
              on a fresh evaluation account with a $2,500 drawdown limit. The math changes
              completely. Your job in the eval is to prove you can manage risk, not to
              post your best month ever.
            </p>
            <Callout type="tip">
              Before entering your first eval trade, write down: &ldquo;My objective this week is to
              not blow the account. My secondary objective is to make progress toward the profit
              target. My edge is irrelevant if I breach the drawdown before it fires.&rdquo;
            </Callout>
          </Section>

          {/* ── 2. CHOOSE YOUR FIRM ──────────────────────────────────────────── */}
          <Section id="choose-your-firm" title="2. Choosing the right firm for your strategy">
            <p>
              Traders spend more time choosing a pair of trading shoes than choosing a prop firm.
              The firm you pick structurally determines whether your edge can express itself.
              A perfectly good trading strategy can have a near-zero pass rate at one firm and
              a reasonable pass rate at another firm with identical pricing — purely because of
              rule compatibility.
            </p>
            <p>
              The three rule variables that matter most for most traders:
            </p>

            <div className="space-y-3 my-2">
              {[
                {
                  rule: 'Consistency rule',
                  impact: 'If your edge concentrates P&L into a small number of sessions per week — particularly if you trade around macro events — a 30% consistency rule can make your strategy structurally unpassable. It forces you to redistribute profits you can\'t manufacture on demand.',
                  action: 'If your biggest days are 2× or more the average: avoid Apex, choose Tradeify or MFF.',
                },
                {
                  rule: 'News trading policy',
                  impact: 'A news restriction removes your highest-edge entries if your strategy fires around FOMC, CPI, or NFP. You can make money on the day but still violate the rule by holding into the window.',
                  action: 'If macro events are central to your strategy: choose Tradeify, MFF, or Bulenox (all allow news trading).',
                },
                {
                  rule: 'Drawdown type',
                  impact: 'Intraday trailing drawdown (Topstep) moves your floor up in real time as you profit intraday. A large intraday spike that reverses before close can raise your floor to the point where one losing trade ends the eval. EOD trailing and static drawdowns are significantly more forgiving.',
                  action: 'Unless you have a specific reason for Topstep: prefer EOD trailing or static drawdown.',
                },
              ].map((item) => (
                <div key={item.rule} className="bg-neutral-900 border border-neutral-800 rounded-xl p-4">
                  <div className="text-xs font-bold text-red-400 uppercase tracking-wider mb-1">{item.rule}</div>
                  <p className="text-xs text-neutral-400 leading-relaxed mb-2">{item.impact}</p>
                  <div className="text-xs text-green-400 flex items-start gap-1.5">
                    <ChevronRight size={11} className="mt-0.5 flex-shrink-0" />
                    {item.action}
                  </div>
                </div>
              ))}
            </div>

            <p>
              If you&apos;re unsure which firm matches your strategy, use the{' '}
              <Link href="/quiz" className="text-neutral-200 underline hover:text-white">
                Firm Finder quiz
              </Link>{' '}
              — it asks five questions about your trading style and gives a scored recommendation.
              Cross-reference with the{' '}
              <Link href="/compare" className="text-neutral-200 underline hover:text-white">
                comparison table
              </Link>{' '}
              to verify the specific rules of your top match.
            </p>
          </Section>

          {/* ── 3. POSITION SIZING ───────────────────────────────────────────── */}
          <Section id="position-sizing" title="3. Position sizing: the eval forces smaller than you think">
            <p>
              The most common mistake in evaluations is trading at your normal production position
              size. What feels like a conservative 2-contract NQ trade in a $50,000 account might
              be perfectly appropriate in an account with a large buffer. In an evaluation with a
              $2,500 drawdown limit, it&apos;s potentially catastrophic.
            </p>
            <p>
              The math: at 2 NQ contracts with a 25-point stop, your risk per trade is $1,000 —
              40% of your entire drawdown limit. Three consecutive losses and the eval is over.
              That&apos;s not unlikely in a normal trading week.
            </p>
            <Pull>
              Size for the drawdown limit, not for the account size. Those are different numbers
              in an eval.
            </Pull>
            <p>
              A rule of thumb that prevents most sizing disasters: limit your per-trade risk to
              10–15% of the drawdown limit. On a $2,500 drawdown, that&apos;s $250–375 per trade.
              At NQ&apos;s $20 per point value, a $250 risk allows a 12-point stop at 1 contract —
              or a 6-point stop at 2 contracts. This feels conservative. It should. You have one
              job in the eval: don&apos;t lose the account before your edge fires.
            </p>
            <Callout type="rule">
              Use the{' '}
              <Link href="/calculator" className="underline">
                NQ/MNQ position sizer
              </Link>{' '}
              — enter your firm, account size, and stop loss distance to get the exact maximum
              contracts that keeps you within both the daily loss limit and drawdown rules.
            </Callout>
            <p>
              Also important: most firms have a daily loss limit separate from the overall
              drawdown. At Apex, the daily loss limit on 50K is $1,000. At your normal 2-contract
              NQ size with a 30-point stop, a single stopped-out trade consumes 60% of your daily
              limit. Size accordingly.
            </p>
          </Section>

          {/* ── 4. DRAWDOWN DISCIPLINE ───────────────────────────────────────── */}
          <Section id="drawdown-discipline" title="4. Drawdown discipline: treat the floor as the wall">
            <p>
              Experienced traders know how to manage drawdowns in their own accounts — they absorb
              them, reduce size, and grind back. This instinct is actively dangerous in a prop
              firm evaluation, because there is no grinding back from a breached drawdown. The
              account is over.
            </p>
            <p>
              The mental reframe: in an eval, the drawdown limit is not a warning signal. It is
              a wall. There is nothing on the other side. Treat every trade as if a loss puts you
              within 10% of that wall, because eventually one will.
            </p>

            <div className="grid sm:grid-cols-2 gap-3 my-2">
              <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-4">
                <div className="text-xs font-semibold text-red-400 mb-2">EOD trailing (Apex, MFF, TPT)</div>
                <p className="text-xs text-neutral-400 leading-relaxed">
                  Floor rises based on your highest end-of-day balance. A profitable Monday at $52,000
                  close raises your floor to $49,500. A bad Tuesday that closes at $49,600 leaves you
                  with $100 of buffer. Every session that closes at a new high raises the floor and
                  tightens the room below you.
                </p>
              </div>
              <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-4">
                <div className="text-xs font-semibold text-red-400 mb-2">Intraday trailing (Topstep)</div>
                <p className="text-xs text-neutral-400 leading-relaxed">
                  Floor rises in real time as your account balance rises intraday. A spike to $51,500
                  immediately raises your floor to $49,500. If the trade reverses before you close,
                  you now have a smaller cushion than when the day started — even if you &ldquo;knew&rdquo; the
                  trade was going your way.
                </p>
              </div>
            </div>

            <Callout type="warning">
              The most dangerous time in an eval is after a good day. Your floor just moved up.
              Your confidence is elevated. You&apos;re most likely to overtrade on day two. Treat a
              strong close as a signal to size down the next day, not up.
            </Callout>
          </Section>

          {/* ── 5. CONSISTENCY RULE ──────────────────────────────────────────── */}
          <Section id="consistency-trap" title="5. The consistency rule trap — and how to avoid it">
            <p>
              Apex&apos;s 30% consistency rule is the most-cited reason traders fail evaluations they
              should pass. Understanding the exact mechanics prevents this.
            </p>
            <p>
              The rule: no single trading day can represent more than 30% of your total passing
              profits. If your total profits are $3,000, no single day can have contributed more
              than $900. The rule is checked at the moment you hit the profit target.
            </p>
            <p>
              The trap: you have a great FOMC day for $1,800. Your total profits were $1,200
              before that day. Total is now $3,000 — you hit the target. But the $1,800 day is
              60% of total profits. You cannot pass. You must continue trading to bring more
              total profits in until the $1,800 day falls below 30% — which requires total
              profits to reach at least $6,000.
            </p>
            <Pull>
              You can hit the profit target and still not be able to pass. The consistency rule
              creates an invisible secondary target that most traders don&apos;t see until they&apos;ve
              already triggered it.
            </Pull>

            <Callout type="rule">
              Use the{' '}
              <Link href="/calculator" className="underline">
                Consistency Rule Checker
              </Link>{' '}
              throughout your evaluation. Enter your total profits and your biggest day — it
              tells you in real time whether you&apos;re compliant and how much more you need to make
              before the rule clears.
            </Callout>

            <p>
              If the consistency rule regularly fires for your strategy, the correct fix is not
              to artificially distribute profits across days — it&apos;s to switch to a firm without
              a consistency rule. Tradeify, MFF, TradeDay, TakeProfitTrader, Earn2Trade, and
              Bulenox all have no consistency rule. See the{' '}
              <Link href="/best/no-consistency-rule" className="text-neutral-200 underline hover:text-white">
                no-consistency-rule ranking
              </Link>{' '}
              for ordered comparisons.
            </p>
          </Section>

          {/* ── 6. NEWS EVENTS ───────────────────────────────────────────────── */}
          <Section id="news-events" title="6. Trading news events: know your firm's rules before the print">
            <p>
              For NQ traders, the highest-edge setups of the month often occur around FOMC
              announcements, CPI prints, and NFP releases. These events create directional moves
              of 80–200 points in minutes. They also create rule violations at firms with news
              trading restrictions.
            </p>
            <p>
              The distinction between firms on news trading:
            </p>
            <div className="space-y-2 my-2">
              {[
                { firms: 'Tradeify, MFF, Bulenox', policy: 'Allowed', note: 'No restrictions. You can hold positions into any scheduled release.', color: 'text-green-400' },
                { firms: 'Apex, TradeDay, TakeProfitTrader, Earn2Trade', policy: 'Restricted', note: 'Cannot hold positions within 2–5 minutes of major scheduled releases. You can trade the reaction — just not hold into the announcement.', color: 'text-amber-400' },
                { firms: 'Topstep', policy: 'Restricted', note: 'News restriction applies. Window details in firm-specific review.', color: 'text-amber-400' },
              ].map((row) => (
                <div key={row.firms} className="flex items-start gap-3 bg-neutral-900 border border-neutral-800 rounded-lg p-3">
                  <span className={`text-xs font-bold flex-shrink-0 w-20 ${row.color}`}>{row.policy}</span>
                  <div>
                    <div className="text-xs font-medium text-neutral-300 mb-0.5">{row.firms}</div>
                    <div className="text-xs text-neutral-500">{row.note}</div>
                  </div>
                </div>
              ))}
            </div>
            <Callout type="warning">
              A news violation does not always show up as an immediate account termination.
              Some firms flag the trade and review it afterward. Traders have been surprised by
              account disqualifications days after a news-window position, because the trade
              wasn&apos;t obviously a violation at the time. Know the exact window for your firm
              — not just the policy category.
            </Callout>
            <p>
              If FOMC and CPI setups are your primary edge, the strategic decision is simple:
              don&apos;t evaluate at a restricted firm. The cost of missing your best monthly setups
              while grinding at the wrong firm is far higher than the price difference between
              Apex and Tradeify.
            </p>
          </Section>

          {/* ── 7. LATE EVAL DANGER ZONE ─────────────────────────────────────── */}
          <Section id="late-eval" title="7. The late-eval danger zone: why accounts blow up near the finish line">
            <p>
              A disproportionate number of evaluation failures happen when the trader is within
              $300–500 of the profit target. This is not coincidence. It is the predictable
              result of a specific psychological failure mode.
            </p>
            <p>
              When you can see the finish line, urgency takes over. You start trading slightly
              larger than your disciplined size, because one good trade would end the eval.
              You hold trades slightly longer than your edge says to, trying to extract the
              final dollars. You take setups that are 70% of your normal conviction, because
              you want to get it done.
            </p>
            <Pull>
              The last $200 to the profit target is the most dangerous trade in the evaluation.
              Not because the market is harder — because you are.
            </Pull>
            <p>
              The practical fix: when you are within 20% of the profit target, reduce your
              position size by 50%. Force yourself to get there slowly. The eval doesn&apos;t expire
              (for one-time fee firms). There is no clock. The urgency is entirely manufactured
              by your own psychology.
            </p>
            <Callout type="tip">
              Write this down before you start: &ldquo;When I am within $X of the target, I will
              cut my size in half. The eval doesn&apos;t end until I decide it ends — not when I
              get impatient.&rdquo; The specific number should be 20% of your profit target.
            </Callout>
          </Section>

          {/* ── 8. EVAL VS FUNDED ────────────────────────────────────────────── */}
          <Section id="eval-vs-funded" title="8. Eval vs. funded: the skills are not the same">
            <p>
              Many traders pass their evaluation and then fail on the funded account within two
              weeks. This happens because the skills required to pass an evaluation and the skills
              required to generate consistent funded income are genuinely different, and treating
              the funded account as a continuation of the eval is a mistake.
            </p>
            <p>
              In the evaluation, your job is to hit a profit target without breaching a drawdown
              limit. There is a defined endpoint. In the funded account, there is no endpoint.
              Your job is to extract consistent income indefinitely, while managing a payout
              schedule, protecting your funded status, and scaling when appropriate.
            </p>

            <div className="grid sm:grid-cols-2 gap-3 my-2">
              <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-4">
                <div className="text-xs font-bold text-amber-400 mb-2">Evaluation mindset</div>
                <ul className="space-y-1 text-xs text-neutral-400">
                  <li>• Defined profit target, defined drawdown</li>
                  <li>• Endpoint creates urgency (dangerous)</li>
                  <li>• One-time risk: account ends if drawdown breached</li>
                  <li>• Success = reaching target without breach</li>
                </ul>
              </div>
              <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-4">
                <div className="text-xs font-bold text-green-400 mb-2">Funded account mindset</div>
                <ul className="space-y-1 text-xs text-neutral-400">
                  <li>• No profit target — ongoing income generation</li>
                  <li>• No urgency endpoint — pace yourself</li>
                  <li>• Protect funded status above all</li>
                  <li>• Success = consistent withdrawal schedule + account growth</li>
                </ul>
              </div>
            </div>

            <p>
              The transition point most traders miss: on the funded account, protecting your
              funded status is more valuable than maximising any single month&apos;s P&L. A month
              where you make $800 and stay funded is better than a month where you try for
              $3,000 and blow the account. You can always make more money next month. You cannot
              unblown the account.
            </p>
          </Section>

          {/* ── 9. RESETS ────────────────────────────────────────────────────── */}
          <Section id="resets" title="9. Resets vs. new evals: the financial math">
            <p>
              When you breach the drawdown limit mid-evaluation, most firms offer two options:
              buy a reset (restart the eval at a reduced cost) or buy a new evaluation.
              The right choice depends on the specific numbers.
            </p>
            <p>
              Resets typically cost 30–60% of the original evaluation price. A $167 Apex eval
              might have a $75 reset option. If the firm is currently running a promo at 70% off,
              the new eval at $50 is cheaper than the $75 reset. Always check both options
              before choosing.
            </p>
            <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-4 my-2">
              <div className="text-xs font-semibold text-neutral-400 mb-3">Reset vs. new eval decision framework</div>
              <div className="space-y-2 text-xs text-neutral-400">
                <div className="flex items-start gap-2">
                  <ChevronRight size={11} className="text-green-400 mt-0.5 flex-shrink-0" />
                  <span><strong className="text-neutral-300">Reset if:</strong> no promo running, and reset price &lt; new eval price</span>
                </div>
                <div className="flex items-start gap-2">
                  <ChevronRight size={11} className="text-green-400 mt-0.5 flex-shrink-0" />
                  <span><strong className="text-neutral-300">New eval if:</strong> firm is running a promo that makes the eval cheaper than the reset</span>
                </div>
                <div className="flex items-start gap-2">
                  <ChevronRight size={11} className="text-green-400 mt-0.5 flex-shrink-0" />
                  <span><strong className="text-neutral-300">Always check:</strong> whether the blow-up was due to a rule violation or a market loss. A rule violation means fixing your rule knowledge before paying for anything.</span>
                </div>
              </div>
            </div>
            <Callout type="rule">
              Model your true cost before starting any evaluation using the{' '}
              <Link href="/calculator" className="underline">
                True Cost Calculator
              </Link>
              . Enter your realistic pass rate and expected resets to see total spend before
              funded — not just the headline eval fee.
            </Callout>
          </Section>

          {/* ── 10. ONCE FUNDED ──────────────────────────────────────────────── */}
          <Section id="once-funded" title="10. Once you're funded: the first 30 days">
            <p>
              The first 30 days on a funded account set the tone for your entire funded trading
              career. Most traders either blow up or establish a pattern that determines their
              long-term success in this window.
            </p>
            <p>
              Three rules that prevent the majority of early funded account failures:
            </p>

            <div className="space-y-3 my-2">
              {[
                {
                  title: 'Wait for a buffer before your first payout',
                  body: 'The temptation to pay out immediately after passing the eval is strong — you want to see real money. Resist it. Build a $1,000–$2,000 buffer above your starting funded balance before requesting your first payout. This protects you from a bad week while you\'re still calibrating to the funded account environment.',
                },
                {
                  title: 'Treat the funded account as smaller than the eval',
                  body: 'Counter-intuitively, trade smaller on the funded account than you did in the eval. You passed the eval — now your job is to protect what you won. Full size trading in week one, when you haven\'t yet calibrated to the funded account parameters, is how most early funded account blowups happen.',
                },
                {
                  title: 'Understand your firm\'s funded account rules separately from the eval rules',
                  body: 'Many firms have different rule parameters for funded accounts vs. evaluations. The drawdown limit, daily loss limit, and consistency rules (where applicable) may all differ. Read the funded account terms specifically — do not assume they match the eval terms you already know.',
                },
              ].map((item) => (
                <div key={item.title} className="bg-neutral-900 border border-neutral-800 rounded-xl p-4">
                  <div className="text-xs font-bold text-neutral-200 mb-2">{item.title}</div>
                  <p className="text-xs text-neutral-500 leading-relaxed">{item.body}</p>
                </div>
              ))}
            </div>
          </Section>

          {/* ── 11. SCALING ──────────────────────────────────────────────────── */}
          <Section id="scaling" title="11. Scaling: multiple firms, multiple funded accounts">
            <p>
              Once you have a funded account running profitably for 60–90 days, the natural
              next step is to scale. In futures prop, the standard approach is to run funded
              accounts across multiple firms simultaneously rather than scaling up contract
              size at a single firm.
            </p>
            <p>
              Why multiple firms rather than bigger size at one firm: prop firm accounts
              represent counterparty risk. If a firm pauses payouts or closes, you lose access
              to that capital. Running $50K funded accounts at three different firms is lower
              risk than a single $150K account at one firm, assuming you can manage the
              trading workload. It also allows you to take advantage of different firms&apos;
              rule sets for different market conditions.
            </p>
            <p>
              A practical scaling progression:
            </p>
            <ol className="space-y-2 my-2 text-xs text-neutral-400">
              {[
                'Pass your first eval and trade the funded account for 60 days before adding a second firm.',
                'On the second firm, choose a different rule structure to your first (e.g. if firm 1 has a consistency rule, firm 2 should not).',
                'Only add a third firm once both existing funded accounts are stable with consistent monthly withdrawals.',
                'Monitor payout track records actively — any firm showing community reports of delays should trigger a reduced allocation.',
                'Never have more than 40% of your total prop capital at any single firm.',
              ].map((step, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="font-mono text-neutral-600 flex-shrink-0 w-4">{i + 1}.</span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
            <Callout type="tip">
              Keep a simple spreadsheet tracking: firm name, funded account balance, last payout
              date, last payout amount, and current drawdown room. Five columns, reviewed weekly.
              The overhead is minimal and it prevents the most common failure mode of scaling —
              losing track of where you stand at each firm.
            </Callout>
          </Section>

          {/* Newsletter CTA */}
          <div className="border-t border-neutral-800 pt-10 mt-10">
            <NewsletterSignup
              variant="card"
              heading="Stay ahead of rule changes and promo windows"
              subheading="The guide tells you what to do. The newsletter tells you when things change. Discount codes, rule change alerts, and weekly firm updates — free."
              source="guide-bottom"
            />
          </div>

          {/* Related tools */}
          <div className="mt-8 grid sm:grid-cols-3 gap-3">
            {[
              { href: '/calculator', label: 'Calculators', sub: 'True cost, position sizer, consistency checker, profit split' },
              { href: '/compare', label: 'Compare Firms', sub: 'Side-by-side rules, prices, and scores' },
              { href: '/quiz', label: 'Firm Finder', sub: '5 questions → personalised firm recommendation' },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="group bg-neutral-900 border border-neutral-800 rounded-xl p-4 hover:border-neutral-700 transition-colors"
              >
                <div className="text-sm font-semibold text-neutral-200 group-hover:text-white mb-1 transition-colors">
                  {link.label}
                </div>
                <div className="text-xs text-neutral-600">{link.sub}</div>
              </Link>
            ))}
          </div>

        </main>
      </div>
    </div>
  )
}
