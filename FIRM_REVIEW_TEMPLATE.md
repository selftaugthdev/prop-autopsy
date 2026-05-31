# Firm Review Template

Use this template to gather all data needed to add a firm to `lib/firms.ts`.
Every field maps 1:1 to the TypeScript interface. Fill in all sections,
then paste into the firms array (or ask Claude to convert it).

---

## IDENTITY

**name:** [Full legal/brand name, e.g. "Apex Trader Funding"]
**slug:** [URL-safe lowercase, e.g. "apex" — used in /firms/[slug] and /go/[slug]]
**reportNumber:** [Sequential 3-digit string, e.g. "009"]
**tagline:** [One sentence — the honest 10-word summary of this firm's positioning]

---

## OPERATIONAL STATUS

**status:** [one of: active | paused_payouts | closed | under_review]
**lastVerified:** [Date you personally confirmed these details, YYYY-MM-DD]

---

## EVALUATION STRUCTURE

**fundingType:** [sim | live]
> sim = your trades do NOT hit the exchange (no CME professional data fee)
> live = your trades go to the actual exchange (CME pro data fee applies, ~$124+/mo)

**evalType:** [one-step | two-step | instant]

**feeModel:** [one-time | subscription]
> one-time = pay per attempt, no recurring charge
> subscription = monthly fee until you pass (e.g. Topstep, Earn2Trade)

**accountSizes:** [comma-separated list of available account sizes in dollars, e.g. 25000, 50000, 100000, 150000]

**price50k:** [Cost in USD for the 50K evaluation. If subscription, monthly cost.]
**monthlyPrice50k:** [Only fill if feeModel is "subscription". Monthly cost for 50K tier.]

---

## DRAWDOWN RULES

**drawdownType:** [EOD-trailing | intraday-trailing | static]
> EOD-trailing: floor moves up at end of day based on highest closing balance
> intraday-trailing: floor moves up in real time as balance rises during session (harshest)
> static: floor is fixed from initial account balance, never moves up

**drawdownAmount:** [Dollar amount, e.g. 2500]
> This is the max dollar distance between your account and the floor.
> For 50K EOD-trailing with $2,500 drawdown: initial floor is $47,500.

**profitTarget:** [Dollar amount needed to pass the eval, e.g. 3000]

**hasDailyLossLimit:** [true | false]
**dailyLossLimit:** [Dollar amount, e.g. 1000. Leave 0 if no daily limit.]

---

## TRADING RULES

**hasConsistencyRule:** [true | false]
**consistencyRuleDetail:**
> If true: describe the exact rule. E.g. "No single trading day can account
> for more than 30% of your total passing profits."
> If false: "No consistency rule."

**newsTrading:** [allowed | restricted | prohibited]
**newsTradingDetail:**
> If restricted: what exactly is the restriction?
> E.g. "Cannot hold positions 2 minutes before or after major scheduled news events."
> If allowed: "News trading is fully permitted. No blackout windows."
> If prohibited: describe what constitutes a prohibited news trade.

**holdOverWeekend:** [true | false]
> true = positions can be held from Friday close to Sunday/Monday open
> false = all positions must be closed before Friday market close

---

## PAYOUTS

**profitSplit:** [Number, e.g. 90 for 90%. Use the standard funded split, not promotional.]
> Note any tiered structure in the payoutExperience section below.

**firstPayoutTarget:** [Dollar amount before first payout is available, e.g. 3000]

**payoutCadence:** [e.g. "On request after $100 minimum" / "Weekly" / "Daily" / "On request after 10 trading days funded"]

**payoutSpeed:** [e.g. "1–3 business days" / "Same day" / "3–7 business days"]

**payoutMethods:** [comma-separated list, e.g. ACH, Wire, Crypto (USDC/USDT), Payroll]

---

## AFFILIATE PROGRAM

**hasAffiliateProgram:** [true | false]
**affiliateCommission:** [e.g. "10% per sale" / "15% recurring" / "N/A"]
**affiliateProgramOpen:** [true | false — is the program currently accepting new affiliates?]

---

## TRUST SIGNALS

**trustpilotScore:** [e.g. 4.4 — check live at trustpilot.com/review/[firm]]
**trustpilotReviewCount:** [e.g. 2800 — round to nearest 50 is fine]

---

## REVIEW SCORE

**overallScore:** [1.0–10.0, one decimal place]
> Scoring rubric (suggested weights):
> - Rule quality / trader-friendliness: 30%
> - Payout reliability & track record: 25%
> - Value (true cost vs. what you get): 20%
> - Drawdown structure: 15%
> - Customer support / community: 10%
>
> This score must be independent of affiliate status.

---

## PROSE SECTIONS
> Each section is displayed verbatim on the firm's review page.
> Write in second person ("you", "your") or third person — be consistent.
> Aim for the word counts given. Be specific — no vague generalities.

---

### VERDICT (~80–120 words)
One paragraph. The honest summary a friend who trades this firm would give you.
Lead with the core tradeoff. End with who it's for and who it isn't.

[Write verdict here]

---

### PROS (4–6 bullet points)
Each bullet = one genuine, specific advantage. No marketing language.
Start each with the feature, not a superlative.
Examples of good bullets:
- "No consistency rule — single-session spikes count in full"
- "EOD trailing drawdown — floor only adjusts at close, not intraday"
Bad: "Best firm in the industry!"

- [pro 1]
- [pro 2]
- [pro 3]
- [pro 4]
- [pro 5]

---

### CONS (3–5 bullet points)
Real disadvantages only. If a firm has no consistency rule, don't make up a con.
Be specific about what the con actually means for trading.

- [con 1]
- [con 2]
- [con 3]
- [con 4]

---

### PRICING (~100–150 words)
Cover:
- Exact current price for 50K (one-time or monthly)
- Other account sizes and their prices if notable
- Reset/reactivation fees if any
- Typical promo frequency and depth (e.g. "runs 70% off promos regularly")
- True cost estimate: at a realistic pass rate, what does the average trader spend before funded?
- Any hidden fees (platform fees, data fees, activation fees)

[Write pricing section here]

---

### DRAWDOWN RULES (~100–150 words)
Cover:
- Exact drawdown type (EOD-trailing / intraday-trailing / static) and what that means mechanically
- Dollar amount and how the floor is calculated (e.g. "initial floor on 50K is $47,500")
- How the floor moves (or doesn't) — give a concrete example
- Compare briefly to the industry standard if it's notably better or worse
- Any nuances (e.g. "trailing stops at the funded account level, not eval level")

[Write drawdown rules section here]

---

### CONSISTENCY RULES (~80–120 words)
Cover:
- Whether a consistency rule exists
- If yes: exact mechanics (30% cap? specific formula?)
- Practical impact: what trading behavior does it punish?
- If no: one sentence confirming and explaining why that matters

[Write consistency rules section here]

---

### PAYOUT EXPERIENCE (~100–150 words)
Cover:
- How payouts actually work step-by-step
- Minimum funded trading period before first payout (if any)
- Processing time (stated vs. community-reported reality)
- Payment methods and which are fastest
- Any notable positive or negative payout history
- Tax / documentation requirements (W-9? payroll? 1099?)

[Write payout experience here]

---

### MACRO / VOLATILITY FIT (~100–150 words)
Cover:
- Which market conditions this firm is well-suited to (e.g. trending days, low volatility grind, event-driven)
- Which market conditions are dangerous at this firm (e.g. "intraday trailing + FOMC spike = floor trap")
- How specific rules (consistency, news, drawdown type) interact with macro events
- Which contracts (NQ vs ES vs other) this firm is better or worse for

[Write macro fit section here]

---

### FAILURE SCENARIOS (2–4 scenarios)
Each scenario = a specific, realistic sequence of events that ends an eval account.
Format: one paragraph per scenario. Name the scenario if it helps.
Be specific about the mechanics — not "you might lose your account" but
"you're long NQ at 8:28 AM, CPI prints at 8:30, the news restriction fires, the account is flagged."

**Scenario 1: [name]**
[Describe specific failure sequence]

**Scenario 2: [name]**
[Describe specific failure sequence]

**Scenario 3: [name]** (optional)
[Describe specific failure sequence]

---

### BOTTOM LINE (~60–80 words)
Summarize the verdict in plain language. Who should seriously consider this firm.
Who should look elsewhere. What's the one thing that determines whether this
firm is right for a given trader.

[Write bottom line here]

---

### WHO IS IT FOR (1 sentence)
Finish this sentence: "Best for ___"
This appears as a pull-quote on the review page. Be specific.
Bad: "Anyone who wants to trade futures"
Good: "Event-driven NQ traders whose edge concentrates around macro releases and who want zero rule friction at a competitive price"

[Write who-is-it-for sentence here]

---

## COMPLETED EXAMPLE (Tradeify excerpt)

For reference, here's what a filled template looks like for one section:

**name:** Tradeify
**slug:** tradeify
**status:** active
**fundingType:** sim
**evalType:** two-step
**feeModel:** one-time
**price50k:** 97
**drawdownType:** static
**drawdownAmount:** 2500
**hasConsistencyRule:** false
**newsTrading:** allowed
**profitSplit:** 90
**overallScore:** 8.5

**verdict:**
Tradeify earns the top score among reviewed firms. No consistency rule, news trading
fully allowed, static (non-trailing) drawdown — three features that make it the
structural winner for macro-focused NQ traders. The lower price is genuine, not
just promo-dependent. The main risk is its shorter operating history vs Apex.

---

## NOTES FOR AI-ASSISTED COMPLETION

If you're asking an AI to help fill this template, give it this prompt:

> "Fill in the PropAutopsy firm review template below for [FIRM NAME].
> Use only information you can verify from the firm's current website at [URL].
> For every specific number (prices, drawdown amounts, profit targets, splits),
> quote the exact figure from their current pricing/rules page.
> For prose sections, focus on mechanics and failure modes — not marketing.
> Flag any field you are uncertain about with [VERIFY]."

Then manually check every [VERIFY] flag and every specific dollar figure
against the firm's live site before adding to the codebase.
