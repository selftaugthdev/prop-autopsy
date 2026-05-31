// ─────────────────────────────────────────────────────────────────────────────
// IMPORTANT: All entries below are PLACEHOLDER EXAMPLES to illustrate the data
// structure. Replace with real, verified rule changes before publishing.
// Each entry should be sourced from an official firm email, website FAQ update,
// or direct confirmation from the firm's support team.
// ─────────────────────────────────────────────────────────────────────────────

export type RuleChangeSeverity = 'minor' | 'major' | 'critical'
export type RuleChangeCategory =
  | 'drawdown'
  | 'consistency'
  | 'news-trading'
  | 'payouts'
  | 'pricing'
  | 'platform'
  | 'firm-status'
  | 'weekend-holds'
  | 'other'

export interface RuleChange {
  id: string
  firmSlug: string
  firmName: string
  date: string                 // YYYY-MM-DD — date the change took effect
  announcedDate?: string       // YYYY-MM-DD — date the firm announced it (if different)
  severity: RuleChangeSeverity
  category: RuleChangeCategory
  title: string                // Short headline — what changed in plain English
  before?: string              // What the rule was before (omit if adding a new rule)
  after: string                // What the rule is now
  impact: string               // What this means practically for active traders
  affectsActiveEvals: boolean  // Does this apply to in-progress evaluations, or new ones only?
  source?: string              // Where this was confirmed
  verified: boolean            // Has PropAutopsy verified this directly?
  placeholder?: boolean        // Mark true on example entries — remove before publishing
}

// ─────────────────────────────────────────────────────────────────────────────
// PLACEHOLDER ENTRIES — replace with real data
// ─────────────────────────────────────────────────────────────────────────────

export const ruleChanges: RuleChange[] = [
  {
    id: 'example-001',
    firmSlug: 'apex',
    firmName: 'Apex Trader Funding',
    date: '2026-04-15',
    severity: 'major',
    category: 'consistency',
    title: '[EXAMPLE] Consistency rule enforcement clarified for partial-day sessions',
    before: 'No explicit guidance on how partial trading days (early close, system outages) counted toward the 30% cap.',
    after: 'Partial days now count as full days for consistency rule purposes. A $500 profit in a 30-minute session counts the same as $500 in a full session.',
    impact: 'Traders who relied on making short high-conviction trades on event days and closing early could now hit the 30% cap more easily. Adjust sizing on days when you plan to trade only a short window.',
    affectsActiveEvals: true,
    source: 'Apex FAQ update — April 2026',
    verified: false,
    placeholder: true,
  },
  {
    id: 'example-002',
    firmSlug: 'tradeify',
    firmName: 'Tradeify',
    date: '2026-03-20',
    severity: 'minor',
    category: 'payouts',
    title: '[EXAMPLE] Minimum payout threshold increased from $100 to $200',
    before: 'Funded traders could request payouts at a $100 minimum balance.',
    after: 'Minimum payout request threshold is now $200.',
    impact: 'Minor inconvenience for small accounts. Does not affect payout speed or method. Still one of the lower minimums in the industry.',
    affectsActiveEvals: false,
    source: 'Tradeify email to funded traders — March 2026',
    verified: false,
    placeholder: true,
  },
  {
    id: 'example-003',
    firmSlug: 'topstep',
    firmName: 'Topstep',
    date: '2026-02-01',
    severity: 'major',
    category: 'news-trading',
    title: '[EXAMPLE] News trading restriction window extended from 2 to 5 minutes',
    before: 'Positions had to be closed 2 minutes before and 2 minutes after major scheduled news events.',
    after: 'Blackout window extended to 5 minutes before and 5 minutes after designated news events.',
    impact: 'Significant impact on scalpers who traded the pre-news drift. The 5-minute pre-window cuts off a common NQ setup where price often makes a directional move 3–4 minutes before the release. Any position held in this window is flagged.',
    affectsActiveEvals: true,
    source: 'Topstep rule update email — February 2026',
    verified: false,
    placeholder: true,
  },
  {
    id: 'example-004',
    firmSlug: 'myfundedfutures',
    firmName: 'My Funded Futures',
    date: '2026-01-10',
    severity: 'critical',
    category: 'firm-status',
    title: '[EXAMPLE] Payout processing paused for 72 hours during payment processor transition',
    after: 'MFF paused payout processing for 72 hours while transitioning to a new payment provider. Existing payout requests were queued and processed after the transition.',
    impact: 'Funded traders with pending payout requests experienced a 3-day delay. No payouts were denied. Resolved without reported losses to traders.',
    affectsActiveEvals: false,
    source: 'MFF official Discord announcement — January 2026',
    verified: false,
    placeholder: true,
  },
  {
    id: 'example-005',
    firmSlug: 'tradeday',
    firmName: 'TradeDay',
    date: '2025-11-05',
    severity: 'minor',
    category: 'pricing',
    title: '[EXAMPLE] 50K evaluation price reduced from $165 to $150',
    before: '$165 one-time fee for the 50K evaluation.',
    after: '$150 one-time fee for the 50K evaluation.',
    impact: 'Positive change. $15 reduction per attempt. At a 4-attempt average, saves $60 before funded. Likely a competitive response to Tradeify and MFF pricing pressure.',
    affectsActiveEvals: false,
    source: 'TradeDay website pricing page — November 2025',
    verified: false,
    placeholder: true,
  },
]

export function getRuleChangesByFirm(firmSlug: string): RuleChange[] {
  return ruleChanges.filter((c) => c.firmSlug === firmSlug)
}

export function getSeverityLabel(severity: RuleChangeSeverity): string {
  const labels: Record<RuleChangeSeverity, string> = {
    minor: 'Minor',
    major: 'Major',
    critical: 'Critical',
  }
  return labels[severity]
}

export function getCategoryLabel(category: RuleChangeCategory): string {
  const labels: Record<RuleChangeCategory, string> = {
    drawdown: 'Drawdown',
    consistency: 'Consistency Rule',
    'news-trading': 'News Trading',
    payouts: 'Payouts',
    pricing: 'Pricing',
    platform: 'Platform',
    'firm-status': 'Firm Status',
    'weekend-holds': 'Weekend Holds',
    other: 'Other',
  }
  return labels[category]
}
