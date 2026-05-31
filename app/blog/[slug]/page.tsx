import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { posts, getPostBySlug, getAllPostSlugs, getCategoryLabel } from '@/lib/posts'
import { Clock, ChevronRight, ArrowLeft } from 'lucide-react'

export async function generateStaticParams() {
  return getAllPostSlugs().map((slug) => ({ slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) return {}
  return {
    title: post.title,
    description: post.excerpt,
  }
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) notFound()

  const relatedPosts = posts.filter((p) => p.slug !== post.slug).slice(0, 2)

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-xs text-neutral-600 mb-8">
        <Link href="/blog" className="hover:text-neutral-400 flex items-center gap-1 transition-colors">
          <ArrowLeft size={12} />
          Analysis
        </Link>
        <ChevronRight size={12} />
        <span className="text-neutral-400">{post.title}</span>
      </nav>

      {/* Post header */}
      <header className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <span className="text-xs font-medium text-red-500 bg-red-500/10 rounded px-2 py-0.5">
            {getCategoryLabel(post.category)}
          </span>
          <span className="flex items-center gap-1 text-xs text-neutral-600">
            <Clock size={11} />
            {post.readTime} min read
          </span>
          <span className="text-xs text-neutral-600">
            {new Date(post.publishedAt).toLocaleDateString('en-US', {
              month: 'long',
              day: 'numeric',
              year: 'numeric',
            })}
          </span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-neutral-100 leading-tight mb-4">
          {post.title}
        </h1>
        <p className="text-lg text-neutral-400 leading-relaxed border-l-2 border-red-500 pl-4">
          {post.excerpt}
        </p>
      </header>

      {/* Content */}
      <article className="prose-custom">
        {post.content.map((section, i) => (
          <div key={i} className="mb-6">
            {section.heading && (
              <h2 className="text-xl font-bold text-neutral-100 mb-3">{section.heading}</h2>
            )}
            <p className="text-neutral-300 leading-relaxed">{section.body}</p>
          </div>
        ))}
      </article>

      {/* Footer */}
      <div className="mt-10 pt-8 border-t border-neutral-800">
        <p className="text-xs text-neutral-600 leading-relaxed mb-6">
          Written by an active NQ/MNQ futures trader. Not financial advice. Futures trading involves
          substantial risk of loss.
        </p>

        {/* Related */}
        {relatedPosts.length > 0 && (
          <div>
            <h3 className="text-sm font-semibold text-neutral-400 mb-3">More analysis</h3>
            <div className="grid sm:grid-cols-2 gap-3">
              {relatedPosts.map((p) => (
                <Link
                  key={p.slug}
                  href={`/blog/${p.slug}`}
                  className="group bg-neutral-900 border border-neutral-800 rounded-lg p-4 hover:border-neutral-700 transition-colors"
                >
                  <div className="text-xs text-red-500 mb-1">{getCategoryLabel(p.category)}</div>
                  <div className="text-sm font-medium text-neutral-200 group-hover:text-white transition-colors leading-snug">
                    {p.title}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
