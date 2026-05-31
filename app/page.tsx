import Link from 'next/link'
import { ChevronRight, ArrowRight, AlertTriangle, CheckCircle2, BookOpen } from 'lucide-react'
import { firms } from '@/lib/firms'
import { posts, getCategoryLabel } from '@/lib/posts'
import FirmCard from '@/components/FirmCard'
import FirmStatusBadge from '@/components/FirmStatusBadge'

export default function HomePage() {
  const latestFirm = firms[0]
  const featuredPosts = posts.slice(0, 3)

  return (
    <div>
      {/* Hero */}
      <section className="relative border-b border-neutral-800 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(220,38,38,0.08)_0%,_transparent_70%)] pointer-events-none" />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-20 sm:py-28 relative">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 mb-6">
              <span className="font-mono text-xs text-red-500 bg-red-500/10 border border-red-500/20 rounded-full px-3 py-1">
                FUTURES PROP FIRM REVIEWS
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-neutral-100 leading-tight mb-6">
              We cut open the firms
              <br />
              <span className="text-red-500">so you don&apos;t get cut down.</span>
            </h1>
            <p className="text-lg sm:text-xl text-neutral-400 mb-8 leading-relaxed max-w-2xl">
              Forensic reviews for funded futures traders. Real failure analysis. True cost
              modeling. Macro-aware firm fit. No discount codes. No paid placements.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href="/firms"
                className="inline-flex items-center gap-2 px-5 py-3 bg-red-600 hover:bg-red-500 text-white font-semibold rounded-lg transition-colors"
              >
                Read the Autopsies
                <ChevronRight size={16} />
              </Link>
              <Link
                href="/compare"
                className="inline-flex items-center gap-2 px-5 py-3 bg-neutral-800 hover:bg-neutral-700 text-neutral-200 font-semibold rounded-lg transition-colors"
              >
                Compare All Firms
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Credibility bar */}
      <section className="border-b border-neutral-800 bg-neutral-900/30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-neutral-500">
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400"></span>
              Written by an active NQ/MNQ trader
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400"></span>
              No paid placements
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400"></span>
              Affiliate relationships disclosed on every page
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400"></span>
              {firms.length} firms reviewed
            </span>
          </div>
        </div>
      </section>

      {/* Latest autopsy */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-neutral-100">Latest Autopsy</h2>
          <Link
            href="/firms"
            className="text-sm text-neutral-500 hover:text-neutral-300 flex items-center gap-1 transition-colors"
          >
            All reviews <ArrowRight size={14} />
          </Link>
        </div>
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Featured */}
          <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-6 hover:border-neutral-700 transition-colors">
            <div className="flex items-center gap-2 mb-4">
              <span className="font-mono text-xs text-neutral-600">#{latestFirm.reportNumber}</span>
              <FirmStatusBadge status={latestFirm.status} size="md" />
            </div>
            <h3 className="text-2xl font-bold text-neutral-100 mb-2">{latestFirm.name}</h3>
            <p className="text-neutral-400 text-sm leading-relaxed mb-4">
              {latestFirm.verdict.slice(0, 220)}...
            </p>
            <div className="grid grid-cols-2 gap-4 mb-5">
              <div>
                <div className="text-xs text-neutral-600 mb-1">Score</div>
                <div className="text-3xl font-black font-mono text-amber-400">
                  {latestFirm.overallScore}
                  <span className="text-sm text-neutral-600 font-sans">/10</span>
                </div>
              </div>
              <div className="space-y-1">
                <div className="text-xs text-neutral-600">Quick verdict</div>
                {latestFirm.pros.slice(0, 2).map((p, i) => (
                  <div key={i} className="flex items-start gap-1.5 text-xs text-green-400">
                    <CheckCircle2 size={12} className="mt-0.5 flex-shrink-0" />
                    {p}
                  </div>
                ))}
                {latestFirm.cons.slice(0, 1).map((c, i) => (
                  <div key={i} className="flex items-start gap-1.5 text-xs text-red-400">
                    <AlertTriangle size={12} className="mt-0.5 flex-shrink-0" />
                    {c}
                  </div>
                ))}
              </div>
            </div>
            <Link
              href={`/firms/${latestFirm.slug}`}
              className="inline-flex items-center gap-2 text-sm font-medium text-red-400 hover:text-red-300 transition-colors"
            >
              Read full autopsy <ChevronRight size={14} />
            </Link>
          </div>

          {/* Other firms */}
          <div className="space-y-3">
            {firms.slice(1, 4).map((firm) => (
              <FirmCard key={firm.slug} firm={firm} />
            ))}
          </div>
        </div>
      </section>

      {/* Firm status board */}
      <section className="border-t border-neutral-800 bg-neutral-900/30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
          <h2 className="text-xl font-bold text-neutral-100 mb-2">Firm Status Board</h2>
          <p className="text-sm text-neutral-500 mb-6">
            Current operational status for all reviewed firms. Updated when changes are reported.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {firms.map((firm) => (
              <Link
                key={firm.slug}
                href={`/firms/${firm.slug}`}
                className="bg-neutral-900 border border-neutral-800 rounded-lg p-3 hover:border-neutral-700 transition-colors"
              >
                <div className="text-sm font-medium text-neutral-200 mb-2">{firm.name}</div>
                <FirmStatusBadge status={firm.status} />
                <div className="mt-2 text-xs text-neutral-600 font-mono">
                  Verified {new Date(firm.lastVerified).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why PropAutopsy */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-neutral-100 mb-4">
            Every other review site tells you the rules.
            <br />
            <span className="text-red-500">We tell you how you&apos;ll fail them.</span>
          </h2>
          <p className="text-neutral-400 leading-relaxed">
            Prop firm rules look simple on paper. Failure scenarios don&apos;t announce themselves in
            advance. PropAutopsy breaks down the exact sequences — market conditions, rule
            interactions, psychological traps — that end evaluation accounts.
          </p>
        </div>
        <div className="grid sm:grid-cols-3 gap-6">
          {[
            {
              icon: '🔬',
              title: 'Failure Analysis',
              body: 'Specific scenarios for each firm. Not just "watch your drawdown" — the exact sequences that blow eval accounts.',
            },
            {
              icon: '💰',
              title: 'True Cost Modeling',
              body: 'The headline eval fee is not the cost. Expected attempts × fee is the cost. Our calculator models the real number.',
            },
            {
              icon: '📊',
              title: 'Macro-Aware Fit',
              body: 'Some firms punish FOMC traders. Some punish choppy-market scalpers. Rule-to-strategy matching matters.',
            },
          ].map((item) => (
            <div
              key={item.title}
              className="bg-neutral-900 border border-neutral-800 rounded-xl p-5"
            >
              <div className="text-2xl mb-3">{item.icon}</div>
              <h3 className="font-semibold text-neutral-100 mb-2">{item.title}</h3>
              <p className="text-sm text-neutral-400 leading-relaxed">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="border-t border-neutral-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
          <div className="max-w-xl mx-auto text-center">
            <h2 className="text-2xl font-bold text-neutral-100 mb-3">Stay ahead of rule changes</h2>
            <p className="text-neutral-400 text-sm mb-6 leading-relaxed">
              Firm rules change without notice. Promo windows open and close. Get a weekly briefing:
              firm status updates, rule changes, macro calendar + firm fit, and promo timing.
            </p>
            <Link
              href="/newsletter"
              className="inline-flex items-center gap-2 px-6 py-3 bg-neutral-800 hover:bg-neutral-700 text-neutral-200 font-medium rounded-lg transition-colors"
            >
              Subscribe — it&apos;s free <ChevronRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Blog preview */}
      <section className="border-t border-neutral-800 bg-neutral-900/20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-neutral-100">Analysis</h2>
            <Link
              href="/blog"
              className="text-sm text-neutral-500 hover:text-neutral-300 flex items-center gap-1 transition-colors"
            >
              All posts <ArrowRight size={14} />
            </Link>
          </div>
          <div className="grid sm:grid-cols-3 gap-4">
            {featuredPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group bg-neutral-900 border border-neutral-800 rounded-xl p-5 hover:border-neutral-700 transition-all"
              >
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs font-medium text-red-500 bg-red-500/10 rounded px-2 py-0.5">
                    {getCategoryLabel(post.category)}
                  </span>
                  <span className="text-xs text-neutral-600">{post.readTime} min read</span>
                </div>
                <h3 className="font-semibold text-neutral-100 mb-2 leading-snug group-hover:text-white transition-colors">
                  {post.title}
                </h3>
                <p className="text-xs text-neutral-500 leading-relaxed line-clamp-3">
                  {post.excerpt}
                </p>
                <div className="mt-3 flex items-center gap-1 text-xs text-neutral-600 group-hover:text-red-500 transition-colors">
                  <BookOpen size={12} />
                  Read analysis
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
