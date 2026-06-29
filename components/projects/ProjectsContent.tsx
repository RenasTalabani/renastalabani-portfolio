'use client'

import { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ExternalLink } from 'lucide-react'
import { GithubIcon } from '@/components/ui/brand-icons'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { PROJECTS, PROJECT_CATEGORIES } from '@/lib/data'
import type { Locale } from '@/types'

interface ProjectsContentProps {
  lang: Locale
  dict: { projects: Record<string, string>; common: Record<string, string> }
}

export function ProjectsContent({ lang, dict }: ProjectsContentProps) {
  const [activeCategory, setActiveCategory] = useState('All')
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true })

  const filtered =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory)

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
          {dict.projects.title}
        </Badge>
        <h1 className="text-4xl md:text-5xl font-bold mb-4">{dict.projects.title}</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">{dict.projects.subtitle}</p>
      </motion.div>

      {/* Filter */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.2 }}
        className="flex flex-wrap justify-center gap-2 mb-10"
      >
        {PROJECT_CATEGORIES.map((cat) => (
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
            {cat === 'All' ? dict.projects.filter_all : cat}
          </Button>
        ))}
      </motion.div>

      {/* Projects grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((project, i) => (
          <motion.div
            key={project.id}
            layout
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.4, delay: i * 0.08 }}
          >
            <Card className="h-full group hover:border-amber-400/50 transition-all duration-300 bg-card hover:-translate-y-1">
              <CardHeader>
                <div className="flex items-start justify-between mb-2">
                  <Badge variant="secondary" className="text-xs">{project.category}</Badge>
                  <div className="flex items-center gap-1">
                    {project.featured && (
                      <Badge className="text-xs bg-amber-400/10 text-amber-400 border-amber-400/30">
                        {dict.common.featured}
                      </Badge>
                    )}
                    <span className="text-xs text-muted-foreground">{project.year}</span>
                  </div>
                </div>
                <h3 className="font-semibold text-lg leading-tight group-hover:text-amber-400 transition-colors">
                  {project.title}
                </h3>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.tech.map((tech) => (
                    <Badge key={tech} variant="outline" className="text-xs">{tech}</Badge>
                  ))}
                </div>
                <div className="flex items-center gap-2 pt-4 border-t border-border">
                  {project.live && (
                    <Button render={<a href={project.live} target="_blank" rel="noopener noreferrer" title={`Live demo: ${project.title}`} />} size="sm" variant="ghost" className="gap-1.5 px-2 text-xs">
                      <ExternalLink className="h-3.5 w-3.5" />
                      {dict.projects.live_demo}
                    </Button>
                  )}
                  {project.github && (
                    <Button render={<a href={project.github} target="_blank" rel="noopener noreferrer" title={`Source code: ${project.title}`} />} size="sm" variant="ghost" className="gap-1.5 px-2 text-xs">
                      <GithubIcon className="h-3.5 w-3.5" />
                      {dict.projects.source_code}
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
