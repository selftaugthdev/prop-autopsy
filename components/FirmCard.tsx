import Link from 'next/link'
import { ChevronRight, Star } from 'lucide-react'
import type { Firm } from '@/lib/types'
import FirmStatusBadge from './FirmStatusBadge'
import { getDrawdownLabel } from '@/lib/firms'

interface Props {
  firm: Firm
  showScore?: boolean
}

export default function FirmCard({ firm, showScore = true }: Props) {
  return (
    <Link
      href={`/firms/${firm.slug}`}
      className="group block bg-neutral-900 border border-neutral-800 rounded-xl p-5 hover:border-neutral-700 hover:bg-neutral-900/80 transition-all"
    >
      <div className="flex items-start justify-between mb-3">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="font-mono text-xs text-neutral-600">#{firm.reportNumber}</span>
            <FirmStatusBadge status={firm.status} />
          </div>
          <h3 className="font-semibold text-neutral-100 group-hover:text-white transition-colors">
            {firm.name}
          </h3>
        </div>
        {showScore && (
          <div className="text-right flex-shrink-0 ml-4">
            <div className="flex items-center gap-1 justify-end">
              <Star size={12} className="text-amber-400 fill-amber-400" />
              <span className="font-bold text-neutral-100 font-mono">{firm.overallScore}</span>
            </div>
            <span className="text-xs text-neutral-600">/10</span>
          </div>
        )}
      </div>

      <p className="text-sm text-neutral-400 mb-4 leading-relaxed">{firm.tagline}</p>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
        <div>
          <div className="text-xs text-neutral-600 mb-0.5">50K Price</div>
          <div className="text-sm font-mono font-medium text-neutral-200">
            {firm.feeModel === 'subscription' ? (
              <>${firm.price50k}<span className="text-xs font-sans text-neutral-500">/mo</span></>
            ) : (
              <>${firm.price50k}</>
            )}
          </div>
        </div>
        <div>
          <div className="text-xs text-neutral-600 mb-0.5">Drawdown</div>
          <div className="text-sm font-medium text-neutral-200">
            {getDrawdownLabel(firm.drawdownType)}
          </div>
        </div>
        <div>
          <div className="text-xs text-neutral-600 mb-0.5">Split</div>
          <div className="text-sm font-mono font-medium text-neutral-200">{firm.profitSplit}%</div>
        </div>
        <div>
          <div className="text-xs text-neutral-600 mb-0.5">Consistency</div>
          <div className={`text-sm font-medium ${firm.hasConsistencyRule ? 'text-red-400' : 'text-green-400'}`}>
            {firm.hasConsistencyRule ? 'Yes' : 'None'}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between pt-3 border-t border-neutral-800">
        <div className="flex gap-3">
          {firm.newsTrading === 'allowed' && (
            <span className="text-xs text-green-400 bg-green-400/10 rounded px-2 py-0.5">
              News OK
            </span>
          )}
          {firm.holdOverWeekend && (
            <span className="text-xs text-blue-400 bg-blue-400/10 rounded px-2 py-0.5">
              Wknd holds
            </span>
          )}
          {firm.newsTrading === 'restricted' && (
            <span className="text-xs text-amber-400 bg-amber-400/10 rounded px-2 py-0.5">
              News restricted
            </span>
          )}
        </div>
        <span className="text-xs text-neutral-600 group-hover:text-red-500 transition-colors flex items-center gap-0.5">
          Read autopsy <ChevronRight size={12} />
        </span>
      </div>
    </Link>
  )
}
