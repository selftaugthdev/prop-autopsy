export type FirmStatus = 'active' | 'paused_payouts' | 'closed' | 'under_review'
export type EvalType = 'one-step' | 'two-step' | 'instant'
export type FeeModel = 'one-time' | 'subscription'
export type DrawdownType = 'EOD-trailing' | 'intraday-trailing' | 'static'
export type NewsTradingPolicy = 'allowed' | 'restricted' | 'prohibited'
// sim = trades execute on a simulated account, not hitting the exchange (no CME pro data fee)
// live = trades go to the actual exchange (CME professional data fee applies)
export type FundingType = 'sim' | 'live'

export interface Firm {
  name: string
  slug: string
  tagline: string
  status: FirmStatus
  reportNumber: string

  // Evaluation
  fundingType: FundingType
  evalType: EvalType
  feeModel: FeeModel
  accountSizes: number[]
  price50k: number
  monthlyPrice50k?: number

  // Rules
  drawdownType: DrawdownType
  drawdownAmount: number
  profitTarget: number
  hasConsistencyRule: boolean
  consistencyRuleDetail: string
  hasDailyLossLimit: boolean
  dailyLossLimit: number
  newsTrading: NewsTradingPolicy
  newsTradingDetail: string
  holdOverWeekend: boolean

  // Payouts
  profitSplit: number
  firstPayoutTarget: number
  payoutCadence: string
  payoutSpeed: string
  payoutMethods: string[]

  // Affiliate
  hasAffiliateProgram: boolean
  affiliateCommission: string
  affiliateProgramOpen: boolean

  // Meta
  trustpilotScore: number
  trustpilotReviewCount: number
  lastVerified: string

  // Review content
  overallScore: number
  verdict: string
  pros: string[]
  cons: string[]
  pricing: string
  drawdownRules: string
  consistencyRules: string
  payoutExperience: string
  macroFit: string
  failureScenarios: string[]
  bottomLine: string
  whoIsItFor: string
}

export interface Post {
  title: string
  slug: string
  publishedAt: string
  excerpt: string
  category: 'failure-analysis' | 'comparison' | 'true-cost' | 'rule-changes' | 'macro-fit'
  readTime: number
  content: PostSection[]
}

export interface PostSection {
  heading?: string
  body: string
}
