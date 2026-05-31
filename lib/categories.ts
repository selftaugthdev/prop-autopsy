import type { Firm } from './types'
import { firms } from './firms'

export interface Category {
  slug: string
  title: string
  shortTitle: string
  seoDescription: string
  intro: string
  criteria: { label: string; explanation: string }[]
  rankFirms: () => { firm: Firm; highlight: string }[]
}

export const categories: Category[] = [
  {
    slug: 'beginners',
    title: 'Best Futures Prop Firms for Beginners (2026)',
    shortTitle: 'Best for Beginners',
    seoDescription:
      'Which futures prop firm should a first-time trader choose? Ranked by rule simplicity, pass rate friendliness, payout reliability, and true cost.',
    intro:
      'The worst thing a beginner can do is start at a firm whose rules are incompatible with how they currently trade. Beginners are most likely to blow evaluations on rule violations they didn\'t fully understand — consistency caps, news restrictions, and drawdown mechanics that feel simple until they\'re not. This ranking weights rule simplicity, forgiving drawdown structure, verified payout track record, and affordable true cost.',
    criteria: [
      { label: 'No consistency rule', explanation: 'Beginners are more likely to have uneven P&L distributions. A 30% cap on any one day creates a trap for developing traders.' },
      { label: 'EOD or static drawdown', explanation: 'Intraday trailing drawdown punishes normal intraday volatility. Beginners benefit from a floor that doesn\'t move against them in real time.' },
      { label: 'Strong payout track record', explanation: 'Trust matters more for beginners who have fewer community signals to draw from. Established firms with high payout volumes reduce surprise risk.' },
      { label: 'Lower total cost', explanation: 'Beginners will likely need multiple attempts. A lower per-attempt fee limits damage during the learning curve.' },
    ],
    rankFirms: () => {
      return firms
        .map((f) => {
          let score = f.overallScore * 10
          if (!f.hasConsistencyRule) score += 15
          if (f.feeModel === 'one-time') score += 10
          if (f.drawdownType === 'static') score += 15
          else if (f.drawdownType === 'EOD-trailing') score += 8
          if (f.price50k <= 150) score += 10
          else if (f.price50k <= 175) score += 5
          if (f.trustpilotScore >= 4.4) score += 8
          if (f.trustpilotReviewCount >= 1000) score += 8
          return { firm: f, score }
        })
        .sort((a, b) => b.score - a.score)
        .map(({ firm }) => ({
          firm,
          highlight: !firm.hasConsistencyRule
            ? 'No consistency rule — P&L spikes don\'t create compliance traps'
            : firm.drawdownType !== 'intraday-trailing'
            ? 'EOD drawdown — floor only moves at close, not intraday'
            : 'Established track record',
        }))
    },
  },
  {
    slug: 'no-consistency-rule',
    title: 'Best Futures Prop Firms with No Consistency Rule (2026)',
    shortTitle: 'No Consistency Rule',
    seoDescription:
      'Futures prop firms ranked for traders who concentrate P&L around specific sessions or macro events. No 30% cap, no daily distribution requirements.',
    intro:
      'The consistency rule — most commonly Apex\'s 30% cap — is the single most commonly cited reason traders switch firms. If your edge fires on specific events (FOMC, CPI, NFP) or concentrates P&L into one or two high-conviction sessions per week, a consistency rule doesn\'t just add friction — it makes your strategy structurally unpassable. Every firm listed here has zero consistency rule.',
    criteria: [
      { label: 'No daily profit cap', explanation: 'All profits from any session count equally toward your target.' },
      { label: 'News trading policy', explanation: 'Some no-consistency-rule firms still restrict trading around news. Listed where relevant.' },
      { label: 'Overall rule quality', explanation: 'No consistency rule is necessary but not sufficient. Drawdown type and other rules still matter.' },
    ],
    rankFirms: () => {
      return firms
        .filter((f) => !f.hasConsistencyRule)
        .map((f) => {
          let score = f.overallScore * 10
          if (f.newsTrading === 'allowed') score += 20
          else if (f.newsTrading === 'restricted') score += 5
          if (f.holdOverWeekend) score += 8
          if (f.drawdownType === 'static') score += 10
          else if (f.drawdownType === 'EOD-trailing') score += 5
          if (f.feeModel === 'one-time') score += 8
          return { firm: f, score }
        })
        .sort((a, b) => b.score - a.score)
        .map(({ firm }) => ({
          firm,
          highlight:
            firm.newsTrading === 'allowed'
              ? 'No consistency rule + news trading allowed — maximum event flexibility'
              : 'No consistency rule — single-session spikes count in full',
        }))
    },
  },
  {
    slug: 'cheapest',
    title: 'Cheapest Futures Prop Firm Evaluations: True Cost Ranked (2026)',
    shortTitle: 'Cheapest True Cost',
    seoDescription:
      'Ranked by true cost to funded — not just headline eval fee. Includes pass rate adjustments, subscription model compounding, and reset frequency.',
    intro:
      'The cheapest headline eval fee is rarely the cheapest path to funded. Subscription models compound with each slow month. Low pass rates multiply one-time fees. This ranking orders firms by expected total spend before reaching a funded account — not by the sticker price on their homepage. All prices are base rate (no promo). Note: Apex specifically runs frequent 70–80% promos that change its effective cost dramatically.',
    criteria: [
      { label: 'Headline eval fee', explanation: 'The base price for the 50K evaluation.' },
      { label: 'Fee model', explanation: 'One-time fees scale linearly with attempts. Subscription models compound with time.' },
      { label: 'Rule friendliness', explanation: 'More restrictive rules = higher expected attempt count = higher true cost.' },
    ],
    rankFirms: () => {
      return firms
        .map((f) => {
          // True cost model: expected_attempts × fee
          // Subscription: assume 2 months/attempt
          const ruleMultiplier = f.hasConsistencyRule ? 1.4 : f.newsTrading === 'prohibited' ? 1.3 : 1.0
          const effectiveFee = f.feeModel === 'subscription' ? (f.monthlyPrice50k ?? f.price50k) * 2 : f.price50k
          const expectedAttempts = 4 * ruleMultiplier
          const trueCost = effectiveFee * expectedAttempts
          return { firm: f, trueCost }
        })
        .sort((a, b) => a.trueCost - b.trueCost)
        .map(({ firm, trueCost }) => ({
          firm,
          highlight: `Est. true cost to funded: ~$${Math.round(trueCost).toLocaleString()} (4 avg. attempts)`,
        }))
    },
  },
  {
    slug: 'nq-traders',
    title: 'Best Futures Prop Firms for NQ/MNQ Traders (2026)',
    shortTitle: 'Best for NQ/MNQ',
    seoDescription:
      'NQ and MNQ traders face specific rule conflicts: consistency caps on spike days, news restrictions on high-conviction FOMC trades, and drawdown sensitivity during volatility expansion. Ranked for NQ strategy compatibility.',
    intro:
      'NQ is the most volatile major futures contract. A 1% move in the Nasdaq represents 150+ NQ points — a $3,000+ swing per contract. Prop firm rules that are manageable on ES become genuinely dangerous on NQ. The consistency rule is most harmful here: NQ traders naturally generate outsized single-day profits on macro events. News restrictions cut off the highest-probability NQ setups. And intraday trailing drawdowns are uniquely punishing when NQ makes a violent 100-point intraday reversal.',
    criteria: [
      { label: 'News trading policy', explanation: 'NQ\'s biggest moves happen at FOMC, CPI, and NFP. Restrictions directly cut off the highest-edge NQ setups.' },
      { label: 'No consistency rule', explanation: 'NQ spike days — especially on macro events — naturally produce outsized single-day P&L that trips consistency caps.' },
      { label: 'Drawdown type', explanation: 'NQ intraday ranges are larger than ES. Intraday trailing drawdown is disproportionately punishing on high-volatility NQ sessions.' },
      { label: 'Weekend holds', explanation: 'NQ gap risk is real. Weekend hold permission matters more for NQ than for less volatile contracts.' },
    ],
    rankFirms: () => {
      return firms
        .map((f) => {
          let score = f.overallScore * 10
          if (f.newsTrading === 'allowed') score += 30
          else if (f.newsTrading === 'restricted') score += 0
          else score -= 20
          if (!f.hasConsistencyRule) score += 25
          else score -= 15
          if (f.drawdownType === 'intraday-trailing') score -= 20
          else if (f.drawdownType === 'EOD-trailing') score += 5
          else score += 12
          if (f.holdOverWeekend) score += 8
          return { firm: f, score }
        })
        .sort((a, b) => b.score - a.score)
        .map(({ firm }) => ({
          firm,
          highlight:
            firm.newsTrading === 'allowed' && !firm.hasConsistencyRule
              ? 'Optimal NQ fit: no consistency rule + news trading allowed'
              : firm.newsTrading === 'allowed'
              ? 'News trading allowed — NQ event setups fully permitted'
              : !firm.hasConsistencyRule
              ? 'No consistency rule — NQ spike days count in full'
              : 'News restriction applies — trade reaction, not the print',
        }))
    },
  },
]

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug)
}

export function getAllCategorySlugs(): string[] {
  return categories.map((c) => c.slug)
}
