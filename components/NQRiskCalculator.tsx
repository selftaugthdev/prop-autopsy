'use client'

import { useState, useMemo } from 'react'
import { firms } from '@/lib/firms'
import { AlertTriangle } from 'lucide-react'

const INSTRUMENTS = {
  NQ: { name: 'NQ (E-mini Nasdaq)', tickValue: 5, pointValue: 20, ticksPerPoint: 4 },
  MNQ: { name: 'MNQ (Micro Nasdaq)', tickValue: 0.5, pointValue: 2, ticksPerPoint: 4 },
  ES: { name: 'ES (E-mini S&P 500)', tickValue: 12.5, pointValue: 50, ticksPerPoint: 4 },
  MES: { name: 'MES (Micro S&P 500)', tickValue: 1.25, pointValue: 5, ticksPerPoint: 4 },
}

export default function NQRiskCalculator() {
  const [instrument, setInstrument] = useState<keyof typeof INSTRUMENTS>('NQ')
  const [firmSlug, setFirmSlug] = useState('apex')
  const [accountSize, setAccountSize] = useState(50000)
  const [stopLossPoints, setStopLossPoints] = useState(20)
  const [riskPct, setRiskPct] = useState(1)

  const inst = INSTRUMENTS[instrument]
  const firm = firms.find((f) => f.slug === firmSlug) ?? firms[0]

  const results = useMemo(() => {
    const drawdown = firm.drawdownAmount
    const dailyLimit = firm.dailyLossLimit

    // Dollar risk per contract at given stop
    const riskPerContract = stopLossPoints * inst.pointValue

    // Max contracts by drawdown (don't blow account on one trade)
    const maxByDrawdown = Math.floor(drawdown / riskPerContract)

    // Max contracts by daily loss limit
    const maxByDailyLimit = Math.floor(dailyLimit / riskPerContract)

    // Max contracts by % risk preference
    const dollarRiskTarget = accountSize * (riskPct / 100)
    const maxByRiskPct = Math.floor(dollarRiskTarget / riskPerContract)

    // Conservative recommendation: minimum of all three
    const recommended = Math.max(0, Math.min(maxByDrawdown, maxByDailyLimit, maxByRiskPct))

    // Dollar risk at recommended size
    const dollarRiskAtRecommended = recommended * riskPerContract

    // Adverse excursion to breach daily limit
    const pointsToBreachDaily = firm.dailyLossLimit / (recommended > 0 ? recommended * inst.pointValue : inst.pointValue)

    return {
      riskPerContract,
      maxByDrawdown,
      maxByDailyLimit,
      maxByRiskPct,
      recommended,
      dollarRiskAtRecommended,
      pointsToBreachDaily,
      limitingFactor:
        maxByDailyLimit <= maxByDrawdown && maxByDailyLimit <= maxByRiskPct
          ? 'daily loss limit'
          : maxByRiskPct <= maxByDrawdown && maxByRiskPct <= maxByDailyLimit
          ? `${riskPct}% risk rule`
          : 'drawdown limit',
    }
  }, [firm, accountSize, stopLossPoints, riskPct, inst])

  return (
    <div className="grid lg:grid-cols-2 gap-8">
      {/* Inputs */}
      <div className="space-y-5">
        {/* Instrument */}
        <div>
          <label className="block text-sm font-medium text-neutral-300 mb-2">Instrument</label>
          <div className="grid grid-cols-2 gap-2">
            {(Object.keys(INSTRUMENTS) as (keyof typeof INSTRUMENTS)[]).map((key) => (
              <button
                key={key}
                onClick={() => setInstrument(key)}
                className={`px-3 py-2.5 rounded border text-sm font-medium transition-all text-left ${
                  instrument === key
                    ? 'border-red-500 bg-red-500/10 text-neutral-100'
                    : 'border-neutral-800 bg-neutral-900 text-neutral-400 hover:border-neutral-700'
                }`}
              >
                <div className="font-mono font-bold text-xs mb-0.5">{key}</div>
                <div className="text-xs text-neutral-500">${INSTRUMENTS[key].pointValue}/pt · ${INSTRUMENTS[key].tickValue}/tick</div>
              </button>
            ))}
          </div>
        </div>

        {/* Firm */}
        <div>
          <label className="block text-sm font-medium text-neutral-300 mb-2">Firm (sets drawdown rules)</label>
          <select
            value={firmSlug}
            onChange={(e) => setFirmSlug(e.target.value)}
            className="w-full bg-neutral-900 border border-neutral-700 rounded px-3 py-2.5 text-sm text-neutral-200 focus:outline-none focus:border-neutral-500"
          >
            {firms.map((f) => (
              <option key={f.slug} value={f.slug}>
                {f.name} — ${f.drawdownAmount.toLocaleString()} drawdown, ${f.dailyLossLimit.toLocaleString()} daily limit
              </option>
            ))}
          </select>
        </div>

        {/* Account size */}
        <div>
          <label className="block text-sm font-medium text-neutral-300 mb-2">Account size</label>
          <div className="flex flex-wrap gap-2">
            {[25000, 50000, 100000, 150000].map((s) => (
              <button
                key={s}
                onClick={() => setAccountSize(s)}
                className={`px-3 py-1.5 rounded border text-xs font-mono font-medium transition-all ${
                  accountSize === s
                    ? 'border-red-500 bg-red-500/10 text-red-400'
                    : 'border-neutral-800 bg-neutral-900 text-neutral-500 hover:border-neutral-700'
                }`}
              >
                ${s.toLocaleString()}
              </button>
            ))}
          </div>
        </div>

        {/* Stop loss */}
        <div>
          <div className="flex justify-between items-center mb-2">
            <label className="text-sm font-medium text-neutral-300">Stop loss distance (points)</label>
            <span className="font-mono text-red-400 text-sm font-bold">{stopLossPoints} pts</span>
          </div>
          <input
            type="range"
            min={5}
            max={100}
            step={5}
            value={stopLossPoints}
            onChange={(e) => setStopLossPoints(Number(e.target.value))}
          />
          <div className="flex justify-between text-xs text-neutral-600 mt-1">
            <span>5 pts (tight scalp)</span>
            <span>100 pts (wide swing)</span>
          </div>
          <div className="mt-1.5 text-xs text-neutral-500">
            Dollar risk per {instrument} contract:{' '}
            <span className="font-mono text-neutral-300">
              ${results.riskPerContract.toLocaleString()}
            </span>
          </div>
        </div>

        {/* Risk % */}
        <div>
          <div className="flex justify-between items-center mb-2">
            <label className="text-sm font-medium text-neutral-300">Max risk per trade (% of account)</label>
            <span className="font-mono text-red-400 text-sm font-bold">{riskPct}%</span>
          </div>
          <input
            type="range"
            min={0.5}
            max={5}
            step={0.5}
            value={riskPct}
            onChange={(e) => setRiskPct(Number(e.target.value))}
          />
          <div className="flex justify-between text-xs text-neutral-600 mt-1">
            <span>0.5% (conservative)</span>
            <span>5% (aggressive)</span>
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="space-y-4">
        {/* Main result */}
        <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-6">
          <div className="text-xs text-neutral-500 uppercase tracking-wider mb-2">
            Recommended max position
          </div>
          <div className="flex items-baseline gap-2 mb-1">
            <span className="text-5xl font-black font-mono text-green-400">
              {results.recommended}
            </span>
            <span className="text-neutral-400">{instrument} contract{results.recommended !== 1 ? 's' : ''}</span>
          </div>
          <div className="text-xs text-neutral-500 mb-4">
            Limited by: <span className="text-neutral-300">{results.limitingFactor}</span>
          </div>

          <div className="grid grid-cols-3 gap-3 border-t border-neutral-800 pt-4">
            <div>
              <div className="text-xs text-neutral-600 mb-1">By drawdown</div>
              <div className="text-lg font-bold font-mono text-neutral-300">{results.maxByDrawdown}</div>
              <div className="text-xs text-neutral-600">contracts</div>
            </div>
            <div>
              <div className="text-xs text-neutral-600 mb-1">By daily limit</div>
              <div className="text-lg font-bold font-mono text-neutral-300">{results.maxByDailyLimit}</div>
              <div className="text-xs text-neutral-600">contracts</div>
            </div>
            <div>
              <div className="text-xs text-neutral-600 mb-1">By {riskPct}% rule</div>
              <div className="text-lg font-bold font-mono text-neutral-300">{results.maxByRiskPct}</div>
              <div className="text-xs text-neutral-600">contracts</div>
            </div>
          </div>
        </div>

        {/* Risk metrics */}
        <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-5 space-y-3">
          <div className="flex justify-between text-sm">
            <span className="text-neutral-500">Dollar risk at recommended size</span>
            <span className="font-mono text-neutral-200">${results.dollarRiskAtRecommended.toLocaleString()}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-neutral-500">Points to breach daily limit ({results.recommended} contracts)</span>
            <span className="font-mono text-neutral-200">{results.pointsToBreachDaily.toFixed(1)} pts</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-neutral-500">Tick value × recommended</span>
            <span className="font-mono text-neutral-200">${(results.recommended * inst.tickValue).toFixed(2)}/tick</span>
          </div>
        </div>

        {results.recommended === 0 && (
          <div className="bg-red-500/5 border border-red-500/20 rounded-lg p-4 flex items-start gap-2">
            <AlertTriangle size={16} className="text-red-400 mt-0.5 flex-shrink-0" />
            <p className="text-xs text-red-400">
              Your stop loss is too wide relative to the daily loss limit. At {stopLossPoints} points,
              even 1 contract risks ${results.riskPerContract.toLocaleString()} — more than the firm allows per day.
              Tighten your stop or consider a different account size.
            </p>
          </div>
        )}

        <p className="text-xs text-neutral-600 leading-relaxed">
          This calculator shows the maximum size consistent with your rules. Actual position
          sizing should also account for your win rate, average trade duration, and correlation
          between concurrent positions.
        </p>
      </div>
    </div>
  )
}
