import type { FirmStatus } from '@/lib/types'
import clsx from 'clsx'

interface Props {
  status: FirmStatus
  size?: 'sm' | 'md'
}

const config: Record<FirmStatus, { label: string; dot: string; text: string; bg: string }> = {
  active: {
    label: 'Active & Paying',
    dot: 'bg-green-400',
    text: 'text-green-400',
    bg: 'bg-green-400/10 border-green-400/20',
  },
  paused_payouts: {
    label: 'Payouts Paused',
    dot: 'bg-amber-400',
    text: 'text-amber-400',
    bg: 'bg-amber-400/10 border-amber-400/20',
  },
  closed: {
    label: 'Closed',
    dot: 'bg-red-500',
    text: 'text-red-500',
    bg: 'bg-red-500/10 border-red-500/20',
  },
  under_review: {
    label: 'Under Review',
    dot: 'bg-neutral-400',
    text: 'text-neutral-400',
    bg: 'bg-neutral-400/10 border-neutral-400/20',
  },
}

export default function FirmStatusBadge({ status, size = 'sm' }: Props) {
  const c = config[status]
  return (
    <span
      className={clsx(
        'inline-flex items-center gap-1.5 rounded-full border font-medium',
        c.bg,
        c.text,
        size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-2.5 py-1 text-xs'
      )}
    >
      <span className={clsx('rounded-full flex-shrink-0 animate-pulse-slow', c.dot, size === 'sm' ? 'w-1.5 h-1.5' : 'w-2 h-2')} />
      {c.label}
    </span>
  )
}
