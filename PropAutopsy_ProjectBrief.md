# PropAutopsy — Project Brief

> The honest futures prop firm review site. We cut open the firms so you don't get cut down.

---

## Concept & Positioning

**Core angle:** Forensic, trader-first reviews of futures prop firms written by someone who actually trades them. Not discount-code aggregation. Not affiliate-first fluff. Real failure analysis, true cost modeling, and regime-specific fit.

**Tagline options:**
- *We cut open the firms so you don't get cut down.*
- *Forensic reviews for funded futures traders.*
- *No codes. No fluff. Just the autopsy.*

**Target audience:** Retail futures traders evaluating prop firms — NQ/MNQ, ES/MES traders, anyone who has blown an account or is about to buy their first eval.

**Differentiation vs competitors:**
- PropTradingVibes: deep rules coverage but weak on macro/volatility context
- DamnPropFirms: discount-code aggregator, low analytical depth
- Prop Firm Match: directory/comparison table, no editorial voice
- SaveOnPropFirms: deal-focused
- ImanTrading: YouTube-first, surface-level site

**PropAutopsy owns:** failure analysis, true cost modeling, macro-aware firm fit, and radical transparency on affiliate relationships.

---

## Tech Stack

### Framework
**Next.js 14+ (App Router)** — deployed on Vercel.
- App Router for layouts, loading states, and server components
- TypeScript throughout
- Tailwind CSS for styling

### CMS Recommendation: **Sanity**
Best fit for this use case because:
- Free tier is generous (enough for a solo site at launch)
- Structured content schemas let you model firm data (rules, pricing, payout info) separately from editorial prose
- GROQ queries are fast and flexible
- Live preview works well with Next.js
- Easy to update firm data when rules change without touching code
- Sanity Studio runs at `/studio` route inside your Next.js app

Alternatives if you want simpler: **MDX files in the repo** work fine early on but become painful when you need to update firm data across 15+ firms. Sanity scales better.

### Newsletter
**Beehiiv** — keep it fully separate from the site infra.
- Embed the signup form on the site via Beehiiv's embed snippet
- Use Beehiiv's API to sync subscribers if you want a custom form UI
- Beehiiv handles deliverability, analytics, monetization (boosts) natively
- Do NOT try to build your own newsletter infra — Beehiiv is the right call here

### Other Stack Pieces
| Purpose | Tool |
|---|---|
| Hosting | Vercel (free tier to start) |
| Database (firm status tracker, user-submitted data) | Vercel Postgres or PlanetScale (MySQL) |
| Auth (if you add member features later) | NextAuth.js |
| Analytics | Plausible (privacy-first, fits the honest brand) or Vercel Analytics |
| Search | Algolia free tier or Fuse.js for client-side search |
| Email transactional | Resend (for contact forms, alerts) |
| Affiliate link management | Lasso or manual via a `/go/[firm]` redirect route |
| OG image generation | Vercel OG (`@vercel/og`) |
| Forms | React Hook Form + Zod |

### Repo Structure
```
propautopsy/
├── app/
│   ├── page.tsx                  # Homepage
│   ├── firms/
│   │   ├── page.tsx              # All firms index
│   │   └── [slug]/
│   │       └── page.tsx          # Individual firm review
│   ├── compare/
│   │   └── page.tsx              # Comparison table
│   ├── calculator/
│   │   └── page.tsx              # True Cost Calculator
│   ├── blog/
│   │   └── [slug]/page.tsx       # Articles / analysis
│   ├── newsletter/
│   │   └── page.tsx              # Newsletter landing
│   └── about/
│       └── page.tsx              # Transparency / about
├── components/
│   ├── FirmCard.tsx
│   ├── ComparisonTable.tsx
│   ├── TrueCostCalculator.tsx
│   ├── FirmStatusBadge.tsx
│   └── AffiliateDisclosure.tsx
├── lib/
│   ├── sanity.ts                 # Sanity client
│   └── firms.ts                  # Firm data helpers
├── sanity/
│   └── schemas/
│       ├── firm.ts
│       ├── review.ts
│       └── post.ts
└── public/
```

---

## Sanity Content Schemas

### Firm Schema (core data model)
```ts
// Fields to model per firm:
name: string
slug: string
logo: image
status: 'active' | 'paused_payouts' | 'closed' | 'under_review'
affiliateLink: url
affiliateCommission: string  // e.g. "15% lifetime"
hasAffiliateProgram: boolean
affiliateApplyUrl: url

// Evaluation
evalType: 'one-step' | 'two-step' | 'instant'
feeModel: 'one-time' | 'subscription'
accountSizes: array of numbers
startingPrice: number  // cheapest 50K equivalent

// Rules
drawdownType: 'EOD-trailing' | 'intraday-trailing' | 'static'
drawdownAmount: number
hasConsistencyRule: boolean
consistencyRuleDetail: text
hasDailyLossLimit: boolean
newsTrading: 'allowed' | 'restricted' | 'prohibited'
holdOverWeekend: boolean

// Payouts
profitSplit: number  // e.g. 90
firstPayoutTarget: number
payoutCadence: string  // e.g. "daily" / "weekly" / "on request"
payoutSpeed: string  // e.g. "under 24h"
payoutMethods: array of strings

// Affiliate
affiliateCommission: string
affiliateApplyUrl: url
affiliateProgramOpen: boolean

// Meta
trustpilotScore: number
trustpilotReviewCount: number
lastVerified: date
reviewBody: block content  // rich text, the actual review
```

### Post Schema (articles/analysis)
Standard blog schema: title, slug, publishedAt, body (block content), seo fields.

---

## Site Pages & Features

### 1. Homepage
- Hero: positioning statement + CTA to comparison table or latest review
- "Latest Autopsy" (most recent firm review)
- Firm status ticker (active / paused payouts / closed)
- Newsletter embed (Beehiiv)
- Credibility bar: "Written by an active NQ/MNQ trader. No paid placements."

### 2. Firm Reviews (`/firms/[slug]`)
Structure per review:
- **Verdict box** at top: 1-paragraph summary, overall score, key pros/cons
- **The Autopsy** sections:
  - Pricing & True Cost
  - Drawdown Rules (with failure scenarios, not just the raw numbers)
  - Consistency Rules in Practice
  - Payout Experience
  - Macro/Volatility Fit (which market conditions this firm punishes or rewards)
  - Affiliate Disclosure (transparent, visible, not buried)
  - Last Verified date
- **Failure Scenarios** section: specific examples of how accounts get blown at this firm
- **Bottom line:** who this firm is actually for

### 3. Comparison Table (`/compare`)
Filterable by:
- Drawdown type
- Fee model (one-time vs subscription)
- Consistency rule (yes/no)
- Payout cadence
- News trading allowed
- Has affiliate program

Columns: Firm, 50K price, Drawdown, Consistency rule, Payout split, Payout speed, Status, Affiliate %

### 4. True Cost Calculator (`/calculator`)
Inputs:
- Firm (dropdown)
- Account size
- Estimated pass rate (slider: 1-in-1 to 1-in-10)
- Expected resets before passing

Output:
- Total likely spend before funded
- Monthly subscription cost to funded (if applicable)
- Break-even trades at funded account

This is a genuine tool that doesn't exist anywhere else and will drive SEO and links.

### 5. Firm Status Tracker
A simple dashboard showing each firm's current status:
- ✅ Active & paying normally
- ⚠️ Reports of slow payouts
- 🔴 Payouts paused / firm closed

Updated manually or via community reports. This becomes a go-to resource when a firm has issues -- which happens regularly in this space.

### 6. Blog / Analysis (`/blog`)
Content pillars:
- Failure analysis ("Why traders blow Apex accounts on FOMC week")
- Macro calendar + firm rule fit ("Best firms to trade during earnings season")
- Rule change tracking ("Topstep just changed X -- here's what it means")
- True cost deep dives per firm
- Comparison posts ("Apex vs Tradeify: which survives a bad NQ week")

### 7. Newsletter Landing (`/newsletter`)
- Beehiiv embed
- What subscribers get: rule changes, promo windows, weekly firm status updates, macro calendar + firm fit
- Archive of past issues

### 8. About / Transparency (`/about`)
- Your background as an NQ/MNQ trader
- How reviews are conducted
- Full affiliate disclosure: list every firm you have an affiliate relationship with, the commission rate, and a statement that it does not influence review scores
- Review methodology

---

## Monetization

### Phase 1 (launch)
- Affiliate commissions via `/go/[firm]` redirect links
- Priority: apply to Tradeify, TradeDay, TakeProfitTrader first (open applications, clear tiers)
- Then Apex and Topstep once you have traffic to show

### Phase 2 (3-6 months)
- Beehiiv newsletter monetization (Boosts — other newsletters pay to be recommended to your subscribers)
- Sponsored newsletter slots (firms pay for a mention, clearly disclosed)

### Phase 3 (scale)
- Premium newsletter tier: early rule change alerts, promo window timing, weekly macro + firm fit briefing
- Possibly a community (Discord) gated behind newsletter subscription

### Affiliate Link Management
Use a `/go/[firm]` redirect route in Next.js. This:
- Keeps your links clean (propautopsy.com/go/apex)
- Lets you swap affiliate URLs without updating every page
- Makes it easy to track clicks via Vercel Analytics or Plausible

```ts
// app/go/[firm]/route.ts
const affiliateLinks: Record<string, string> = {
  apex: 'https://apextraderfunding.com/?ref=YOURCODE',
  tradeify: 'https://tradeify.co/?ref=YOURCODE',
  tradeday: 'https://tradeday.com/?ref=YOURCODE',
  // etc
}

export async function GET(req: Request, { params }: { params: { firm: string } }) {
  const url = affiliateLinks[params.firm]
  if (!url) return new Response('Not found', { status: 404 })
  return Response.redirect(url, 302)
}
```

---

## SEO Strategy

### Target keywords
- "[firm name] review 2026"
- "[firm name] vs [firm name]"
- "best futures prop firm"
- "futures prop firm true cost"
- "why did I blow my prop firm account"
- "[firm name] payout problems"
- "futures prop firm FOMC rules"

### Technical SEO
- Static generation for all firm pages (`generateStaticParams`)
- Dynamic OG images per firm via `@vercel/og`
- Schema markup: `Review` and `FAQPage` structured data
- Sitemap via `next-sitemap`
- Fast Core Web Vitals (Vercel edge + image optimization)

### Content SEO
- Each firm review targets "[firm name] review" as primary keyword
- Comparison table targets "best futures prop firm comparison"
- Calculator targets "futures prop firm true cost calculator"
- Blog posts target long-tail failure/scenario queries

---

## Launch Checklist

- [ ] Register propautopsy.com
- [ ] Set up Next.js 14 project with TypeScript + Tailwind
- [ ] Set up Sanity project, define firm + post schemas
- [ ] Deploy to Vercel, connect domain
- [ ] Set up Beehiiv account, configure embed
- [ ] Set up Plausible analytics
- [ ] Write 5 firm reviews at launch (suggested: Apex, Tradeify, TradeDay, Topstep, MyFundedFutures)
- [ ] Build comparison table with those 5 firms
- [ ] Build True Cost Calculator (even a basic version)
- [ ] Set up `/go/[firm]` redirect routes
- [ ] Write Transparency/About page
- [ ] Apply to affiliate programs: Tradeify, TradeDay, TakeProfitTrader
- [ ] Set up Beehiiv newsletter, write issue #1
- [ ] Submit sitemap to Google Search Console

---

## Competitor Reference

| Site | Strength | Weakness |
|---|---|---|
| PropTradingVibes | Deep rules, trades the firms | Weak on macro/volatility angle |
| DamnPropFirms | High traffic, discount codes | Pure affiliate, no analysis depth |
| Prop Firm Match | Clean comparison table | No editorial voice |
| SaveOnPropFirms | Deal aggregation | No original analysis |
| ImanTrading | YouTube audience | Site is secondary to channel |

**Your gap to own:** failure analysis + macro-aware firm fit + forensic true cost modeling + radical transparency.

---

*Last updated: May 2026*
