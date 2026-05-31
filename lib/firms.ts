import type { Firm } from './types'

export const firms: Firm[] = [
  {
    name: 'Apex Trader Funding',
    slug: 'apex',
    tagline: 'The most popular firm in futures prop. Solid infrastructure, strict consistency rule.',
    status: 'active',
    reportNumber: '001',
    evalType: 'one-step',
    feeModel: 'one-time',
    accountSizes: [25000, 50000, 100000, 150000, 250000, 300000],
    price50k: 167,
    drawdownType: 'EOD-trailing',
    drawdownAmount: 2500,
    profitTarget: 3000,
    hasConsistencyRule: true,
    consistencyRuleDetail: 'No single trading day can account for more than 30% of your total passing profits.',
    hasDailyLossLimit: true,
    dailyLossLimit: 1000,
    newsTrading: 'restricted',
    newsTradingDetail: 'Cannot hold positions 2 minutes before or after major scheduled news events.',
    holdOverWeekend: true,
    profitSplit: 100,
    firstPayoutTarget: 3000,
    payoutCadence: 'On request after $100 minimum',
    payoutSpeed: '1–3 business days',
    payoutMethods: ['Payroll / Pay stub', 'ACH', 'Wire'],
    hasAffiliateProgram: true,
    affiliateCommission: '10% per sale',
    affiliateProgramOpen: true,
    trustpilotScore: 4.4,
    trustpilotReviewCount: 2800,
    lastVerified: '2026-05-01',
    overallScore: 8.2,
    verdict:
      'Apex is the gold standard for a reason — massive liquidity, a proven track record, and a payout infrastructure that actually works. The catch is the 30% consistency rule, which trips up aggressive scalpers and anyone whose edge concentrates on one or two large days per week. If your P&L distributes across sessions, Apex is hard to beat at this price point.',
    pros: [
      '100% profit split on first $25K earned, then 90%',
      'EOD trailing drawdown — more forgiving than intraday',
      'Proven payout track record across thousands of traders',
      'Very active community with real payout verifications',
      'Frequent promotions bring the 50K eval below $50',
    ],
    cons: [
      '30% consistency rule punishes event-driven and spike traders',
      'News restriction window (2 min before/after) catches scalpers',
      'Payout via payroll system creates unnecessary tax complexity',
      'Customer support can slow during peak promo periods',
    ],
    pricing:
      'The 50K Apex evaluation costs $167 one-time. Apex runs aggressive promotions — often 70–80% off — that bring this below $50. Never pay full price; there\'s almost always a promo running. True cost depends on pass rate. At 1-in-5 attempts (realistic for most traders), you\'re looking at $835 at full price or $175–250 during a promo window.',
    drawdownRules:
      'Apex uses an EOD (end-of-day) trailing drawdown. The threshold locks in at the highest account balance achieved at market close — not intraday. For 50K, the drawdown limit is $2,500. An intraday spike that reverses before close won\'t move your floor up. This is meaningfully more forgiving than intraday trailing drawdowns used by firms like Topstep.',
    consistencyRules:
      'The 30% rule is Apex\'s defining constraint. If your total passing profit is $3,000, no single day can account for more than $900. If you trade an FOMC move for $2,000 in one session, you now need $4,667+ more just to allow that day to be ≤30% of total profits. For traders whose edge fires on one or two macro events per week, this is a structural handicap.',
    payoutExperience:
      'Apex processes payouts through a payroll provider, which means payment arrives like a payroll deposit — with W-9 and tax documentation. Most traders report funds within 1–3 business days. Few payout delays are publicly documented, which distinguishes Apex from smaller competitors. The payroll framing feels awkward but the money moves reliably.',
    macroFit:
      'Apex suits traders who distribute P&L evenly across multiple sessions. The EOD trailing drawdown is forgiving during choppy markets. However, the 30% consistency rule makes Apex a poor choice for FOMC, CPI, or NFP spike traders whose entire week\'s edge lives in one session.',
    failureScenarios: [
      'FOMC spike: You nail the Fed announcement for +$1,800 on a 50K account. The eval was otherwise flat at $200. That one day is now 90% of $2,000 in profits. You need $4,000+ more to get your total high enough that the $1,800 day drops to ≤30%. You\'ve overshot the target and must keep trading — increasing drawdown risk.',
      'EOD drawdown creep: You hit $52,000 at Monday close. Floor rises to $49,500. Tuesday closes at $49,800 — floor rises again to $49,800. You now have $0 buffer. One losing trade Wednesday morning blows the account.',
      'News restriction violation: You\'re long into CPI. The print hits at 8:30 AM. You\'re still in the position. Even if the trade was profitable, the news restriction violation disqualifies the account.',
    ],
    bottomLine:
      'Apex rewards consistent, session-spread traders. It punishes event traders, spike scalpers, and anyone who forgets the news window. At promo pricing, it\'s one of the best-value evaluations available — but don\'t confuse cheap with easy.',
    whoIsItFor:
      'Day traders with consistent daily P&L, multi-session scalpers, and traders whose edge doesn\'t concentrate on major macro catalysts.',
  },
  {
    name: 'Tradeify',
    slug: 'tradeify',
    tagline: 'Lower price, simpler rules. No consistency cap. Built for event-driven traders.',
    status: 'active',
    reportNumber: '002',
    evalType: 'two-step',
    feeModel: 'one-time',
    accountSizes: [50000, 100000, 150000],
    price50k: 97,
    drawdownType: 'static',
    drawdownAmount: 2500,
    profitTarget: 3000,
    hasConsistencyRule: false,
    consistencyRuleDetail: 'No consistency rule. All profits count equally regardless of session.',
    hasDailyLossLimit: true,
    dailyLossLimit: 1000,
    newsTrading: 'allowed',
    newsTradingDetail: 'News trading is fully permitted. No blackout windows around economic releases.',
    holdOverWeekend: true,
    profitSplit: 90,
    firstPayoutTarget: 3000,
    payoutCadence: 'On request after $100 minimum',
    payoutSpeed: '1–5 business days',
    payoutMethods: ['Crypto (USDC/USDT)', 'Bank wire', 'ACH'],
    hasAffiliateProgram: true,
    affiliateCommission: '15% per sale',
    affiliateProgramOpen: true,
    trustpilotScore: 4.5,
    trustpilotReviewCount: 1100,
    lastVerified: '2026-05-01',
    overallScore: 8.5,
    verdict:
      'Tradeify earns the top score among reviewed firms. No consistency rule, news trading fully allowed, static (non-trailing) drawdown — three features that make it the structural winner for macro-focused NQ traders. The lower price is genuine, not just promo-dependent. The main risk is its shorter operating history vs Apex.',
    pros: [
      'No consistency rule — one big day counts in full',
      'News trading explicitly permitted — no blackout windows',
      'Static drawdown — your floor never rises as profits grow',
      'Lowest base price ($97 vs $167 for 50K)',
      '90% split from day one, crypto payout option',
    ],
    cons: [
      'Shorter operating history than Apex or Topstep',
      'Smaller community — fewer public payout verifications',
      'Two-phase evaluation (Phase 1: 3% target, Phase 2: 2% target)',
      'Static drawdown means no additional buffer as account grows',
    ],
    pricing:
      'At $97 for the 50K evaluation, Tradeify is the most affordable option without relying on promo pricing. Two-step evaluation: Phase 1 targets $3,000 (3%), Phase 2 targets $2,000 (2%). Both phases have the same $2,500 static drawdown and $1,000 daily loss limit. At 1-in-3 pass rate: $291 before funded. The base price is simply cheap.',
    drawdownRules:
      'Tradeify uses a static drawdown — your $2,500 limit is calculated from your initial account balance and does not move. The floor stays at $47,500 regardless of how much you profit. This means you can\'t be "chased" by your own gains. The tradeoff: no additional protection as your account grows. Know your position size relative to that fixed floor.',
    consistencyRules:
      'No consistency rule. Every dollar of profit counts equally whether made in one session or spread across twenty. This makes Tradeify the default choice for traders who build their week around FOMC, CPI, or NFP — events where one big day can represent the entire month\'s edge.',
    payoutExperience:
      'Tradeify pays via crypto (USDC/USDT preferred), wire, or ACH. Payouts generally arrive within 1–5 business days. Crypto payouts are typically fastest. The payout infrastructure is smaller than Apex\'s but has been consistently reliable based on community feedback.',
    macroFit:
      'Tradeify is the best structural fit for macro-focused NQ traders. Static drawdown + no consistency rule + news trading allowed means you can build a strategy entirely around events without breaking any rule. A flat week before a big catalyst leaves you at maximum structural strength heading in.',
    failureScenarios: [
      'Static floor overconfidence: A $2,500 static limit on 50K means one bad day of -$2,500 ends the eval. At 15 contracts NQ, one adverse 16-point move wipes you. Position sizing discipline matters more, not less, with a static drawdown.',
      'Two-phase timing pressure: Traders who rush Phase 1 often approach Phase 2 overleveraged. Phase 2 has the same drawdown rules — a blowup here costs the same eval fee but adds more time spent.',
      'Trust gap: Tradeify\'s smaller community means less public precedent for edge cases. If a KYC rejection or payout dispute arises, there\'s less community knowledge to draw from.',
    ],
    bottomLine:
      'Tradeify is the structurally superior product for event-driven traders and anyone tired of Apex\'s 30% rule. If your edge concentrates around macro catalysts, Tradeify wins on rules alone. The only real risk is its shorter history.',
    whoIsItFor:
      'Event-driven traders, macro-focused NQ/MNQ scalpers, and traders who want maximum rule flexibility at the lowest price point.',
  },
  {
    name: 'TradeDay',
    slug: 'tradeday',
    tagline: 'Solid rules, no consistency cap, and a growing payout track record.',
    status: 'active',
    reportNumber: '003',
    evalType: 'one-step',
    feeModel: 'one-time',
    accountSizes: [10000, 25000, 50000, 75000, 100000, 150000, 200000],
    price50k: 150,
    drawdownType: 'EOD-trailing',
    drawdownAmount: 2000,
    profitTarget: 3000,
    hasConsistencyRule: false,
    consistencyRuleDetail: 'No consistency rule. TradeDay does not restrict how profits are distributed across sessions.',
    hasDailyLossLimit: true,
    dailyLossLimit: 1000,
    newsTrading: 'restricted',
    newsTradingDetail: 'Positions must be closed before designated news windows. No holds into major scheduled releases.',
    holdOverWeekend: false,
    profitSplit: 90,
    firstPayoutTarget: 3000,
    payoutCadence: 'On request',
    payoutSpeed: '1–7 business days',
    payoutMethods: ['Bank wire', 'ACH', 'Crypto'],
    hasAffiliateProgram: true,
    affiliateCommission: '20% per sale',
    affiliateProgramOpen: true,
    trustpilotScore: 4.6,
    trustpilotReviewCount: 890,
    lastVerified: '2026-05-01',
    overallScore: 7.8,
    verdict:
      'TradeDay occupies a solid middle position — no consistency rule, EOD trailing drawdown, one-step evaluation. The news restriction and no-weekend-hold policy limit strategy flexibility. The 20% affiliate commission means heavy affiliate promotion, so filter reviews accordingly. Reliable and honest, but not the best at any one dimension.',
    pros: [
      'No consistency rule — large single days count in full',
      '90% profit split from day one',
      'EOD trailing drawdown — forgiving during intraday swings',
      'Widest account size range (10K to 200K)',
      'High Trustpilot score with a growing review base',
    ],
    cons: [
      'No weekend holds — limits swing position strategies',
      'News restriction (no holding into major releases)',
      'EOD trailing drawdown — floor rises as you profit',
      '20% affiliate commission means review bias is possible',
    ],
    pricing:
      'TradeDay\'s 50K evaluation is $150 one-time. One-step: hit $3,000 profit without breaching the $2,000 EOD trailing drawdown or $1,000 daily loss limit. At 1-in-4 pass rate: $600 before funded. TradeDay runs occasional promos. The 20% affiliate commission means you\'ll see this firm pushed heavily by affiliates — weigh that context when reading reviews.',
    drawdownRules:
      'EOD trailing drawdown of $2,000. The floor adjusts at market close based on the highest closing balance. Initial floor on 50K is $48,000. This is slightly tighter than Apex\'s $2,500, meaning less room for error. The EOD structure protects you from intraday spikes raising the floor during the session.',
    consistencyRules:
      'No consistency rule. All profits from all sessions count equally. This is the key advantage over Apex for traders whose P&L concentrates on specific events or sessions. The absence of a consistency rule combined with the EOD drawdown makes TradeDay a middle-ground option between Apex and Tradeify.',
    payoutExperience:
      'TradeDay pays via wire, ACH, or crypto. Community reports suggest payouts arrive within 5–7 business days. No major widespread payout issues have been documented. The process is standard: hit minimum balance, submit request, receive funds. Growing track record.',
    macroFit:
      'TradeDay is a reasonable choice for most trading styles, with the exception of news event trading (restricted) and weekend holds (not allowed). The EOD trailing drawdown makes it more volatile-week-friendly than intraday trailing competitors. Best fit for traders coming from Apex who want to escape the consistency rule.',
    failureScenarios: [
      'Weekend hold violation: Trader holds an NQ position into Friday close, forgetting TradeDay\'s no-weekend-hold rule. Position is auto-liquidated or the account is flagged. An eval ends on a rule violation rather than a market loss.',
      'Drawdown tightness vs Apex: At $2,000 vs Apex\'s $2,500, there\'s $500 less buffer. A trader comfortable with Apex\'s parameters gets caught off-guard during a volatile session at TradeDay.',
      'News restriction timing: Trader enters a position 5 minutes before NFP expecting to manage manually. Market moves on whisper data pre-number. Stop is hit before the actual release — a rule-compliant entry results in a rule-compliant loss.',
    ],
    bottomLine:
      'TradeDay is reliable and honest. Not the best at any single feature, but not bad at anything. Best positioned as the Apex alternative for traders who need to escape the consistency rule without changing too much else.',
    whoIsItFor:
      'Traders exiting Apex specifically due to the consistency rule, who can adapt to no-weekend holds and news restrictions.',
  },
  {
    name: 'Topstep',
    slug: 'topstep',
    tagline: 'The original futures prop firm. Legacy track record. Subscription model. Strictest drawdown.',
    status: 'active',
    reportNumber: '004',
    evalType: 'one-step',
    feeModel: 'subscription',
    accountSizes: [50000, 100000, 150000],
    price50k: 165,
    monthlyPrice50k: 165,
    drawdownType: 'intraday-trailing',
    drawdownAmount: 2000,
    profitTarget: 3000,
    hasConsistencyRule: false,
    consistencyRuleDetail: 'No formal consistency rule, but intraday trailing drawdown enforces behavioral consistency implicitly.',
    hasDailyLossLimit: true,
    dailyLossLimit: 1000,
    newsTrading: 'restricted',
    newsTradingDetail: 'Restricted around designated news events. Positions during news windows are reviewed.',
    holdOverWeekend: false,
    profitSplit: 90,
    firstPayoutTarget: 3000,
    payoutCadence: 'On request',
    payoutSpeed: '3–7 business days',
    payoutMethods: ['ACH', 'Wire'],
    hasAffiliateProgram: true,
    affiliateCommission: '10% first month only',
    affiliateProgramOpen: false,
    trustpilotScore: 3.9,
    trustpilotReviewCount: 4200,
    lastVerified: '2026-05-01',
    overallScore: 6.8,
    verdict:
      'Topstep built this category and that credibility is real. But in 2026, the subscription model is a structural disadvantage that compounds against traders who need multiple attempts. The intraday trailing drawdown is the harshest available — an intraday spike in your favor permanently raises your floor, leaving you exposed to a reversal. The product design has not kept pace with competitors.',
    pros: [
      'Oldest firm in the space — highest verified payout volume',
      'Well-documented rules — almost no ambiguity',
      '90% profit split',
      'Strongest customer support reputation for funded accounts',
      'Institutional credibility for traders who need it',
    ],
    cons: [
      'Subscription model ($165/month) compounds cost on slow months',
      'Intraday trailing drawdown — harshest available',
      'No weekend holds',
      'Lowest affiliate commission — fewer motivated advocates',
      'Trustpilot score declining as competition intensifies',
    ],
    pricing:
      'Topstep charges $165/month for the 50K evaluation — ongoing until you pass or cancel. Three months to pass equals $495 before a funded account. If you blow and restart, the clock resets. vs Apex: 2 attempts × $167 = $334. Topstep at the same two-attempt average (2 months each) = $660. The subscription model is the single biggest structural disadvantage in 2026.',
    drawdownRules:
      'Topstep uses an intraday trailing drawdown of $2,000 — the harshest type available. Unlike EOD trailing, this floor adjusts in real-time as your equity rises during the session. If you\'re up $500 intraday, your floor immediately rises $500. If the trade reverses and you lose $800 from the intraday high, you\'ve blown the account. The "rip-and-reverse" sequence that volatile macro events create is uniquely devastating with intraday trailing.',
    consistencyRules:
      'No formal consistency rule. However, the intraday trailing drawdown creates implicit consistency pressure — large position sizes that create big intraday swings can leave you structurally vulnerable even when profitable on the session.',
    payoutExperience:
      'Topstep\'s payout track record is the strongest in the industry by raw volume. As the original firm, they\'ve processed more funded-account payouts than any competitor. ACH or wire within 3–7 business days. No major widespread payout issues in the firm\'s history. The payout reliability is Topstep\'s biggest genuine advantage.',
    macroFit:
      'The intraday trailing drawdown makes Topstep uniquely dangerous during volatile macro events. A violent CPI or FOMC reaction that spikes NQ in your direction and then reverses sharply — even if you exit profitably on the day — can leave your floor at a level where the next losing trade disqualifies the account. Best fit for low-volatility, grind-style strategies.',
    failureScenarios: [
      'The rip-and-reverse: Long NQ into CPI. Number prints hot, NQ spikes 80 points in your direction. Intraday floor rises immediately by the full spike amount. Market reverses — a common post-print pattern. You exit near breakeven for the day but your floor is now $800 higher than when you started. Remaining drawdown buffer: $1,200. Next losing trade ends the account.',
      'Subscription clock pressure: 3 weeks into month 2 ($330 spent). The eval isn\'t done. You trade with urgency, overlever, and blow the account on day 1 of month 3. Restart. The psychological cost of the subscription model is real.',
      'Weekend liquidation: A swing position held over Friday close is auto-liquidated. Not a P&L loss — a rule violation. Eval ends on a technicality.',
    ],
    bottomLine:
      'Topstep\'s payout track record earns a recommendation for one specific trader: experienced professionals who need institutional credibility and trade low-volatility grind strategies. For everyone else in 2026, the subscription model and intraday trailing drawdown are simply too expensive and too punishing.',
    whoIsItFor:
      'Experienced professional traders with consistent small-gain strategies who need legacy institutional credibility and are not price-sensitive.',
  },
  {
    name: 'My Funded Futures',
    slug: 'myfundedfutures',
    tagline: 'Best rule set in class. Shorter history. Growing trust. Worth watching.',
    status: 'active',
    reportNumber: '005',
    evalType: 'one-step',
    feeModel: 'one-time',
    accountSizes: [25000, 50000, 100000, 150000, 200000],
    price50k: 147,
    drawdownType: 'EOD-trailing',
    drawdownAmount: 2500,
    profitTarget: 3000,
    hasConsistencyRule: false,
    consistencyRuleDetail: 'No consistency rule. All profits count regardless of session.',
    hasDailyLossLimit: true,
    dailyLossLimit: 1000,
    newsTrading: 'allowed',
    newsTradingDetail: 'News trading is fully permitted. No restrictions around major economic releases.',
    holdOverWeekend: true,
    profitSplit: 100,
    firstPayoutTarget: 3000,
    payoutCadence: 'On request after minimum threshold',
    payoutSpeed: '1–5 business days',
    payoutMethods: ['Crypto (USDC/USDT)', 'Bank wire', 'ACH'],
    hasAffiliateProgram: true,
    affiliateCommission: '15% per sale',
    affiliateProgramOpen: true,
    trustpilotScore: 4.3,
    trustpilotReviewCount: 620,
    lastVerified: '2026-05-01',
    overallScore: 7.5,
    verdict:
      'My Funded Futures offers the most trader-friendly rule set reviewed: no consistency rule, news trading allowed, weekend holds permitted, EOD trailing drawdown, and a 100% profit split. On paper it beats Apex in every rule dimension. The only real question is counterparty confidence — fewer public payout verifications means more trust risk. If the track record continues to build positively, MFF becomes a serious Apex competitor.',
    pros: [
      '100% profit split',
      'No consistency rule',
      'News trading fully allowed',
      'Weekend holds permitted',
      'EOD trailing drawdown (same parameters as Apex)',
    ],
    cons: [
      'Shorter operating history — smaller payout verification sample',
      'Smaller community and less public dispute precedent',
      '100% split terms should be verified against current documentation',
      'Unknown stress behavior at scale or during market crises',
    ],
    pricing:
      'At $147 for the 50K evaluation (one-time, one-step), MFF is competitively priced between Tradeify and Apex. No monthly fees once funded. At 1-in-4 pass rate: $588 before funded. Occasional promotions bring the price lower. The rule set justifies a slight premium over Tradeify for traders who want the Apex-style EOD drawdown without any of Apex\'s restrictions.',
    drawdownRules:
      'MFF uses an EOD trailing drawdown of $2,500 — identical parameters to Apex. Floor adjusts only at market close. Initial floor on 50K: $47,500. Intraday spikes don\'t raise the floor in real-time. This is the most protective drawdown structure available, combined with the most permissive rule set.',
    consistencyRules:
      'No consistency rule. All profits from all sessions count equally. Combined with news trading allowed, this makes MFF the most structurally friendly option for any trading style that involves concentrated risk around macro events.',
    payoutExperience:
      'MFF pays via crypto (USDC/USDT preferred), wire, or ACH. Community feedback on payouts has been consistently positive but the sample size is smaller than established competitors. Crypto payouts are typically fastest. No major red flags have emerged — but track this actively in community forums before committing large sums.',
    macroFit:
      'MFF is the most accommodating structural environment for macro-focused NQ traders. EOD trailing + no consistency rule + news trading allowed + weekend holds = zero restrictions on strategy type. If your edge fires on FOMC, CPI, NFP, or earnings, MFF creates no obstacles.',
    failureScenarios: [
      'Counterparty risk: MFF\'s shorter history means less data on how the firm behaves under stress — high payout volumes, internal issues, or market crises. Traders funding large accounts at MFF are taking on more counterparty risk than at Apex or Topstep. Scale up positions only as the track record builds.',
      'EOD drawdown complacency: Even with news trading allowed, the EOD trailing drawdown still means a large profitable morning followed by a full afternoon reversal can lock in a floor that puts you at risk. Profit-taking discipline matters.',
      'Terms verification: The 100% split structure has specific terms that may evolve as the firm matures. Always verify current terms directly with the firm before assuming they match what you read in third-party reviews.',
    ],
    bottomLine:
      'MFF is the most rule-friendly option reviewed. The only thing holding it back from the top spot is operating history. Best for traders who want maximum flexibility and are comfortable with slightly higher counterparty trust requirements in exchange for zero rule constraints.',
    whoIsItFor:
      'Event-driven traders, macro-focused NQ scalpers, and anyone who wants maximum rule freedom with an Apex-equivalent drawdown structure.',
  },
]

export function getFirmBySlug(slug: string): Firm | undefined {
  return firms.find((f) => f.slug === slug)
}

export function getAllSlugs(): string[] {
  return firms.map((f) => f.slug)
}

export function getStatusLabel(status: Firm['status']): string {
  const labels: Record<Firm['status'], string> = {
    active: 'Active & Paying',
    paused_payouts: 'Payouts Paused',
    closed: 'Closed',
    under_review: 'Under Review',
  }
  return labels[status]
}

export function getDrawdownLabel(type: Firm['drawdownType']): string {
  const labels: Record<Firm['drawdownType'], string> = {
    'EOD-trailing': 'EOD Trailing',
    'intraday-trailing': 'Intraday Trailing',
    static: 'Static',
  }
  return labels[type]
}

export function getNewsTradingLabel(policy: Firm['newsTrading']): string {
  const labels: Record<Firm['newsTrading'], string> = {
    allowed: 'Allowed',
    restricted: 'Restricted',
    prohibited: 'Prohibited',
  }
  return labels[policy]
}

export const affiliateLinks: Record<string, string> = {
  apex: 'https://apextraderfunding.com/',
  tradeify: 'https://tradeify.co/',
  tradeday: 'https://tradeday.com/',
  topstep: 'https://topstep.com/',
  myfundedfutures: 'https://myfundedfutures.com/',
}
