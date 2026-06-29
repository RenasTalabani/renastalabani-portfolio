'use client'

import { useState, useRef } from 'react'
import Link from 'next/link'
import { motion, useInView } from 'framer-motion'
import { Clock, Search, ArrowRight, Tag } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'
import { BLOG_POSTS, BLOG_CATEGORIES } from '@/lib/data'
import type { Locale } from '@/types'

interface BlogContentProps {
  lang: Locale
  dict: { blog: Record<string, string>; common: Record<string, string> }
}

export function BlogContent({ lang, dict }: BlogContentProps) {
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState('All')
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true })

  const filtered = BLOG_POSTS.filter((p) => {
    const matchesSearch =
      !search ||
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.excerpt.toLowerCase().includes(search.toLowerCase())
    const matchesCategory = activeCategory === 'All' || p.category === activeCategory
    return matchesSearch && matchesCategory && p.published
  })

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 section-padding">
      {/* Header */}
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        className="text-center mb-12"
      >
        <Badge variant="outline" className="border-amber-400/50 text-amber-400 bg-amber-400/5 mb-4">
          {dict.blog.title}
        </Badge>
        <h1 className="text-4xl md:text-5xl font-bold mb-4">{dict.blog.title}</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">{dict.blog.subtitle}</p>
      </motion.div>

      {/* Search & Filter */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.2 }}
        className="flex flex-col sm:flex-row gap-4 mb-8"
      >
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder={dict.blog.search}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {BLOG_CATEGORIES.map((cat) => (
            <Button
              key={cat}
              variant={activeCategory === cat ? 'default' : 'outline'}
              size="sm"
              onClick={() => setActiveCategory(cat)}
              className={
                activeCategory === cat
                  ? 'bg-amber-400 text-black hover:bg-amber-500'
                  : 'border-border hover:border-amber-400/50'
              }
            >
              {cat === 'All' ? dict.blog.title : cat}
            </Button>
          ))}
        </div>
      </motion.div>

      {/* Posts */}
      {filtered.length === 0 ? (
        <div className="text-center py-20 text-muted-foreground">{dict.blog.no_posts}</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((post, i) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 + i * 0.1 }}
            >
              <Card className="h-full group hover:border-amber-400/30 transition-all hover:-translate-y-1">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <Badge variant="secondary" className="text-xs">{post.category}</Badge>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Clock className="h-3 w-3" />
                      {post.readTime} {dict.blog.read_time}
                    </div>
                  </div>

                  <h2 className="font-bold text-lg leading-snug mb-2 group-hover:text-amber-400 transition-colors">
                    {post.title}
                  </h2>
                  <p className="text-sm text-muted-foreground line-clamp-2 mb-4">{post.excerpt}</p>

                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {post.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center gap-1 text-xs text-muted-foreground"
                      >
                        <Tag className="h-3 w-3" /> {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-border">
                    <span className="text-xs text-muted-foreground">{post.date}</span>
                    <Button render={<Link href={`/${lang}/blog/${post.slug}`} />} variant="ghost" size="sm" className="gap-1">
                      {dict.blog.read_more}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}
