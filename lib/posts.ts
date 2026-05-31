import type { Post } from './types'

export const posts: Post[] = [
  {
    title: 'Why Traders Blow Apex Accounts on FOMC Week',
    slug: 'apex-fomc-failure-analysis',
    publishedAt: '2026-05-20',
    excerpt:
      'The 30% consistency rule doesn\'t just trip you up — it specifically targets the trades you feel best about. Here\'s the exact sequence that ends eval accounts every Fed meeting.',
    category: 'failure-analysis',
    readTime: 7,
    content: [
      {
        body: 'Every FOMC cycle, the same thing happens. A trader has been grinding their Apex evaluation all month — up $1,400, patient, consistent. The Fed meeting arrives. They nail the reaction. +$2,200 in forty minutes. They close the platform. They feel like they\'ve made it.',
      },
      {
        body: 'Three days later, the account is gone. Not from a losing trade. From the 30% consistency rule.',
      },
      {
        heading: 'How the Math Traps You',
        body: 'Let\'s trace exactly what happened. Pre-FOMC, the account has $1,400 in profits. The FOMC trade adds $2,200. Total profits: $3,600. The problem: that $2,200 day represents 61% of total profits. The 30% rule requires that no single day exceed 30% of your total. So for a $2,200 day to be compliant, total profits must be at least $7,333. The trader needs to make $3,733 more to allow that one FOMC day to be valid.',
      },
      {
        body: 'Most traders don\'t understand this until it\'s too late. They think they hit the profit target. They didn\'t. They triggered a secondary condition that now forces them to keep trading — with a drawdown floor that\'s been raised by their own profits.',
      },
      {
        heading: 'The Forced Overtime Problem',
        body: 'The trader now faces a choice: keep trading to earn the remaining $3,733 needed, or abandon the eval. If they keep trading, they\'re doing so under time pressure and psychological pressure. They need to make money without having another big day — because another FOMC-size day would just move the goalposts further. They need consistent $300–400 days across 10+ sessions. For a trader whose edge is concentrated on macro events, this is asking them to change their strategy mid-eval.',
      },
      {
        body: 'Most fail. Not because they\'re bad traders. Because the consistency rule is structurally incompatible with event-driven trading.',
      },
      {
        heading: 'The Firms That Don\'t Have This Problem',
        body: 'Tradeify and My Funded Futures have no consistency rule. A $2,200 FOMC day on Tradeify closes the eval. If your edge fires on macro events, trade at the firm that lets you use your edge. Apex is excellent for what it is — it\'s just explicitly not designed for this trading style.',
      },
      {
        heading: 'The News Restriction Double-Bind',
        body: 'There\'s a secondary failure mode on Apex for FOMC traders. The news restriction prohibits holding positions within 2 minutes of major releases. This means you can\'t enter on the pre-announcement drift, you can\'t hold through the announcement to capture the initial reaction, and you can\'t trade the first two minutes of price discovery. For NQ traders, those two minutes often contain the largest moves of the day. On Apex, you trade around events. On Tradeify or MFF, you trade through them.',
      },
    ],
  },
  {
    title: "The Real True Cost of Prop Firm Evaluations (What Nobody Tells You)",
    slug: 'true-cost-prop-firm-evaluations',
    publishedAt: '2026-05-12',
    excerpt:
      'The eval fee isn\'t the cost. The cost is the expected number of attempts times the fee, plus your time, plus the psychological toll of repeatedly trading to a rule set rather than to your edge.',
    category: 'true-cost',
    readTime: 8,
    content: [
      {
        body: 'Every prop firm website shows you the eval fee prominently. "$167 for 50K." "Only $97." What they don\'t show you is the denominator: how many of those fees will you pay before you actually get funded?',
      },
      {
        heading: 'Pass Rates Are Not Published',
        body: 'No prop firm publishes pass rates. This isn\'t a coincidence. Industry estimates from trader communities suggest realistic pass rates of 5–15% for most retail futures traders. That means the median trader pays for 7–20 evaluations before reaching a funded account. At Apex\'s $167 price, that\'s $1,169–$3,340 before a single funded payout. At Topstep\'s $165/month subscription, assuming 2 months per attempt, that\'s $2,310–$6,600.',
      },
      {
        body: 'Even optimistic pass rates (1-in-3 for experienced traders) put the true cost at $300–600 before funded. This is the number that matters, not the headline eval fee.',
      },
      {
        heading: 'The Subscription Model Compounds Differently',
        body: 'One-time fee models (Apex, Tradeify, TradeDay, MFF) have a linear cost per attempt. You can control how many attempts you pay for. Subscription models (Topstep) have time as the cost multiplier. The longer each attempt takes, the more expensive it gets — regardless of whether you\'re making progress. A slow month costs the same as a volatile month. A cautious approach that takes 3 months to build to the profit target costs $495 vs a $0 profit, $0 loss month that still costs $165.',
      },
      {
        body: 'For psychologically pressure-prone traders, the subscription model creates a time clock that distorts decision-making. You trade faster and riskier as the monthly billing date approaches. This is structural — it\'s baked into the model.',
      },
      {
        heading: 'The Hidden Cost: Trading Against Your Edge',
        body: 'The most underappreciated cost of prop firm evaluations is the cost of adapting your strategy to the rules. Apex\'s consistency rule forces certain traders to distribute P&L artificially across sessions, rather than concentrating it around their actual edge. Topstep\'s intraday trailing drawdown forces conservative position sizing during high-volatility sessions — exactly when many strategies have their highest expected value.',
      },
      {
        body: 'If you spend months grinding an eval at a firm whose rules are incompatible with your trading style, you\'re not just paying the eval fee. You\'re paying with months of below-edge performance. And when you finally get funded, you may have trained yourself out of your own strategy.',
      },
      {
        heading: 'Rule-Fit is Part of True Cost',
        body: 'The calculator on this site models financial cost. But consider also: if Tradeify\'s rules fit your strategy better than Apex\'s, and Tradeify has a 30% higher pass rate for you specifically, then Tradeify\'s true cost is lower than Apex\'s even if the headline fee is similar. True cost is: (eval_price × expected_attempts) + (opportunity_cost_of_mismatched_rules).',
      },
      {
        heading: 'How to Reduce True Cost',
        body: 'First: match the firm to your strategy, not your brand preferences. If you\'re an event trader, don\'t evaluate at Apex. Second: use promo pricing. Apex specifically runs promos so aggressively that paying full price is a mistake — sign up for notifications and wait for a 70%+ off promo. Third: build a smaller position size habit during evaluations. Most blown evals happen because traders use production position sizes on accounts that require strict drawdown discipline.',
      },
    ],
  },
  {
    title: 'Apex vs Tradeify: Which Firm Survives a Bad NQ Week?',
    slug: 'apex-vs-tradeify-bad-nq-week',
    publishedAt: '2026-05-05',
    excerpt:
      'When NQ chops or reverses hard, your drawdown structure and rule set determine whether you survive. Here\'s how Apex and Tradeify compare across three specific bad-week scenarios.',
    category: 'comparison',
    readTime: 6,
    content: [
      {
        body: 'Comparison articles typically focus on fees, splits, and rules in isolation. What matters more is how each firm\'s structure interacts with actual bad-week market conditions. Let\'s run three scenarios.',
      },
      {
        heading: 'Scenario 1: FOMC Spike-and-Reverse Week',
        body: 'The Fed delivers a surprise. NQ spikes 150 points, then reverses 200 points over the next 3 hours. You exit the initial spike for +$1,800. The afternoon kills you for -$600. Net: +$1,200 on the week. At Apex, that +$1,800 day is now 60%+ of your total profits (assuming you were at $1,000 before the week). You now need $4,000+ more to comply with the 30% rule. At Tradeify, +$1,200 on the week is just +$1,200. No additional conditions. The eval progresses.',
      },
      {
        heading: 'Scenario 2: Three-Day Grind Lower, Violent Friday Recovery',
        body: 'Monday–Wednesday: NQ bleeds -40 points per day. You lose $300 each day: -$900 total. Thursday you stay flat. Friday: major macro reversal, NQ rips 200 points. You capture $2,400 of it. Week net: +$1,500. At Apex, the $2,400 Friday is potentially your only large day. If it\'s over 30% of total passing profits, the consistency rule applies. At Tradeify, Friday\'s $2,400 simply adds to your progress. No friction.',
      },
      {
        heading: 'Scenario 3: Volatility Expansion Week (No Directional Edge)',
        body: 'NQ moves 80+ points per day but with no trend — choppy, mean-reverting, stop-hunting. You\'re stopped out each day for -$200 to -$400. Total week: -$1,000. At Apex, $1,000 loss on a $2,500 EOD trailing drawdown means you\'ve consumed 40% of your buffer. Floor hasn\'t moved (losses don\'t raise the EOD floor). Remaining buffer: $1,500. At Tradeify, -$1,000 on a $2,500 static drawdown. Floor hasn\'t moved (it\'s static). Remaining buffer: $1,500. Identical structural outcome here — the chop scenario is symmetric.',
      },
      {
        heading: 'The Verdict',
        body: 'Apex and Tradeify have similar drawdown exposure during pure chop or mean-reverting weeks (Scenario 3). Tradeify structurally outperforms Apex during directional event-driven weeks (Scenarios 1 and 2) because the consistency rule creates no friction. If your bad weeks are Scenario 3 type — pure chop with no direction — the firms are roughly equivalent. If your bad weeks contain Scenario 1 or 2 dynamics (event-driven, concentrated moves), Tradeify survives them more cleanly.',
      },
      {
        heading: 'When Apex Is Still the Right Call',
        body: 'Apex\'s advantages are infrastructure (payout scale, community support, proven history) and promo pricing. If your strategy distributes P&L evenly across sessions and you\'re not trading around major events, Apex\'s consistency rule will rarely fire. In that case, you\'re trading a firm with deeper infrastructure for the same or lower promo cost. Know your strategy type before choosing the firm.',
      },
    ],
  },
]

export function getPostBySlug(slug: string): Post | undefined {
  return posts.find((p) => p.slug === slug)
}

export function getAllPostSlugs(): string[] {
  return posts.map((p) => p.slug)
}

export function getCategoryLabel(category: Post['category']): string {
  const labels: Record<Post['category'], string> = {
    'failure-analysis': 'Failure Analysis',
    comparison: 'Comparison',
    'true-cost': 'True Cost',
    'rule-changes': 'Rule Changes',
    'macro-fit': 'Macro Fit',
  }
  return labels[category]
}
