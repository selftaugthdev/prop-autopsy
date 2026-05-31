import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="border-t border-neutral-800 mt-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-red-500 font-mono text-lg">⚔</span>
              <span className="font-bold text-neutral-100 tracking-tight">
                PROP<span className="text-red-500">AUTOPSY</span>
              </span>
            </div>
            <p className="text-sm text-neutral-500 max-w-xs leading-relaxed">
              Forensic reviews for funded futures traders. Written by an active NQ/MNQ trader.
              No paid placements. No fluff. Just the autopsy.
            </p>
          </div>

          {/* Reviews */}
          <div>
            <h4 className="text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-3">
              Reviews
            </h4>
            <ul className="space-y-2">
              {[
                { href: '/firms/apex', label: 'Apex Trader Funding' },
                { href: '/firms/tradeify', label: 'Tradeify' },
                { href: '/firms/tradeday', label: 'TradeDay' },
                { href: '/firms/topstep', label: 'Topstep' },
                { href: '/firms/myfundedfutures', label: 'My Funded Futures' },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-neutral-500 hover:text-neutral-300 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Tools */}
          <div>
            <h4 className="text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-3">
              Tools
            </h4>
            <ul className="space-y-2">
              {[
                { href: '/compare', label: 'Comparison Table' },
                { href: '/calculator', label: 'Calculators' },
                { href: '/gex-converter', label: 'GEX Level Converter' },
                { href: '/rule-changes', label: 'Rule Change Tracker' },
                { href: '/hidden-costs', label: 'Hidden Costs Guide' },
                { href: '/countries', label: 'Country Eligibility' },
                { href: '/payouts', label: 'Payout Tracker' },
                { href: '/quiz', label: 'Firm Finder Quiz' },
                { href: '/guide', label: 'Prop Firm Success Guide' },
                { href: '/blog', label: 'Analysis' },
                { href: '/newsletter', label: 'Newsletter' },
                { href: '/about', label: 'Transparency' },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-neutral-500 hover:text-neutral-300 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Disclosure */}
        <div className="border-t border-neutral-800 pt-8">
          <p className="text-xs text-neutral-600 leading-relaxed max-w-3xl mb-4">
            <strong className="text-neutral-500">Affiliate disclosure:</strong> PropAutopsy
            participates in affiliate programs with some reviewed firms. When you click certain links
            on this site and make a purchase, PropAutopsy may receive a commission. This never
            influences review scores or editorial coverage — all reviews are written independently
            based on real trading experience. Affiliate relationships are disclosed on each review
            page and on the{' '}
            <Link href="/about" className="text-neutral-400 hover:text-neutral-200 underline">
              Transparency page
            </Link>
            .
          </p>
          <p className="text-xs text-neutral-600">
            © 2026 PropAutopsy. Not financial advice. Futures trading involves substantial risk of
            loss. Past performance is not indicative of future results.
          </p>
        </div>
      </div>
    </footer>
  )
}
