'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'
import clsx from 'clsx'

const navLinks = [
  { href: '/firms', label: 'Firms' },
  { href: '/best', label: 'Best For' },
  { href: '/compare', label: 'Compare' },
  { href: '/calculator', label: 'Tools' },
  { href: '/rule-changes', label: 'Rule Changes' },
  { href: '/guide', label: 'Guide' },
  { href: '/blog', label: 'Analysis' },
]

export default function Navigation() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  return (
    <nav className="sticky top-0 z-50 bg-neutral-950/95 backdrop-blur border-b border-neutral-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-14">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <span className="text-red-500 font-mono text-lg font-bold tracking-tight">⚔</span>
            <span className="font-bold text-neutral-100 tracking-tight text-sm sm:text-base">
              PROP<span className="text-red-500">AUTOPSY</span>
            </span>
          </Link>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={clsx(
                  'px-3 py-1.5 rounded text-sm font-medium transition-colors',
                  pathname?.startsWith(link.href)
                    ? 'text-neutral-100 bg-neutral-800'
                    : 'text-neutral-400 hover:text-neutral-100 hover:bg-neutral-800/50'
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/about"
              className="text-sm text-neutral-500 hover:text-neutral-300 transition-colors"
            >
              About
            </Link>
            <Link
              href="/quiz"
              className="px-3 py-1.5 bg-red-600 hover:bg-red-500 text-white text-sm font-medium rounded transition-colors"
            >
              Find My Firm
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden text-neutral-400 hover:text-neutral-100 p-1"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-neutral-800 bg-neutral-950">
          <div className="px-4 py-3 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={clsx(
                  'block px-3 py-2 rounded text-sm font-medium transition-colors',
                  pathname?.startsWith(link.href)
                    ? 'text-neutral-100 bg-neutral-800'
                    : 'text-neutral-400 hover:text-neutral-100'
                )}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/payouts"
              onClick={() => setOpen(false)}
              className="block px-3 py-2 rounded text-sm font-medium text-neutral-400 hover:text-neutral-100"
            >
              Payout Tracker
            </Link>
            <Link
              href="/about"
              onClick={() => setOpen(false)}
              className="block px-3 py-2 rounded text-sm font-medium text-neutral-400 hover:text-neutral-100"
            >
              About
            </Link>
          </div>
        </div>
      )}
    </nav>
  )
}
