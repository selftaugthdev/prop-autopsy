'use client'

import { useState, useMemo } from 'react'
import { firms } from '@/lib/firms'
import { Calculator, TrendingDown, DollarSign, Target } from 'lucide-react'

export default function TrueCostCalculator() {
  const [selectedSlug, setSelectedSlug] = useState('apex')
  const [accountSize, setAccountSize] = useState(50000)
  const [attempts, setAttempts] = useState(4)
  const [resets, setResets] = useState(1)

  const firm = firms.find((f) => f.slug === selectedSlug) ?? firms[0]

  const evalPrice = useMemo(() => {
    const prices50k = {
      apex: { 25000: 97, 50000: 167, 100000: 207, 150000: 247, 250000: 307, 300000: 347 },
      tradeify: { 50000: 97, 100000: 177, 150000: 217 },
      tradeday: { 10000: 49, 25000: 99, 50000: 150, 75000: 177, 100000: 207, 150000: 237, 200000: 267 },
      topstep: { 50000: 165, 100000: 215, 150000: 265 },
      myfundedfutures: { 25000: 97, 50000: 147, 100000: 197, 150000: 237, 200000: 277 },
    } as Record<string, Record<number, number>>
    return prices50k[firm.slug]?.[accountSize] ?? firm.price50k
  }, [firm, accountSize])

  const availableSizes = firm.accountSizes.filter(
    (s) =>
      ({
        apex: [25000, 50000, 100000, 150000, 250000, 300000],
        tradeify: [50000, 100000, 150000],
        tradeday: [10000, 25000, 50000, 75000, 100000, 150000, 200000],
        topstep: [50000, 100000, 150000],
        myfundedfutures: [25000, 50000, 100000, 150000, 200000],
      } as Record<string, number[]>)[firm.slug]?.includes(s)
  )

  const results = useMemo(() => {
    const totalAttempts = attempts + resets
    let totalSpend: number

    if (firm.feeModel === 'subscription') {
      const monthsPerAttempt = 2
      totalSpend = totalAttempts * monthsPerAttempt * (firm.monthlyPrice50k ?? firm.price50k)
    } else {
      totalSpend = totalAttempts * evalPrice
    }

    const breakEven = totalSpend * (100 / firm.profitSplit)
    const monthlyEquivalent = totalSpend / 3
    const tradeBreakEven = Math.ceil(breakEven / 200)

    return { totalSpend, breakEven, monthlyEquivalent, tradeBreakEven }
  }, [firm, evalPrice, attempts, resets])

  return (
    <div className="grid lg:grid-cols-2 gap-8">
      {/* Inputs */}
      <div className="space-y-6">
        {/* Firm selector */}
        <div>
          <label className="block text-sm font-medium text-neutral-300 mb-2">
            Select Firm
          </label>
          <div className="grid grid-cols-1 gap-2">
            {firms.map((f) => (
              <button
                key={f.slug}
                onClick={() => {
                  setSelectedSlug(f.slug)
                  if (!f.accountSizes.includes(accountSize)) {
                    setAccountSize(50000)
                  }
                }}
                className={`text-left px-4 py-3 rounded-lg border text-sm transition-all ${
                  selectedSlug === f.slug
                    ? 'border-red-500 bg-red-500/10 text-neutral-100'
                    : 'border-neutral-800 bg-neutral-900 text-neutral-400 hover:border-neutral-700 hover:text-neutral-200'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-medium">{f.name}</span>
                  <span className="font-mono text-xs">
                    ${f.price50k}
                    {f.feeModel === 'subscription' ? '/mo' : ''}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Account size */}
        <div>
          <label className="block text-sm font-medium text-neutral-300 mb-2">Account Size</label>
          <div className="flex flex-wrap gap-2">
            {availableSizes.map((size) => (
              <button
                key={size}
                onClick={() => setAccountSize(size)}
                className={`px-3 py-1.5 rounded border text-xs font-mono font-medium transition-all ${
                  accountSize === size
                    ? 'border-red-500 bg-red-500/10 text-red-400'
                    : 'border-neutral-800 bg-neutral-900 text-neutral-500 hover:border-neutral-700 hover:text-neutral-300'
                }`}
              >
                ${size.toLocaleString()}
              </button>
            ))}
          </div>
          <div className="mt-2 text-xs text-neutral-500">
            Eval fee for this size:{' '}
            <span className="font-mono text-neutral-300">
              ${evalPrice}
              {firm.feeModel === 'subscription' ? '/mo' : ''}
            </span>
          </div>
        </div>

        {/* Attempts slider */}
        <div>
          <div className="flex justify-between items-center mb-2">
            <label className="text-sm font-medium text-neutral-300">
              Expected attempts before passing
            </label>
            <span className="font-mono text-red-400 text-sm font-bold">{attempts}×</span>
          </div>
          <input
            type="range"
            min={1}
            max={10}
            value={attempts}
            onChange={(e) => setAttempts(Number(e.target.value))}
          />
          <div className="flex justify-between text-xs text-neutral-600 mt-1">
            <span>1 (optimistic)</span>
            <span>10 (realistic for most)</span>
          </div>
        </div>

        {/* Resets slider */}
        <div>
          <div className="flex justify-between items-center mb-2">
            <label className="text-sm font-medium text-neutral-300">
              Additional resets per attempt (on average)
            </label>
            <span className="font-mono text-red-400 text-sm font-bold">{resets}×</span>
          </div>
          <input
            type="range"
            min={0}
            max={5}
            value={resets}
            onChange={(e) => setResets(Number(e.target.value))}
          />
          <div className="flex justify-between text-xs text-neutral-600 mt-1">
            <span>0 (no resets)</span>
            <span>5 (frequent resets)</span>
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="space-y-4">
        <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-6">
          <h3 className="text-sm font-semibold text-neutral-400 uppercase tracking-wider mb-5 flex items-center gap-2">
            <Calculator size={14} />
            Cost Breakdown
          </h3>

          <div className="space-y-4 mb-6">
            <div className="flex items-start gap-3 p-4 bg-neutral-950 rounded-lg border border-neutral-800">
              <TrendingDown size={18} className="text-red-400 mt-0.5 flex-shrink-0" />
              <div>
                <div className="text-xs text-neutral-500 mb-1">Total spend before funded</div>
                <div className="text-2xl font-bold font-mono text-red-400">
                  ${results.totalSpend.toLocaleString()}
                </div>
                <div className="text-xs text-neutral-600 mt-1">
                  {attempts + resets} total evals × ${evalPrice}
                  {firm.feeModel === 'subscription' && ' (assuming 2 months each)'}
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3 p-4 bg-neutral-950 rounded-lg border border-neutral-800">
              <DollarSign size={18} className="text-amber-400 mt-0.5 flex-shrink-0" />
              <div>
                <div className="text-xs text-neutral-500 mb-1">
                  First payout needed to break even
                </div>
                <div className="text-2xl font-bold font-mono text-amber-400">
                  ${results.breakEven.toLocaleString()}
                </div>
                <div className="text-xs text-neutral-600 mt-1">
                  At {firm.profitSplit}% profit split — you keep ${Math.round(results.breakEven * (firm.profitSplit / 100)).toLocaleString()} before
                  recovering eval costs
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3 p-4 bg-neutral-950 rounded-lg border border-neutral-800">
              <Target size={18} className="text-green-400 mt-0.5 flex-shrink-0" />
              <div>
                <div className="text-xs text-neutral-500 mb-1">Monthly cost equivalent</div>
                <div className="text-2xl font-bold font-mono text-green-400">
                  ${Math.round(results.monthlyEquivalent).toLocaleString()}/mo
                </div>
                <div className="text-xs text-neutral-600 mt-1">
                  Total cost spread over a 3-month journey to funded
                </div>
              </div>
            </div>
          </div>

          {/* Assumptions */}
          <div className="border-t border-neutral-800 pt-4">
            <div className="text-xs text-neutral-600 space-y-1">
              <div className="font-semibold text-neutral-500 mb-2">Assumptions</div>
              <div>• Firm: {firm.name}</div>
              <div>• Account size: ${accountSize.toLocaleString()}</div>
              <div>
                • Eval price: ${evalPrice}
                {firm.feeModel === 'subscription' ? '/month' : ' one-time'}
              </div>
              <div>• Attempts before passing: {attempts}</div>
              <div>• Resets per attempt: {resets}</div>
              <div>• Total eval purchases: {attempts + resets}</div>
              <div>• Profit split: {firm.profitSplit}%</div>
            </div>
          </div>
        </div>

        {/* Rule callout */}
        {firm.hasConsistencyRule && (
          <div className="bg-red-500/5 border border-red-500/20 rounded-lg p-4 text-xs text-red-400">
            <strong>Warning:</strong> {firm.name} has a consistency rule — {firm.consistencyRuleDetail} This can significantly increase the number of
            attempts needed if your strategy produces large single-day P&L.
          </div>
        )}

        {firm.feeModel === 'subscription' && (
          <div className="bg-amber-500/5 border border-amber-500/20 rounded-lg p-4 text-xs text-amber-400">
            <strong>Note:</strong> {firm.name} uses a subscription model. Slow months cost the same
            as productive months. The calculator assumes 2 months per attempt — actual cost depends
            on how quickly you progress.
          </div>
        )}
      </div>
    </div>
  )
}
