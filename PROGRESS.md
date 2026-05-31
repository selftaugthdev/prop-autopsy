# PropAutopsy — Build Progress

> Summary of everything built. Last updated: May 31 2026.

---

## Tech Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 15 (App Router, TypeScript) |
| Styling | Tailwind CSS v3 |
| Icons | Lucide React |
| Utilities | clsx |
| Hosting | Vercel (deploy from GitHub) |
| CMS | None yet — all data in static `lib/` files |
| Newsletter | Beehiiv (embed placeholder in `/newsletter`) |
| Repo | `git@github.com:selftaugthdev/prop-autopsy.git` |

---

## Routes

| Route | Type | Description |
|---|---|---|
| `/` | Static | Homepage — hero, firm status board, latest autopsy, analysis preview |
| `/firms` | Static | All firm reviews, sorted by score |
| `/firms/[slug]` | SSG | Individual forensic firm review |
| `/compare` | Static | Filterable + sortable comparison table (client) |
| `/best` | Static | Hub page linking to all "best for X" ranking pages |
| `/best/[category]` | SSG | Ranked firm lists per trader profile |
| `/calculator` | Static | Tabbed calculator hub (client) |
| `/quiz` | Static | 5-question firm finder quiz (client) |
| `/countries` | Static | Country eligibility guide, 60 countries (client) |
| `/rule-changes` | Static | Rule change tracker feed (client) |
| `/hidden-costs` | Static | Full cost breakdown guide |
| `/payouts` | Static | Payout track record + red flag patterns |
| `/blog` | Static | Analysis post index |
| `/blog/[slug]` | SSG | Individual analysis post |
| `/newsletter` | Static | Newsletter landing (Beehiiv embed placeholder) |
| `/about` | Static | Transparency + full affiliate disclosure |
| `/gex-converter` | Static | QQQ→NQ and SPY→ES options level converter (client) |
| `/go/[firm]` | Dynamic | Affiliate redirect route |

---

## Components

| File | Type | Description |
|---|---|---|
| `Navigation.tsx` | Client | Sticky nav with mobile hamburger |
| `Footer.tsx` | Server | Footer with full link index + disclosure |
| `FirmCard.tsx` | Server | Firm summary card used on index and homepage |
| `FirmStatusBadge.tsx` | Server | Active / paused / closed / under review badge |
| `AffiliateDisclosure.tsx` | Server | Per-review affiliate relationship disclosure |
| `ComparisonTable.tsx` | Client | Filterable + sortable firm comparison table |
| `TrueCostCalculator.tsx` | Client | Eval fee × attempts cost model |
| `NQRiskCalculator.tsx` | Client | Max contracts by drawdown / daily limit / risk % |
| `ConsistencyCalculator.tsx` | Client | Compliance checker for Apex-style 30% rule |
| `ProfitSplitConverter.tsx` | Client | Gross profit → net after split + fees + tax |

> The GEX converter is a self-contained page component (`app/gex-converter/page.tsx`) with no separate component file.

---

## Data Files (`lib/`)

| File | Description |
|---|---|
| `types.ts` | TypeScript interfaces for Firm, Post, FundingType, etc. |
| `firms.ts` | All firm data + helper functions |
| `posts.ts` | Blog post data + helpers |
| `categories.ts` | "Best for X" ranking logic and category definitions |
| `ruleChanges.ts` | Rule change tracker data structure + entries |
| `countries.ts` | Country eligibility data + flag emoji helper |

---

## Firms Reviewed (8 total)

| # | Firm | Slug | Score | Status |
|---|---|---|---|---|
| 001 | Apex Trader Funding | `apex` | 8.2 | Active |
| 002 | Tradeify | `tradeify` | 8.5 | Active |
| 003 | TradeDay | `tradeday` | 7.8 | Active |
| 004 | Topstep | `topstep` | 6.8 | Active |
| 005 | My Funded Futures | `myfundedfutures` | 7.5 | Active |
| 006 | TakeProfitTrader | `takeprofittrader` | 7.6 | Active |
| 007 | Earn2Trade | `earn2trade` | 7.0 | Active |
| 008 | Bulenox | `bulenox` | 7.9 | Active |

> **All 8 firms are sim-funded.** No CME professional data fees apply at any reviewed firm.

---

## Calculator Tabs (`/calculator`)

| Tab | What it does |
|---|---|
| True Cost | (attempts + resets) × eval fee → total before funded |
| NQ/MNQ Position Size | Stop loss × contracts → max size within firm drawdown rules |
| Consistency Rule | Biggest day as % of total → compliant? How much more needed? |
| Profit Split | Gross → split → payout fee → SE tax → income tax → net take-home + reverse calc |

---

## Standalone Tools

| Route | Description |
|---|---|
| `/gex-converter` | Converts QQQ/SPY options and GEX levels to NQ/ES futures price equivalents. Enter live reference prices to derive the exact current multiplier. Supports QQQ→NQ, SPY→ES, and inverse directions. Level types: Gamma Flip, Call Wall, Put Wall, Vol Trigger, HV Trigger, Key Level, Custom. Copy-all to clipboard. |

---

## "Best For" Categories (`/best/[category]`)

| Slug | Title |
|---|---|
| `beginners` | Best Futures Prop Firms for Beginners |
| `no-consistency-rule` | Best Firms with No Consistency Rule |
| `cheapest` | Cheapest True Cost (headline fee + rule penalties) |
| `nq-traders` | Best Firms for NQ/MNQ Traders |

---

## Blog Posts (3 — all placeholder content)

| Slug | Category |
|---|---|
| `apex-fomc-failure-analysis` | Failure Analysis |
| `true-cost-prop-firm-evaluations` | True Cost |
| `apex-vs-tradeify-bad-nq-week` | Comparison |

---

## What Needs Real Data Before Launch

### High priority — swap before going live

- **All 8 firm reviews** — prices, drawdown rules, payout speeds, split percentages, and all specific numbers need to be verified against current firm websites. Use `FIRM_REVIEW_TEMPLATE.md` to collect data per firm.
- **Rule Change Tracker** — `lib/ruleChanges.ts` contains 5 placeholder entries marked with `placeholder: true`. Replace with verified entries and set `placeholder: false`. Remove the placeholder banner in `app/rule-changes/page.tsx` once real entries are live.
- **Affiliate links** — `lib/firms.ts` → `affiliateLinks` object. Replace base URLs with your actual affiliate tracking URLs once program applications are approved.
- **Newsletter embed** — `app/newsletter/page.tsx` has a static form placeholder. Replace the `<input>` + `<button>` block with your Beehiiv embed snippet.

### Medium priority — improve before traffic scales

- **Country eligibility** — `lib/countries.ts` has ~15 countries marked `status: 'verify'`. Update these with confirmed firm policies using the firm support teams or community research.
- **Blog posts** — The 3 existing posts were AI-generated from training data. Rewrite with your own analysis and current market context.
- **Payout proof** — `app/payouts/page.tsx` currently links to Reddit for community verification. Populate with real verified payout data as you collect it.
- **Trustpilot scores** — `trustpilotScore` and `trustpilotReviewCount` fields in `lib/firms.ts` are approximated. Update with live values.

### Low priority — future additions

- **Discord** — Community flywheel (to add when traffic justifies it)
- **Firm post-mortems** — Forensic autopsies of closed firms (Funded Engineer, TopstepX, etc.)
- **Sitemap** — Add `next-sitemap` for Google Search Console submission
- **OG images** — Dynamic OG images via `@vercel/og` for firm review pages
- **Schema markup** — `Review` + `FAQPage` structured data on firm pages
- **More firms** — Use `FIRM_REVIEW_TEMPLATE.md` to onboard new firms

---

## Adding a New Firm

1. Fill in `FIRM_REVIEW_TEMPLATE.md` with verified data
2. Add the completed object to the `firms` array in `lib/firms.ts`
3. Add the affiliate URL to `affiliateLinks` in `lib/firms.ts`
4. The following update automatically: firm index, comparison table, all calculators, best-for rankings, quiz, payout tracker, country guide firm links

No other files need touching.

---

## Adding a Rule Change

1. Open `lib/ruleChanges.ts`
2. Add an entry to the `ruleChanges` array following the existing structure
3. Set `verified: true` and `placeholder: false` (or omit `placeholder`)
4. The tracker page renders it automatically, sorted by date descending

---

## Navigation Structure

**Desktop nav:** Firms · Best For · Compare · Tools · Rule Changes · Analysis

**Desktop CTA:** Find My Firm → `/quiz`

**Mobile:** Hamburger menu with all links + Payout Tracker + About

**Footer columns:** Reviews (all 8 firms) · Tools (all utility pages)

---

## Deployment

Site is not yet deployed to Vercel. To deploy:

```bash
# Connect repo in Vercel dashboard:
# https://vercel.com/new → Import Git Repository
# → selftaugthdev/prop-autopsy
# → Framework: Next.js (auto-detected)
# → Deploy
```

No environment variables required for the current build (no CMS, no external APIs).
