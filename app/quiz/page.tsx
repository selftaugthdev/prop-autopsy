'use client'

import { useState } from 'react'
import Link from 'next/link'
import { firms } from '@/lib/firms'
import type { Firm } from '@/lib/types'
import FirmStatusBadge from '@/components/FirmStatusBadge'
import { ChevronRight, RotateCcw } from 'lucide-react'

const questions = [
  {
    id: 'instrument',
    question: 'What do you primarily trade?',
    options: [
      { value: 'nq', label: 'NQ / MNQ', sub: 'E-mini or Micro Nasdaq' },
      { value: 'es', label: 'ES / MES', sub: 'E-mini or Micro S&P 500' },
      { value: 'both', label: 'Both NQ and ES', sub: 'I trade multiple contracts' },
      { value: 'other', label: 'Other futures', sub: 'CL, GC, ZB, etc.' },
    ],
  },
  {
    id: 'news',
    question: 'Do you trade around scheduled news events?',
    sub: 'FOMC, CPI, NFP, earnings',
    options: [
      { value: 'core', label: 'Yes — it\'s central to my edge', sub: 'I specifically trade macro releases' },
      { value: 'sometimes', label: 'Sometimes', sub: 'Occasionally, not my main strategy' },
      { value: 'no', label: 'No', sub: 'I avoid news events entirely' },
    ],
  },
  {
    id: 'style',
    question: 'What best describes your trading style?',
    options: [
      { value: 'scalp', label: 'Scalping', sub: 'Many trades per session, tight stops' },
      { value: 'day', label: 'Day trading', sub: 'Few trades per day, close by EOD' },
      { value: 'swing', label: 'Swing / overnight holds', sub: 'Hold positions into next session' },
    ],
  },
  {
    id: 'budget',
    question: 'What\'s your budget per evaluation attempt?',
    options: [
      { value: 'low', label: 'Under $100', sub: 'Keep costs minimal' },
      { value: 'mid', label: '$100–$200', sub: 'Reasonable range' },
      { value: 'any', label: 'Cost isn\'t a major factor', sub: 'I care more about rules' },
    ],
  },
  {
    id: 'experience',
    question: 'Have you been funded at a prop firm before?',
    options: [
      { value: 'first', label: 'First time', sub: 'New to prop firms' },
      { value: 'prior', label: 'Previously funded', sub: 'I\'ve had funded accounts before' },
      { value: 'active', label: 'Currently funded', sub: 'Active at another firm now' },
    ],
  },
]

type Answers = Record<string, string>

function scoreFirm(firm: Firm, answers: Answers): number {
  let score = firm.overallScore * 10

  // News events
  if (answers.news === 'core') {
    if (firm.newsTrading === 'allowed') score += 30
    else if (firm.newsTrading === 'restricted') score -= 20
    else score -= 40
    if (firm.hasConsistencyRule) score -= 20
    else score += 20
  } else if (answers.news === 'sometimes') {
    if (firm.newsTrading === 'allowed') score += 10
    else if (firm.newsTrading === 'prohibited') score -= 10
    if (firm.hasConsistencyRule) score -= 5
  }

  // Style
  if (answers.style === 'scalp') {
    if (firm.hasConsistencyRule) score -= 20
    else score += 10
    if (firm.feeModel === 'one-time') score += 5
  } else if (answers.style === 'swing') {
    if (!firm.holdOverWeekend) score -= 25
    else score += 15
  }

  // Budget
  if (answers.budget === 'low') {
    if (firm.price50k <= 100) score += 30
    else if (firm.price50k <= 150) score += 10
    else if (firm.feeModel === 'subscription') score -= 20
    else score -= 10
  } else if (answers.budget === 'mid') {
    if (firm.price50k <= 200 && firm.feeModel === 'one-time') score += 10
    else if (firm.feeModel === 'subscription') score -= 10
  }

  // Experience
  if (answers.experience === 'first') {
    if (firm.trustpilotReviewCount >= 1000) score += 15
    if (firm.overallScore >= 8) score += 10
    if (firm.hasConsistencyRule) score -= 10
    if (firm.drawdownType === 'intraday-trailing') score -= 10
  }

  // Instrument
  if (answers.instrument === 'nq' || answers.instrument === 'both') {
    if (firm.newsTrading === 'allowed' && !firm.hasConsistencyRule) score += 15
    if (firm.drawdownType === 'intraday-trailing') score -= 15
  }

  return score
}

function getReason(firm: Firm, answers: Answers): string {
  const parts: string[] = []
  if (answers.news === 'core') {
    if (firm.newsTrading === 'allowed') parts.push('news trading fully allowed')
    else if (firm.newsTrading === 'restricted') parts.push('⚠ news trading restricted')
  }
  if (!firm.hasConsistencyRule) parts.push('no consistency rule')
  else parts.push('⚠ has consistency rule')
  if (answers.style === 'swing' && firm.holdOverWeekend) parts.push('weekend holds allowed')
  if (answers.budget === 'low' && firm.price50k <= 100) parts.push(`low price ($${firm.price50k})`)
  return parts.join(' · ')
}

export default function QuizPage() {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<Answers>({})
  const [done, setDone] = useState(false)

  const handleAnswer = (questionId: string, value: string) => {
    const newAnswers = { ...answers, [questionId]: value }
    setAnswers(newAnswers)
    if (step < questions.length - 1) {
      setStep(step + 1)
    } else {
      setDone(true)
    }
  }

  const reset = () => {
    setStep(0)
    setAnswers({})
    setDone(false)
  }

  const ranked = done
    ? [...firms]
        .map((f) => ({ firm: f, score: scoreFirm(f, answers) }))
        .sort((a, b) => b.score - a.score)
    : []

  const top2 = ranked.slice(0, 2)

  if (done) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-12">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 font-mono text-xs text-green-500 bg-green-500/10 border border-green-500/20 rounded-full px-3 py-1 mb-4">
            FIRM FINDER RESULT
          </div>
          <h1 className="text-3xl font-black text-neutral-100 mb-2">Your matches</h1>
          <p className="text-sm text-neutral-400">
            Based on your answers. Read the full autopsies before deciding.
          </p>
        </div>

        <div className="space-y-4 mb-8">
          {top2.map((r, i) => (
            <div
              key={r.firm.slug}
              className={`bg-neutral-900 border rounded-xl p-5 ${
                i === 0 ? 'border-green-500/30' : 'border-neutral-800'
              }`}
            >
              <div className="flex items-start justify-between gap-3 mb-3">
                <div>
                  <div className="text-xs font-mono text-neutral-600 mb-1">
                    {i === 0 ? '⭐ Top match' : 'Runner-up'}
                  </div>
                  <h3 className="text-xl font-bold text-neutral-100">{r.firm.name}</h3>
                </div>
                <div className="text-right flex-shrink-0">
                  <FirmStatusBadge status={r.firm.status} />
                </div>
              </div>
              <p className="text-xs text-green-400 mb-3">
                {getReason(r.firm, answers)}
              </p>
              <p className="text-sm text-neutral-400 leading-relaxed mb-4">
                {r.firm.verdict.slice(0, 180)}...
              </p>
              <div className="grid grid-cols-3 gap-2 mb-4">
                <div className="bg-neutral-950 rounded p-2">
                  <div className="text-xs text-neutral-600">50K Price</div>
                  <div className="text-sm font-mono font-medium text-neutral-200">
                    ${r.firm.price50k}{r.firm.feeModel === 'subscription' ? '/mo' : ''}
                  </div>
                </div>
                <div className="bg-neutral-950 rounded p-2">
                  <div className="text-xs text-neutral-600">Split</div>
                  <div className="text-sm font-mono font-medium text-neutral-200">{r.firm.profitSplit}%</div>
                </div>
                <div className="bg-neutral-950 rounded p-2">
                  <div className="text-xs text-neutral-600">Score</div>
                  <div className="text-sm font-mono font-medium text-amber-400">{r.firm.overallScore}/10</div>
                </div>
              </div>
              <Link
                href={`/firms/${r.firm.slug}`}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-red-500 hover:text-red-400 transition-colors"
              >
                Read full autopsy <ChevronRight size={14} />
              </Link>
            </div>
          ))}
        </div>

        {/* All results */}
        <div className="mb-6">
          <h3 className="text-sm font-semibold text-neutral-500 mb-3">Full ranking for your profile</h3>
          <div className="space-y-2">
            {ranked.map((r, i) => (
              <Link
                key={r.firm.slug}
                href={`/firms/${r.firm.slug}`}
                className="flex items-center gap-3 bg-neutral-900 border border-neutral-800 rounded-lg px-4 py-2.5 hover:border-neutral-700 transition-colors group"
              >
                <span className="font-mono text-xs text-neutral-600 w-5">#{i + 1}</span>
                <span className="flex-1 text-sm text-neutral-300 group-hover:text-neutral-100">{r.firm.name}</span>
                <span className="font-mono text-xs text-amber-400">{r.firm.overallScore}/10</span>
                <ChevronRight size={12} className="text-neutral-700 group-hover:text-neutral-400" />
              </Link>
            ))}
          </div>
        </div>

        <button
          onClick={reset}
          className="flex items-center gap-2 text-sm text-neutral-500 hover:text-neutral-300 transition-colors"
        >
          <RotateCcw size={14} />
          Retake the quiz
        </button>
      </div>
    )
  }

  const q = questions[step]
  return (
    <div className="max-w-xl mx-auto px-4 sm:px-6 py-12">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 font-mono text-xs text-red-500 bg-red-500/10 border border-red-500/20 rounded-full px-3 py-1 mb-4">
          FIRM FINDER
        </div>
        <h1 className="text-2xl font-black text-neutral-100 mb-2">Find your firm</h1>
        <p className="text-sm text-neutral-400">
          5 questions. Personalized recommendation based on your strategy.
        </p>
      </div>

      {/* Progress */}
      <div className="mb-8">
        <div className="flex justify-between text-xs text-neutral-600 mb-2">
          <span>Question {step + 1} of {questions.length}</span>
          <span>{Math.round(((step + 1) / questions.length) * 100)}%</span>
        </div>
        <div className="h-1.5 bg-neutral-800 rounded-full">
          <div
            className="h-full bg-red-600 rounded-full transition-all duration-300"
            style={{ width: `${((step + 1) / questions.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Question */}
      <div className="mb-6">
        <h2 className="text-xl font-bold text-neutral-100 mb-1">{q.question}</h2>
        {'sub' in q && q.sub && <p className="text-sm text-neutral-500">{q.sub}</p>}
      </div>

      {/* Options */}
      <div className="space-y-2">
        {q.options.map((opt) => (
          <button
            key={opt.value}
            onClick={() => handleAnswer(q.id, opt.value)}
            className="w-full text-left bg-neutral-900 border border-neutral-800 rounded-xl p-4 hover:border-neutral-600 hover:bg-neutral-800/60 transition-all group"
          >
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm font-medium text-neutral-200 group-hover:text-white transition-colors">
                  {opt.label}
                </div>
                {opt.sub && <div className="text-xs text-neutral-500 mt-0.5">{opt.sub}</div>}
              </div>
              <ChevronRight size={16} className="text-neutral-700 group-hover:text-neutral-400 transition-colors" />
            </div>
          </button>
        ))}
      </div>

      {/* Back */}
      {step > 0 && (
        <button
          onClick={() => setStep(step - 1)}
          className="mt-6 text-xs text-neutral-600 hover:text-neutral-400 transition-colors"
        >
          ← Back
        </button>
      )}
    </div>
  )
}
