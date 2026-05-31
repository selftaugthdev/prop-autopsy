import type { Metadata } from 'next'
import Link from 'next/link'
import { posts, getCategoryLabel } from '@/lib/posts'
import { Clock, ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Analysis — Failure Analysis, True Cost, Firm Comparisons',
  description:
    'Deep analysis of futures prop firm failures, true cost breakdowns, macro calendar + firm fit, and rule change tracking.',
}

export default function BlogPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
      {/* Header */}
      <div className="mb-10">
        <h1 className="text-3xl sm:text-4xl font-black text-neutral-100 mb-3">Analysis</h1>
        <p className="text-neutral-400 max-w-2xl leading-relaxed text-sm">
          Failure analysis, true cost deep dives, firm comparisons, and macro calendar + firm fit.
          Not a blog. An operating manual for funded futures traders.
        </p>
      </div>

      {/* Category filters */}
      <div className="flex flex-wrap gap-2 mb-8">
        {[
          { label: 'All', value: 'all' },
          { label: 'Failure Analysis', value: 'failure-analysis' },
          { label: 'True Cost', value: 'true-cost' },
          { label: 'Comparison', value: 'comparison' },
          { label: 'Rule Changes', value: 'rule-changes' },
          { label: 'Macro Fit', value: 'macro-fit' },
        ].map((cat) => (
          <span
            key={cat.value}
            className={`px-3 py-1 rounded-full text-xs border cursor-pointer ${
              cat.value === 'all'
                ? 'border-neutral-600 text-neutral-300 bg-neutral-800'
                : 'border-neutral-800 text-neutral-500 hover:border-neutral-700 hover:text-neutral-300'
            }`}
          >
            {cat.label}
          </span>
        ))}
      </div>

      {/* Posts */}
      <div className="space-y-6">
        {posts.map((post) => (
          <article
            key={post.slug}
            className="group bg-neutral-900 border border-neutral-800 rounded-xl p-6 hover:border-neutral-700 transition-all"
          >
            <div className="flex items-center gap-3 mb-3">
              <span className="text-xs font-medium text-red-500 bg-red-500/10 rounded px-2 py-0.5">
                {getCategoryLabel(post.category)}
              </span>
              <span className="flex items-center gap-1 text-xs text-neutral-600">
                <Clock size={11} />
                {post.readTime} min read
              </span>
              <span className="text-xs text-neutral-700">
                {new Date(post.publishedAt).toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric',
                })}
              </span>
            </div>
            <h2 className="text-xl font-bold text-neutral-100 mb-2 group-hover:text-white transition-colors leading-snug">
              {post.title}
            </h2>
            <p className="text-sm text-neutral-400 leading-relaxed mb-4">{post.excerpt}</p>
            <Link
              href={`/blog/${post.slug}`}
              className="inline-flex items-center gap-1.5 text-sm text-red-500 hover:text-red-400 font-medium transition-colors"
            >
              Read analysis <ArrowRight size={14} />
            </Link>
          </article>
        ))}
      </div>

      {/* Newsletter CTA */}
      <div className="mt-12 bg-neutral-900 border border-neutral-800 rounded-xl p-6 text-center">
        <h3 className="font-bold text-neutral-100 mb-2">Get new analysis in your inbox</h3>
        <p className="text-sm text-neutral-400 mb-4">
          Rule changes, firm status updates, macro calendar + firm fit. Weekly. Free.
        </p>
        <Link
          href="/newsletter"
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-neutral-800 hover:bg-neutral-700 text-neutral-200 text-sm font-medium rounded-lg transition-colors"
        >
          Subscribe to the newsletter
        </Link>
      </div>
    </div>
  )
}
