import type { Metadata } from 'next'
import './globals.css'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: {
    default: 'PropAutopsy — Forensic Reviews for Futures Prop Traders',
    template: '%s | PropAutopsy',
  },
  description:
    'Forensic reviews of futures prop firms. Real failure analysis, true cost modeling, and macro-aware firm fit. No discount codes. No fluff. Just the autopsy.',
  keywords: [
    'futures prop firm review',
    'prop trading firm',
    'funded futures account',
    'apex trader funding',
    'tradeify review',
    'topstep review',
    'prop firm comparison',
    'true cost calculator',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://propautopsy.com',
    siteName: 'PropAutopsy',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="bg-neutral-950">
      <body className="min-h-screen bg-neutral-950 text-neutral-100 flex flex-col">
        <Navigation />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
