'use client'

import { useState, useMemo, useCallback, useRef } from 'react'
import Link from 'next/link'
import { Plus, Trash2, Copy, Check, ArrowRight, RefreshCw, ArrowLeftRight, Info } from 'lucide-react'
import clsx from 'clsx'

// ── Types ───────────────────────────────────────────────────────────────────

type Mode = 'qqq-nq' | 'spy-es'
type LevelType = 'gamma-flip' | 'call-wall' | 'put-wall' | 'vol-trigger' | 'hv-trigger' | 'key-level' | 'custom'
type Direction = 'etf-to-futures' | 'futures-to-etf'

interface Level {
  id: string
  label: string
  type: LevelType
  price: string
}

// ── Constants ────────────────────────────────────────────────────────────────

const LEVEL_TYPES: Record<LevelType, { label: string; color: string; bg: string; border: string }> = {
  'gamma-flip':  { label: 'Gamma Flip',  color: 'text-amber-400',   bg: 'bg-amber-400/10',   border: 'border-amber-400/20'  },
  'call-wall':   { label: 'Call Wall',   color: 'text-red-400',     bg: 'bg-red-400/10',     border: 'border-red-400/20'    },
  'put-wall':    { label: 'Put Wall',    color: 'text-green-400',   bg: 'bg-green-400/10',   border: 'border-green-400/20'  },
  'vol-trigger': { label: 'Vol Trigger', color: 'text-purple-400',  bg: 'bg-purple-400/10',  border: 'border-purple-400/20' },
  'hv-trigger':  { label: 'HV Trigger',  color: 'text-blue-400',    bg: 'bg-blue-400/10',    border: 'border-blue-400/20'   },
  'key-level':   { label: 'Key Level',   color: 'text-neutral-300', bg: 'bg-neutral-700/40', border: 'border-neutral-700'   },
  'custom':      { label: 'Custom',      color: 'text-neutral-400', bg: 'bg-neutral-800',    border: 'border-neutral-700'   },
}

const QUICK_ADD: { type: LevelType; label: string }[] = [
  { type: 'gamma-flip',  label: 'Gamma Flip'  },
  { type: 'call-wall',   label: 'Call Wall'   },
  { type: 'put-wall',    label: 'Put Wall'    },
  { type: 'vol-trigger', label: 'Vol Trigger' },
  { type: 'hv-trigger',  label: 'HV Trigger'  },
  { type: 'key-level',   label: 'Key Level'   },
]

const MODE_CONFIG = {
  'qqq-nq': {
    title: 'QQQ → NQ',
    etfLabel:     'QQQ',
    futuresLabel: 'NQ',
    etfPlaceholder:     'e.g. 484.50',
    futuresPlaceholder: 'e.g. 21240',
    etfNote:     'QQQ ETF price',
    futuresNote: 'NQ front-month price',
    typicalMultiplierRange: '~40–50×',
  },
  'spy-es': {
    title: 'SPY → ES',
    etfLabel:     'SPY',
    futuresLabel: 'ES',
    etfPlaceholder:     'e.g. 540.00',
    futuresPlaceholder: 'e.g. 5400',
    etfNote:     'SPY ETF price',
    futuresNote: 'ES front-month price',
    typicalMultiplierRange: '~9.9–10.1×',
  },
}

let _id = 3

function makeId() { return String(++_id) }

// ── Main Component ────────────────────────────────────────────────────────────

export default function GEXConverterPage() {
  const [mode, setMode]       = useState<Mode>('qqq-nq')
  const [direction, setDirection] = useState<Direction>('etf-to-futures')
  const [refEtf, setRefEtf]   = useState('')
  const [refFut, setRefFut]   = useState('')
  const [levels, setLevels]   = useState<Level[]>([
    { id: '1', label: 'Gamma Flip', type: 'gamma-flip', price: '' },
    { id: '2', label: 'Call Wall',  type: 'call-wall',  price: '' },
    { id: '3', label: 'Put Wall',   type: 'put-wall',   price: '' },
  ])
  const [copied, setCopied]   = useState(false)
  const firstPriceRef = useRef<HTMLInputElement>(null)

  const cfg        = MODE_CONFIG[mode]
  const refEtfNum  = parseFloat(refEtf)
  const refFutNum  = parseFloat(refFut)
  const multiplier = !isNaN(refEtfNum) && !isNaN(refFutNum) && refEtfNum > 0
    ? refFutNum / refEtfNum
    : null

  const isReady = multiplier !== null

  // Input label / output label depending on direction
  const inputLabel  = direction === 'etf-to-futures' ? cfg.etfLabel     : cfg.futuresLabel
  const outputLabel = direction === 'etf-to-futures' ? cfg.futuresLabel : cfg.etfLabel
  const inputPlaceholder = direction === 'etf-to-futures' ? cfg.etfPlaceholder : cfg.futuresPlaceholder

  // Convert a price based on direction + multiplier
  const convert = useCallback((price: number): number | null => {
    if (!multiplier) return null
    return direction === 'etf-to-futures'
      ? price * multiplier
      : price / multiplier
  }, [multiplier, direction])

  const convertedLevels = useMemo(
    () => levels.map((l) => {
      const n = parseFloat(l.price)
      const out = !isNaN(n) && n > 0 ? convert(n) : null
      return { ...l, output: out }
    }),
    [levels, convert]
  )

  // ── Handlers ──────────────────────────────────────────────────────────────

  const addLevel = (type: LevelType = 'custom', label = '') => {
    setLevels((p) => [...p, { id: makeId(), label, type, price: '' }])
  }

  const removeLevel = (id: string) => setLevels((p) => p.filter((l) => l.id !== id))

  const updateLevel = (id: string, patch: Partial<Level>) =>
    setLevels((p) => p.map((l) => l.id === id ? { ...l, ...patch } : l))

  const clearAll = () => {
    setRefEtf('')
    setRefFut('')
    setLevels([
      { id: makeId(), label: 'Gamma Flip', type: 'gamma-flip', price: '' },
      { id: makeId(), label: 'Call Wall',  type: 'call-wall',  price: '' },
      { id: makeId(), label: 'Put Wall',   type: 'put-wall',   price: '' },
    ])
    setTimeout(() => firstPriceRef.current?.focus(), 50)
  }

  const copyAll = useCallback(() => {
    const ready = convertedLevels.filter((l) => l.output !== null)
    if (!ready.length) return
    const isEtfToFut = direction === 'etf-to-futures'
    const header = `${outputLabel} levels (${inputLabel} × ${multiplier?.toFixed(4) ?? '?'})`
    const lines = ready.map((l) => {
      const inputFmt = isEtfToFut
        ? `$${parseFloat(l.price).toFixed(2)}`
        : parseFloat(l.price).toLocaleString()
      const outputFmt = isEtfToFut
        ? Math.round(l.output!).toLocaleString()
        : `$${l.output!.toFixed(2)}`
      return `${l.label || l.type}: ${inputFmt} → ${outputFmt}`
    })
    navigator.clipboard.writeText([header, '', ...lines].join('\n'))
    setCopied(true)
    setTimeout(() => setCopied(false), 2200)
  }, [convertedLevels, direction, inputLabel, outputLabel, multiplier])

  // ── Render ─────────────────────────────────────────────────────────────────

  const readyCount = convertedLevels.filter((l) => l.output !== null).length

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">

      {/* Header */}
      <div className="mb-8">
        <div className="inline-flex items-center gap-2 font-mono text-xs text-red-500 bg-red-500/10 border border-red-500/20 rounded-full px-3 py-1 mb-4">
          GEX LEVEL CONVERTER
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-neutral-100 mb-3">
          Options Levels → Futures Converter
        </h1>
        <p className="text-neutral-400 text-sm leading-relaxed max-w-2xl">
          GEX and key options strike levels are quoted in QQQ or SPY terms.
          This tool converts them to NQ or ES points so you can draw them on your
          futures chart. Enter today&apos;s reference prices to derive the exact
          multiplier — it drifts slightly over time, so calibrate each session.
        </p>
      </div>

      {/* Mode + Direction toggles */}
      <div className="flex flex-wrap items-center gap-3 mb-6">
        {/* Mode */}
        <div className="flex bg-neutral-900 border border-neutral-800 rounded-lg p-0.5 gap-0.5">
          {(['qqq-nq', 'spy-es'] as Mode[]).map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={clsx(
                'px-4 py-1.5 rounded text-sm font-semibold transition-all',
                mode === m
                  ? 'bg-neutral-700 text-neutral-100'
                  : 'text-neutral-500 hover:text-neutral-300'
              )}
            >
              {MODE_CONFIG[m].title}
            </button>
          ))}
        </div>

        {/* Direction */}
        <button
          onClick={() => setDirection((d) =>
            d === 'etf-to-futures' ? 'futures-to-etf' : 'etf-to-futures'
          )}
          className="flex items-center gap-2 px-3 py-2 bg-neutral-900 border border-neutral-800 rounded-lg text-xs text-neutral-400 hover:text-neutral-200 hover:border-neutral-700 transition-all"
        >
          <ArrowLeftRight size={12} />
          {direction === 'etf-to-futures'
            ? `${cfg.etfLabel} → ${cfg.futuresLabel}`
            : `${cfg.futuresLabel} → ${cfg.etfLabel}`}
        </button>

        <button
          onClick={clearAll}
          className="flex items-center gap-1.5 px-3 py-2 text-xs text-neutral-600 hover:text-neutral-400 transition-colors ml-auto"
        >
          <RefreshCw size={11} />
          Reset
        </button>
      </div>

      <div className="grid lg:grid-cols-5 gap-6">

        {/* LEFT: Reference + Levels input */}
        <div className="lg:col-span-3 space-y-5">

          {/* Reference prices */}
          <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-5">
            <h2 className="text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-4">
              Step 1 — Set today&apos;s reference prices
            </h2>
            <div className="grid grid-cols-2 gap-3 mb-3">
              <div>
                <label className="block text-xs text-neutral-500 mb-1.5">
                  {cfg.etfNote}
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-neutral-600">$</span>
                  <input
                    ref={firstPriceRef}
                    type="number"
                    step="0.01"
                    value={refEtf}
                    onChange={(e) => setRefEtf(e.target.value)}
                    placeholder={cfg.etfPlaceholder}
                    className="w-full bg-neutral-800 border border-neutral-700 rounded-lg pl-6 pr-3 py-2.5 text-sm font-mono text-neutral-200 placeholder-neutral-700 focus:outline-none focus:border-neutral-500"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs text-neutral-500 mb-1.5">
                  {cfg.futuresNote}
                </label>
                <input
                  type="number"
                  step="1"
                  value={refFut}
                  onChange={(e) => setRefFut(e.target.value)}
                  placeholder={cfg.futuresPlaceholder}
                  className="w-full bg-neutral-800 border border-neutral-700 rounded-lg px-3 py-2.5 text-sm font-mono text-neutral-200 placeholder-neutral-700 focus:outline-none focus:border-neutral-500"
                />
              </div>
            </div>

            {/* Multiplier display */}
            <div className={clsx(
              'flex items-center gap-3 rounded-lg px-4 py-3 text-sm border transition-all',
              multiplier
                ? 'bg-green-500/5 border-green-500/20'
                : 'bg-neutral-800/50 border-neutral-700'
            )}>
              <div className="flex-1">
                <div className={clsx('text-xs mb-0.5', multiplier ? 'text-green-400' : 'text-neutral-600')}>
                  {multiplier ? 'Multiplier derived ✓' : 'Enter both prices to derive multiplier'}
                </div>
                {multiplier && (
                  <div className="text-xs text-neutral-400">
                    1 {cfg.etfLabel} = {multiplier.toFixed(4)} {cfg.futuresLabel} points
                    <span className="text-neutral-600 ml-2">(typical range {cfg.typicalMultiplierRange})</span>
                  </div>
                )}
              </div>
              {multiplier && (
                <div className="font-mono font-black text-2xl text-green-400">
                  {multiplier.toFixed(2)}×
                </div>
              )}
            </div>
          </div>

          {/* Levels input */}
          <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-5">
            <h2 className="text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-4">
              Step 2 — Enter {inputLabel} levels
            </h2>

            {/* Quick add buttons */}
            <div className="flex flex-wrap gap-1.5 mb-4">
              {QUICK_ADD.map((q) => {
                const t = LEVEL_TYPES[q.type]
                return (
                  <button
                    key={q.type}
                    onClick={() => addLevel(q.type, q.label)}
                    className={clsx(
                      'flex items-center gap-1 px-2.5 py-1 rounded-full border text-xs font-medium transition-all hover:opacity-80',
                      t.color, t.bg, t.border
                    )}
                  >
                    <Plus size={10} />
                    {q.label}
                  </button>
                )
              })}
              <button
                onClick={() => addLevel('custom')}
                className="flex items-center gap-1 px-2.5 py-1 rounded-full border border-neutral-700 text-xs font-medium text-neutral-500 hover:text-neutral-300 transition-all"
              >
                <Plus size={10} />
                Custom
              </button>
            </div>

            {/* Level rows */}
            <div className="space-y-2">
              {levels.map((level) => {
                const t = LEVEL_TYPES[level.type]
                return (
                  <div
                    key={level.id}
                    className="flex items-center gap-2 group"
                  >
                    {/* Type badge */}
                    <select
                      value={level.type}
                      onChange={(e) => updateLevel(level.id, { type: e.target.value as LevelType })}
                      className={clsx(
                        'flex-shrink-0 border rounded px-1.5 py-1.5 text-xs font-medium cursor-pointer focus:outline-none transition-all',
                        t.color, t.bg, t.border
                      )}
                      style={{ minWidth: '7rem' }}
                    >
                      {(Object.keys(LEVEL_TYPES) as LevelType[]).map((k) => (
                        <option key={k} value={k}>{LEVEL_TYPES[k].label}</option>
                      ))}
                    </select>

                    {/* Label */}
                    <input
                      type="text"
                      value={level.label}
                      onChange={(e) => updateLevel(level.id, { label: e.target.value })}
                      placeholder="Label (optional)"
                      className="flex-1 min-w-0 bg-neutral-800 border border-neutral-700 rounded px-2.5 py-1.5 text-xs text-neutral-300 placeholder-neutral-700 focus:outline-none focus:border-neutral-600"
                    />

                    {/* Price input */}
                    <div className="relative flex-shrink-0 w-28">
                      {direction === 'etf-to-futures' && (
                        <span className="absolute left-2 top-1/2 -translate-y-1/2 text-xs text-neutral-600">$</span>
                      )}
                      <input
                        type="number"
                        step={direction === 'etf-to-futures' ? '0.01' : '1'}
                        value={level.price}
                        onChange={(e) => updateLevel(level.id, { price: e.target.value })}
                        placeholder={inputPlaceholder}
                        className={clsx(
                          'w-full bg-neutral-800 border border-neutral-700 rounded py-1.5 text-xs font-mono text-neutral-200 placeholder-neutral-700 focus:outline-none focus:border-neutral-500',
                          direction === 'etf-to-futures' ? 'pl-4 pr-2' : 'px-2.5'
                        )}
                      />
                    </div>

                    {/* Remove */}
                    <button
                      onClick={() => removeLevel(level.id)}
                      className="flex-shrink-0 text-neutral-700 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                )
              })}
            </div>

            <button
              onClick={() => addLevel()}
              className="mt-3 flex items-center gap-1.5 text-xs text-neutral-600 hover:text-neutral-400 transition-colors"
            >
              <Plus size={12} />
              Add level
            </button>
          </div>
        </div>

        {/* RIGHT: Converted output */}
        <div className="lg:col-span-2">
          <div className="bg-neutral-900 border border-neutral-800 rounded-xl overflow-hidden sticky top-20">
            <div className="flex items-center justify-between px-5 py-3 border-b border-neutral-800 bg-neutral-800/40">
              <div>
                <div className="text-xs font-semibold text-neutral-400 uppercase tracking-wider">
                  {outputLabel} Equivalents
                </div>
                {isReady && readyCount > 0 && (
                  <div className="text-xs text-neutral-600 mt-0.5">
                    {readyCount} level{readyCount !== 1 ? 's' : ''} converted
                  </div>
                )}
              </div>
              <button
                onClick={copyAll}
                disabled={!isReady || readyCount === 0}
                className={clsx(
                  'flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all',
                  isReady && readyCount > 0
                    ? copied
                      ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                      : 'bg-neutral-700 text-neutral-200 hover:bg-neutral-600 border border-neutral-600'
                    : 'bg-neutral-800 text-neutral-700 border border-neutral-800 cursor-not-allowed'
                )}
              >
                {copied ? <Check size={12} /> : <Copy size={12} />}
                {copied ? 'Copied!' : 'Copy all'}
              </button>
            </div>

            <div className="p-5">
              {!isReady ? (
                <div className="text-center py-8 text-neutral-600 text-sm">
                  <div className="text-2xl mb-2">→</div>
                  Enter reference prices to see conversions
                </div>
              ) : readyCount === 0 ? (
                <div className="text-center py-8 text-neutral-600 text-sm">
                  Enter {inputLabel} prices in the levels above
                </div>
              ) : (
                <div className="space-y-2">
                  {convertedLevels.filter((l) => l.output !== null).map((l) => {
                    const t = LEVEL_TYPES[l.type]
                    const isEtfToFut = direction === 'etf-to-futures'
                    const inputDisplay = isEtfToFut
                      ? `$${parseFloat(l.price).toFixed(2)}`
                      : Math.round(parseFloat(l.price)).toLocaleString()
                    const outputDisplay = isEtfToFut
                      ? Math.round(l.output!).toLocaleString()
                      : `$${l.output!.toFixed(2)}`

                    return (
                      <div
                        key={l.id}
                        className={clsx(
                          'flex items-center gap-3 rounded-lg p-3 border',
                          t.bg, t.border
                        )}
                      >
                        <div className="flex-1 min-w-0">
                          <div className={clsx('text-xs font-semibold', t.color)}>
                            {l.label || LEVEL_TYPES[l.type].label}
                          </div>
                          <div className="text-xs text-neutral-600 flex items-center gap-1 mt-0.5">
                            <span className="font-mono">{inputDisplay}</span>
                            <ArrowRight size={9} />
                            <span className="font-mono text-neutral-400">{outputDisplay}</span>
                          </div>
                        </div>
                        <div className="font-mono font-bold text-lg text-neutral-100 flex-shrink-0">
                          {outputDisplay}
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}

              {isReady && (
                <div className="mt-4 pt-4 border-t border-neutral-800 text-xs text-neutral-700 space-y-1">
                  <div>Multiplier: <span className="font-mono text-neutral-500">{multiplier?.toFixed(4)}</span></div>
                  <div>{cfg.etfLabel} ref: <span className="font-mono text-neutral-500">${parseFloat(refEtf || '0').toFixed(2)}</span></div>
                  <div>{cfg.futuresLabel} ref: <span className="font-mono text-neutral-500">{parseFloat(refFut || '0').toLocaleString()}</span></div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* How it works */}
      <div className="mt-10 border-t border-neutral-800 pt-10">
        <h2 className="text-lg font-bold text-neutral-100 mb-4">How it works</h2>
        <div className="grid sm:grid-cols-2 gap-4 text-sm text-neutral-400 leading-relaxed">
          <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-5">
            <h3 className="font-semibold text-neutral-200 mb-2">Why the multiplier isn&apos;t fixed</h3>
            <p>
              QQQ is an ETF whose price tracks the Nasdaq 100 index (NDX) with small deviations
              from NAV that accumulate over time. NQ futures directly track NDX. The ratio between
              them isn&apos;t a clean fixed number — it drifts slowly and can shift by several tenths
              of a point over weeks. Entering both live prices each session gives you the exact
              current ratio rather than a stale approximation.
            </p>
          </div>
          <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-5">
            <h3 className="font-semibold text-neutral-200 mb-2">Recalibrate during the session</h3>
            <p>
              For most GEX analysis the daily open price is a good enough calibration. If you&apos;re
              using this intraday near the open or close — when the ETF/futures basis can widen
              slightly — it&apos;s worth refreshing both reference prices. The multiplier display
              updates instantly.
            </p>
          </div>
          <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-5">
            <h3 className="font-semibold text-neutral-200 mb-2">SPY → ES follows the same logic</h3>
            <p>
              SPY tracks the S&P 500 index (SPX). ES futures also track SPX. The ratio is roughly
              10:1 (ES is ~10× SPY), but the same drift applies. Use the SPY → ES mode for
              converting GEX levels or key SPX options strikes to ES chart levels.
            </p>
          </div>
          <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-5">
            <h3 className="font-semibold text-neutral-200 mb-2">Inverse mode</h3>
            <p>
              The direction toggle converts both ways. If you have an NQ level you want to
              cross-reference against QQQ options strikes or GEX data, switch to
              NQ → QQQ mode and enter the futures price to get the ETF equivalent.
            </p>
          </div>
        </div>

        {/* GEX level type reference */}
        <div className="mt-6 bg-neutral-900 border border-neutral-800 rounded-xl p-5">
          <div className="flex items-start gap-2 mb-3">
            <Info size={13} className="text-neutral-600 mt-0.5 flex-shrink-0" />
            <h3 className="text-xs font-semibold text-neutral-400 uppercase tracking-wider">
              GEX level type reference
            </h3>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {[
              { type: 'gamma-flip',  desc: 'Level where dealer gamma flips from positive to negative. Above = dampened vol, below = amplified vol.' },
              { type: 'call-wall',   desc: 'Strike with largest call gamma concentration. Strong overhead resistance — dealers sell rallies here.' },
              { type: 'put-wall',    desc: 'Strike with largest put gamma concentration. Downside support — dealers buy dips here.' },
              { type: 'vol-trigger', desc: 'Level where realized vol behaviour changes. Often coincides with gamma flip.' },
              { type: 'hv-trigger',  desc: 'High volatility trigger — level below which dealers become long gamma in a volatile regime.' },
              { type: 'key-level',   desc: 'Significant options strike or expiry cluster. Watch for reaction as price approaches.' },
            ].map((item) => {
              const t = LEVEL_TYPES[item.type as LevelType]
              return (
                <div key={item.type} className="flex items-start gap-2">
                  <span className={clsx('inline-block px-2 py-0.5 rounded text-xs font-medium flex-shrink-0', t.color, t.bg)}>
                    {t.label}
                  </span>
                  <p className="text-xs text-neutral-600 leading-relaxed">{item.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Link to position sizer */}
      <div className="mt-8 bg-neutral-900 border border-neutral-800 rounded-xl p-4 flex items-center justify-between gap-4 flex-wrap">
        <div>
          <div className="text-sm font-medium text-neutral-300">Using GEX levels to set stops?</div>
          <div className="text-xs text-neutral-500 mt-0.5">
            Once you have your NQ levels, use the position sizer to calculate max contracts within your firm&apos;s drawdown rules.
          </div>
        </div>
        <Link
          href="/calculator"
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-neutral-800 hover:bg-neutral-700 text-neutral-200 text-sm font-medium rounded-lg transition-colors whitespace-nowrap"
        >
          NQ Position Sizer <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  )
}
