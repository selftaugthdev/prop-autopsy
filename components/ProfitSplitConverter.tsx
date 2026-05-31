'use client'

import { useState, useMemo } from 'react'
import { firms } from '@/lib/firms'
import { ArrowRight, Info } from 'lucide-react'
import clsx from 'clsx'

const PAYOUT_FEES: Record<string, { fee: number; label: string; note: string }> = {
  crypto: { fee: 0, label: 'Crypto (USDC/USDT)', note: 'No withdrawal fee' },
  ach: { fee: 0, label: 'ACH (US bank)', note: 'No withdrawal fee' },
  wire: { fee: 25, label: 'Wire transfer', note: '~$15–35 bank fee deducted on receipt' },
  payroll: { fee: 0, label: 'Payroll (Apex)', note: 'Tax withheld at source before you receive' },
}

const US_TAX_BRACKETS = [
  { label: '22% (single, ~$47K–$100K)', rate: 22 },
  { label: '24% (single, ~$100K–$191K)', rate: 24 },
  { label: '32% (single, ~$191K–$243K)', rate: 32 },
  { label: '37% (single, >$578K)', rate: 37 },
]

// US self-employment tax on net self-employment income
const SE_TAX_RATE = 0.153

export default function ProfitSplitConverter() {
  const [grossProfit, setGrossProfit] = useState(3000)
  const [splitPct, setSplitPct] = useState(90)
  const [useFirmPreset, setUseFirmPreset] = useState(false)
  const [selectedFirmSlug, setSelectedFirmSlug] = useState('tradeify')
  const [payoutMethod, setPayoutMethod] = useState('ach')
  const [isUSTrader, setIsUSTrader] = useState(true)
  const [incomeTaxRate, setIncomeTaxRate] = useState(24)
  const [includeSETax, setIncludeSETax] = useState(true)
  const [targetNet, setTargetNet] = useState(2000)

  const selectedFirm = firms.find((f) => f.slug === selectedFirmSlug)

  const activeSplit = useFirmPreset && selectedFirm ? selectedFirm.profitSplit : splitPct
  const payout = PAYOUT_FEES[payoutMethod]

  const results = useMemo(() => {
    const yourShare = grossProfit * (activeSplit / 100)
    const afterFee = Math.max(0, yourShare - payout.fee)
    const seTax = isUSTrader && includeSETax ? afterFee * SE_TAX_RATE : 0
    const incomeTax = isUSTrader ? afterFee * (incomeTaxRate / 100) : 0
    const netTakeHome = afterFee - seTax - incomeTax
    const effectiveRate = grossProfit > 0 ? (netTakeHome / grossProfit) * 100 : 0

    // Reverse calc: gross needed to net targetNet
    const taxMultiplier = 1 - (isUSTrader ? SE_TAX_RATE + incomeTaxRate / 100 : 0)
    const grossNeeded = targetNet / ((activeSplit / 100) * taxMultiplier)

    // Split comparison at same gross
    const splitComparison = [80, 85, 90, 100].map((pct) => {
      const share = grossProfit * (pct / 100)
      const afterF = Math.max(0, share - payout.fee)
      const se = isUSTrader && includeSETax ? afterF * SE_TAX_RATE : 0
      const inc = isUSTrader ? afterF * (incomeTaxRate / 100) : 0
      return { pct, net: afterF - se - inc }
    })

    return { yourShare, afterFee, seTax, incomeTax, netTakeHome, effectiveRate, grossNeeded, splitComparison }
  }, [grossProfit, activeSplit, payout, isUSTrader, incomeTaxRate, includeSETax, targetNet])

  return (
    <div className="space-y-8">
      <div className="grid lg:grid-cols-2 gap-8">
        {/* Inputs */}
        <div className="space-y-5">
          {/* Gross profit */}
          <div>
            <label className="block text-sm font-medium text-neutral-300 mb-1.5">
              Gross funded profit ($)
            </label>
            <input
              type="number"
              value={grossProfit}
              step={100}
              min={0}
              onChange={(e) => setGrossProfit(Number(e.target.value))}
              className="w-full bg-neutral-900 border border-neutral-700 rounded-lg px-3 py-2.5 text-sm font-mono text-neutral-200 focus:outline-none focus:border-neutral-500"
            />
            <p className="text-xs text-neutral-600 mt-1">
              The profit reported by the firm before the split is applied.
            </p>
          </div>

          {/* Split */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-medium text-neutral-300">Profit split</label>
              <label className="flex items-center gap-2 text-xs text-neutral-500 cursor-pointer">
                <input
                  type="checkbox"
                  checked={useFirmPreset}
                  onChange={(e) => setUseFirmPreset(e.target.checked)}
                  className="accent-red-500"
                />
                Use firm preset
              </label>
            </div>
            {useFirmPreset ? (
              <select
                value={selectedFirmSlug}
                onChange={(e) => setSelectedFirmSlug(e.target.value)}
                className="w-full bg-neutral-900 border border-neutral-700 rounded-lg px-3 py-2.5 text-sm text-neutral-200 focus:outline-none focus:border-neutral-500"
              >
                {firms.map((f) => (
                  <option key={f.slug} value={f.slug}>
                    {f.name} — {f.profitSplit}% split
                  </option>
                ))}
              </select>
            ) : (
              <div>
                <div className="flex flex-wrap gap-2 mb-2">
                  {[80, 85, 90, 100].map((v) => (
                    <button
                      key={v}
                      onClick={() => setSplitPct(v)}
                      className={`px-3 py-1.5 rounded border text-xs font-mono font-medium transition-all ${
                        splitPct === v
                          ? 'border-red-500 bg-red-500/10 text-red-400'
                          : 'border-neutral-800 bg-neutral-900 text-neutral-500 hover:border-neutral-700'
                      }`}
                    >
                      {v}%
                    </button>
                  ))}
                  <input
                    type="number"
                    value={splitPct}
                    min={1}
                    max={100}
                    onChange={(e) => setSplitPct(Number(e.target.value))}
                    className="w-16 bg-neutral-900 border border-neutral-700 rounded px-2 py-1.5 text-xs font-mono text-neutral-200 focus:outline-none"
                  />
                </div>
              </div>
            )}
            <p className="text-xs text-neutral-600 mt-1">
              Active split: <span className="font-mono text-neutral-400">{activeSplit}%</span>
            </p>
          </div>

          {/* Payout method */}
          <div>
            <label className="block text-sm font-medium text-neutral-300 mb-2">
              Payout method
            </label>
            <div className="grid grid-cols-2 gap-2">
              {Object.entries(PAYOUT_FEES).map(([key, val]) => (
                <button
                  key={key}
                  onClick={() => setPayoutMethod(key)}
                  className={`text-left px-3 py-2.5 rounded-lg border text-xs transition-all ${
                    payoutMethod === key
                      ? 'border-red-500 bg-red-500/10 text-neutral-100'
                      : 'border-neutral-800 bg-neutral-900 text-neutral-400 hover:border-neutral-700'
                  }`}
                >
                  <div className="font-medium">{val.label}</div>
                  <div className="text-neutral-600 mt-0.5">{val.note}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Tax */}
          <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-4 space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium text-neutral-300">Tax settings</label>
              <label className="flex items-center gap-2 text-xs text-neutral-500 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isUSTrader}
                  onChange={(e) => setIsUSTrader(e.target.checked)}
                  className="accent-red-500"
                />
                US trader
              </label>
            </div>

            {isUSTrader ? (
              <div className="space-y-3">
                <div>
                  <label className="block text-xs text-neutral-500 mb-1.5">
                    Income tax bracket
                  </label>
                  <select
                    value={incomeTaxRate}
                    onChange={(e) => setIncomeTaxRate(Number(e.target.value))}
                    className="w-full bg-neutral-800 border border-neutral-700 rounded px-2 py-1.5 text-xs text-neutral-200 focus:outline-none"
                  >
                    {US_TAX_BRACKETS.map((b) => (
                      <option key={b.rate} value={b.rate}>
                        {b.label}
                      </option>
                    ))}
                  </select>
                </div>
                <label className="flex items-start gap-2 text-xs text-neutral-400 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={includeSETax}
                    onChange={(e) => setIncludeSETax(e.target.checked)}
                    className="accent-red-500 mt-0.5"
                  />
                  <span>
                    Include self-employment tax (15.3%)
                    <span className="block text-neutral-600 mt-0.5">
                      Applies if paid as independent contractor (1099). Not if paid via Apex payroll.
                    </span>
                  </span>
                </label>
              </div>
            ) : (
              <p className="text-xs text-neutral-500">
                Tax estimate hidden for non-US traders — rates vary too much by jurisdiction.
                The calculator shows your gross take-home before local tax.
              </p>
            )}
          </div>
        </div>

        {/* Results */}
        <div className="space-y-4">
          {/* Main breakdown */}
          <div className="bg-neutral-900 border border-neutral-800 rounded-xl overflow-hidden">
            <div className="px-5 py-3 border-b border-neutral-800 bg-neutral-900/80">
              <div className="text-xs font-semibold text-neutral-500 uppercase tracking-wider">
                Breakdown on ${grossProfit.toLocaleString()} gross at {activeSplit}% split
              </div>
            </div>
            <div className="divide-y divide-neutral-800/60">
              {[
                {
                  label: 'Gross profit',
                  value: grossProfit,
                  note: 'What the firm reports',
                  color: 'text-neutral-400',
                },
                {
                  label: `Your share (${activeSplit}%)`,
                  value: results.yourShare,
                  note: 'After split applied',
                  color: 'text-neutral-100',
                },
                payout.fee > 0
                  ? {
                      label: `Payout fee (${payout.label})`,
                      value: -payout.fee,
                      note: payout.note,
                      color: 'text-red-400',
                    }
                  : null,
                isUSTrader && includeSETax
                  ? {
                      label: 'Self-employment tax (15.3%)',
                      value: -results.seTax,
                      note: 'US independent contractor',
                      color: 'text-red-400',
                    }
                  : null,
                isUSTrader
                  ? {
                      label: `Income tax (~${incomeTaxRate}% bracket)`,
                      value: -results.incomeTax,
                      note: 'Estimated — marginal rate',
                      color: 'text-red-400',
                    }
                  : null,
              ]
                .filter(Boolean)
                .map((row, i) => (
                  <div key={i} className="flex items-center justify-between px-5 py-3">
                    <div>
                      <div className="text-sm text-neutral-300">{row!.label}</div>
                      <div className="text-xs text-neutral-600">{row!.note}</div>
                    </div>
                    <div className={`font-mono font-semibold text-sm ${row!.color}`}>
                      {row!.value < 0 ? '-' : ''}${Math.abs(row!.value).toLocaleString(undefined, { maximumFractionDigits: 0 })}
                    </div>
                  </div>
                ))}
              <div className="flex items-center justify-between px-5 py-4 bg-neutral-800/30">
                <div>
                  <div className="font-semibold text-neutral-100">Net take-home</div>
                  <div className="text-xs text-neutral-600">
                    {results.effectiveRate.toFixed(1)}% effective rate on gross
                  </div>
                </div>
                <div className="font-mono font-black text-2xl text-green-400">
                  ${Math.max(0, results.netTakeHome).toLocaleString(undefined, { maximumFractionDigits: 0 })}
                </div>
              </div>
            </div>
          </div>

          {/* Split comparison */}
          <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-4">
            <div className="text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-3">
              Split comparison — same gross, same tax
            </div>
            <div className="space-y-2">
              {results.splitComparison.map((row) => (
                <div key={row.pct} className="flex items-center gap-3">
                  <span className={clsx(
                    'font-mono text-xs font-bold w-8 text-right',
                    row.pct === activeSplit ? 'text-red-400' : 'text-neutral-600'
                  )}>
                    {row.pct}%
                  </span>
                  <div className="flex-1 bg-neutral-800 rounded-full h-1.5">
                    <div
                      className={clsx(
                        'h-full rounded-full',
                        row.pct === activeSplit ? 'bg-red-500' : 'bg-neutral-600'
                      )}
                      style={{ width: `${(row.net / results.splitComparison[results.splitComparison.length - 1].net) * 100}%` }}
                    />
                  </div>
                  <span className={clsx(
                    'font-mono text-xs font-medium w-16 text-right',
                    row.pct === activeSplit ? 'text-neutral-100' : 'text-neutral-500'
                  )}>
                    ${row.net.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Reverse calculator */}
      <div className="border-t border-neutral-800 pt-8">
        <h3 className="text-sm font-semibold text-neutral-300 mb-4 flex items-center gap-2">
          <ArrowRight size={14} className="text-red-500" />
          Reverse: how much do I need to earn to take home a target amount?
        </h3>
        <div className="grid sm:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs text-neutral-500 mb-1.5">Target net take-home ($)</label>
            <input
              type="number"
              value={targetNet}
              step={500}
              min={0}
              onChange={(e) => setTargetNet(Number(e.target.value))}
              className="w-full bg-neutral-900 border border-neutral-700 rounded-lg px-3 py-2.5 text-sm font-mono text-neutral-200 focus:outline-none focus:border-neutral-500"
            />
          </div>
          <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-4">
            <div className="text-xs text-neutral-600 mb-1">Gross profit needed</div>
            <div className="text-2xl font-black font-mono text-amber-400">
              ${Math.ceil(results.grossNeeded).toLocaleString()}
            </div>
            <div className="text-xs text-neutral-600 mt-1">
              at {activeSplit}% split{isUSTrader ? ` + ${incomeTaxRate}% income${includeSETax ? ' + 15.3% SE' : ''} tax` : ''}
            </div>
          </div>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="flex items-start gap-2 bg-neutral-900 border border-neutral-800 rounded-lg p-3">
        <Info size={13} className="text-neutral-600 mt-0.5 flex-shrink-0" />
        <p className="text-xs text-neutral-600 leading-relaxed">
          Tax estimates are illustrative only. Actual tax liability depends on your full income,
          deductions, filing status, and jurisdiction. Consult a tax professional familiar with
          trading income. US 60/40 futures tax treatment (Section 1256) may reduce your effective
          rate — not modelled here.
        </p>
      </div>
    </div>
  )
}
