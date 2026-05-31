'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import { AlertTriangle, CheckCircle2 } from 'lucide-react'

export default function ConsistencyCalculator() {
  const [profitTarget, setProfitTarget] = useState(3000)
  const [totalProfitSoFar, setTotalProfitSoFar] = useState(1400)
  const [biggestDay, setBiggestDay] = useState(800)
  const [cap, setCap] = useState(30)

  const results = useMemo(() => {
    const currentTotal = totalProfitSoFar
    const biggestDayPct = currentTotal > 0 ? (biggestDay / currentTotal) * 100 : 0
    const isCompliant = biggestDayPct <= cap

    // Minimum total needed so that biggestDay ≤ cap%
    const minTotalForCompliance = (biggestDay / (cap / 100))
    const additionalNeeded = Math.max(0, minTotalForCompliance - currentTotal)

    // If at target, are we done?
    const atTarget = currentTotal >= profitTarget
    const targetCompliant = atTarget && isCompliant
    const targetReached = atTarget

    return {
      biggestDayPct,
      isCompliant,
      minTotalForCompliance,
      additionalNeeded,
      targetReached,
      targetCompliant,
      effectiveTarget: Math.max(profitTarget, minTotalForCompliance),
    }
  }, [profitTarget, totalProfitSoFar, biggestDay, cap])

  return (
    <div className="grid lg:grid-cols-2 gap-8">
      {/* Inputs */}
      <div className="space-y-5">
        <div>
          <label className="block text-sm font-medium text-neutral-300 mb-1.5">
            Consistency rule cap (%)
          </label>
          <div className="flex gap-2">
            {[30, 40, 50].map((v) => (
              <button
                key={v}
                onClick={() => setCap(v)}
                className={`px-4 py-2 rounded border text-sm font-mono font-medium transition-all ${
                  cap === v
                    ? 'border-red-500 bg-red-500/10 text-red-400'
                    : 'border-neutral-800 bg-neutral-900 text-neutral-500 hover:border-neutral-700'
                }`}
              >
                {v}%
              </button>
            ))}
            <input
              type="number"
              value={cap}
              min={1}
              max={100}
              onChange={(e) => setCap(Number(e.target.value))}
              className="w-20 bg-neutral-900 border border-neutral-700 rounded px-3 py-2 text-sm font-mono text-neutral-200 focus:outline-none focus:border-neutral-500"
            />
          </div>
          <p className="text-xs text-neutral-600 mt-1">
            Apex uses 30%. Most other firms have no cap.
          </p>
        </div>

        <div>
          <label className="block text-sm font-medium text-neutral-300 mb-1.5">
            Eval profit target ($)
          </label>
          <div className="flex gap-2 flex-wrap">
            {[3000, 4000, 6000].map((v) => (
              <button
                key={v}
                onClick={() => setProfitTarget(v)}
                className={`px-3 py-1.5 rounded border text-xs font-mono font-medium transition-all ${
                  profitTarget === v
                    ? 'border-red-500 bg-red-500/10 text-red-400'
                    : 'border-neutral-800 bg-neutral-900 text-neutral-500 hover:border-neutral-700'
                }`}
              >
                ${v.toLocaleString()}
              </button>
            ))}
          </div>
          <input
            type="number"
            value={profitTarget}
            step={100}
            onChange={(e) => setProfitTarget(Number(e.target.value))}
            className="mt-2 w-full bg-neutral-900 border border-neutral-700 rounded px-3 py-2 text-sm font-mono text-neutral-200 focus:outline-none focus:border-neutral-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-neutral-300 mb-1.5">
            Your total profits so far ($)
          </label>
          <input
            type="number"
            value={totalProfitSoFar}
            step={100}
            onChange={(e) => setTotalProfitSoFar(Number(e.target.value))}
            className="w-full bg-neutral-900 border border-neutral-700 rounded px-3 py-2 text-sm font-mono text-neutral-200 focus:outline-none focus:border-neutral-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-neutral-300 mb-1.5">
            Your single biggest day so far ($)
          </label>
          <input
            type="number"
            value={biggestDay}
            step={100}
            onChange={(e) => setBiggestDay(Number(e.target.value))}
            className="w-full bg-neutral-900 border border-neutral-700 rounded px-3 py-2 text-sm font-mono text-neutral-200 focus:outline-none focus:border-neutral-500"
          />
          <p className="text-xs text-neutral-600 mt-1">
            Enter the gross profit from your best trading day in this eval.
          </p>
        </div>
      </div>

      {/* Results */}
      <div className="space-y-4">
        {/* Status */}
        <div
          className={`rounded-xl border p-5 ${
            results.isCompliant
              ? 'border-green-500/30 bg-green-500/5'
              : 'border-red-500/30 bg-red-500/5'
          }`}
        >
          <div className="flex items-start gap-3">
            {results.isCompliant ? (
              <CheckCircle2 size={20} className="text-green-400 flex-shrink-0 mt-0.5" />
            ) : (
              <AlertTriangle size={20} className="text-red-400 flex-shrink-0 mt-0.5" />
            )}
            <div>
              <div
                className={`font-bold text-lg mb-1 ${
                  results.isCompliant ? 'text-green-400' : 'text-red-400'
                }`}
              >
                {results.isCompliant ? 'Currently compliant' : 'Consistency rule VIOLATED'}
              </div>
              <div className="text-sm text-neutral-400">
                Your biggest day ({results.biggestDayPct.toFixed(1)}%) is{' '}
                {results.isCompliant ? 'within' : 'above'} the {cap}% cap.
              </div>
            </div>
          </div>
        </div>

        {/* Breakdown */}
        <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-5 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <div className="text-xs text-neutral-600 mb-1">Biggest day as % of total</div>
              <div
                className={`text-2xl font-bold font-mono ${
                  results.isCompliant ? 'text-green-400' : 'text-red-400'
                }`}
              >
                {results.biggestDayPct.toFixed(1)}%
              </div>
              <div className="text-xs text-neutral-600">cap is {cap}%</div>
            </div>
            <div>
              <div className="text-xs text-neutral-600 mb-1">Minimum total needed</div>
              <div className="text-2xl font-bold font-mono text-amber-400">
                ${Math.ceil(results.minTotalForCompliance).toLocaleString()}
              </div>
              <div className="text-xs text-neutral-600">for biggest day to be ≤{cap}%</div>
            </div>
          </div>

          {results.additionalNeeded > 0 && (
            <div className="border-t border-neutral-800 pt-4">
              <div className="text-xs text-neutral-600 mb-1">Additional profit needed</div>
              <div className="text-xl font-bold font-mono text-red-400">
                +${Math.ceil(results.additionalNeeded).toLocaleString()}
              </div>
              <div className="text-xs text-neutral-500 mt-1">
                Before your current biggest day drops to ≤{cap}% of total.
                {results.additionalNeeded + totalProfitSoFar > profitTarget && (
                  <span className="text-red-400 ml-1">
                    This pushes your effective target to $
                    {Math.ceil(results.effectiveTarget).toLocaleString()} — above the stated $
                    {profitTarget.toLocaleString()} target.
                  </span>
                )}
              </div>
            </div>
          )}

          {results.targetReached && !results.isCompliant && (
            <div className="border-t border-neutral-800 pt-4 bg-red-500/5 rounded-lg p-3">
              <p className="text-xs text-red-400">
                <strong>You hit the profit target but can&apos;t pass yet.</strong> Your biggest day
                violates the consistency rule. You need ${Math.ceil(results.additionalNeeded).toLocaleString()} more in
                profits to bring that day under the {cap}% cap — which means continuing to trade
                after reaching the target.
              </p>
            </div>
          )}
        </div>

        <p className="text-xs text-neutral-600 leading-relaxed">
          Only Apex (and a few others) currently use a consistency rule. If this calculation is
          regularly triggering for your strategy,{' '}
          <Link href="/best/no-consistency-rule" className="text-neutral-400 underline">
            consider firms with no consistency rule
          </Link>
          .
        </p>
      </div>
    </div>
  )
}
