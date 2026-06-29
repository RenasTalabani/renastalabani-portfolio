import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, Clock, Calendar, Tag } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { getDictionary, hasLocale } from '@/lib/dictionaries'
import { BLOG_POSTS } from '@/lib/data'
import type { Locale } from '@/types'

export async function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: PageProps<'/[lang]/blog/[slug]'>): Promise<Metadata> {
  const { slug } = await params
  const post = BLOG_POSTS.find((p) => p.slug === slug)
  if (!post) return { title: 'Post Not Found' }
  return { title: post.title, description: post.excerpt }
}

export default async function BlogPostPage({ params }: PageProps<'/[lang]/blog/[slug]'>) {
  const { lang, slug } = await params
  if (!hasLocale(lang)) notFound()

  const post = BLOG_POSTS.find((p) => p.slug === slug)
  if (!post || !post.published) notFound()

  const locale = lang as Locale
  const dict = await getDictionary(locale)

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 section-padding">
      {/* Back */}
      <Button render={<Link href={`/${lang}/blog`} />} variant="ghost" size="sm" className="mb-8 -ml-2">
        <ArrowLeft className="mr-2 h-4 w-4" />
        {dict.common.back}
      </Button>

      {/* Meta */}
      <div className="mb-6">
        <Badge variant="secondary" className="mb-4">{post.category}</Badge>
        <h1 className="text-3xl md:text-4xl font-bold leading-tight mb-4">{post.title}</h1>
        <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
          <span className="flex items-center gap-1">
            <Calendar className="h-4 w-4" /> {post.date}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="h-4 w-4" /> {post.readTime} {dict.blog.read_time}
          </span>
        </div>
        <div className="flex flex-wrap gap-2 mt-4">
          {post.tags.map((tag) => (
            <span key={tag} className="inline-flex items-center gap-1 text-xs text-muted-foreground border border-border rounded-full px-3 py-1">
              <Tag className="h-3 w-3" /> {tag}
            </span>
          ))}
        </div>
      </div>

      <Separator className="mb-8" />

      {/* Content */}
      <div className="prose prose-invert max-w-none">
        <p className="text-lg text-muted-foreground leading-relaxed">{post.excerpt}</p>
        {post.content && (
          <div className="mt-6 text-muted-foreground leading-relaxed whitespace-pre-line">
            {post.content}
          </div>
        )}
        {!post.content && (
          <div className="mt-10 text-center text-muted-foreground bg-card border border-border rounded-2xl p-10">
            <p>Full article content coming soon.</p>
          </div>
        )}
      </div>
    </div>
  )
}
