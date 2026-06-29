'use client'

import { useRef } from 'react'
import Link from 'next/link'
import { motion, useInView } from 'framer-motion'
import { ExternalLink, ArrowRight } from 'lucide-react'
import { GithubIcon } from '@/components/ui/brand-icons'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { PROJECTS } from '@/lib/data'
import type { Locale } from '@/types'

interface FeaturedProjectsProps {
  lang: Locale
  dict: {
    projects: Record<string, string>
    common: Record<string, string>
  }
}

export function FeaturedProjects({ lang, dict }: FeaturedProjectsProps) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })
  const featured = PROJECTS.filter((p) => p.featured).slice(0, 3)

  return (
    <section className="section-padding">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            <Badge
              variant="outline"
              className="border-amber-400/50 text-amber-400 bg-amber-400/5 mb-4"
            >
              {dict.common.featured}
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">{dict.projects.title}</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">{dict.projects.subtitle}</p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {featured.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.15 }}
            >
              <Card className="h-full group hover:border-amber-400/50 transition-colors bg-card">
                <CardHeader>
                  <div className="flex items-start justify-between mb-2">
                    <Badge variant="secondary" className="text-xs">
                      {project.category}
                    </Badge>
                    <span className="text-xs text-muted-foreground">{project.year}</span>
                  </div>
                  <h3 className="font-semibold text-lg group-hover:text-amber-400 transition-colors">
                    {project.title}
                  </h3>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.tech.slice(0, 4).map((tech) => (
                      <Badge key={tech} variant="outline" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                  <div className="flex items-center gap-2 mt-auto">
                    {project.live && (
                      <Button render={<a href={project.live} target="_blank" rel="noopener noreferrer" title={`View live demo of ${project.title}`} />} size="sm" variant="ghost" className="gap-1 px-2">
                        <ExternalLink className="h-3.5 w-3.5" />
                        {dict.projects.live_demo}
                      </Button>
                    )}
                    {project.github && (
                      <Button render={<a href={project.github} target="_blank" rel="noopener noreferrer" title={`View source code of ${project.title}`} />} size="sm" variant="ghost" className="gap-1 px-2">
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

        <div className="text-center">
          <Button render={<Link href={`/${lang}/projects`} />} variant="outline" size="lg">
            {dict.projects.view_all}
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  )
}
