import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'QQQ / NQ Options Levels Converter — GEX to Futures',
  description:
    'Convert QQQ GEX levels, gamma flip, call wall and put wall to NQ futures price equivalents. Also converts SPY options levels to ES futures. Calibrates to live prices.',
}

export default function GEXLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
