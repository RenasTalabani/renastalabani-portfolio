'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { SKILLS } from '@/lib/data'
import type { Locale, Skill } from '@/types'

interface SkillsContentProps {
  lang: Locale
  dict: { skills: Record<string, string> }
}

type CategoryKey = Skill['category']

const CATEGORY_MAP: Record<CategoryKey, string> = {
  frontend: 'frontend',
  backend: 'backend',
  database: 'database',
  tools: 'tools',
  business: 'business',
  sports: 'sports',
  languages: 'languages',
  other: 'tools',
}

const CATEGORY_ICONS: Record<string, string> = {
  frontend: '💻',
  backend: '⚙️',
  database: '🗄️',
  tools: '🛠️',
  business: '💼',
  sports: '🏋️',
  languages: '🌐',
}

export function SkillsContent({ lang, dict }: SkillsContentProps) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true })

  const categories: CategoryKey[] = ['frontend', 'database', 'tools', 'business', 'sports', 'languages']

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 section-padding">
      {/* Header */}
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        className="text-center mb-16"
      >
        <Badge variant="outline" className="border-amber-400/50 text-amber-400 bg-amber-400/5 mb-4">
          {dict.skills.title}
        </Badge>
        <h1 className="text-4xl md:text-5xl font-bold mb-4">{dict.skills.title}</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">{dict.skills.subtitle}</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {categories.map((category, catIdx) => {
          const categorySkills = SKILLS.filter((s) => s.category === category)
          if (!categorySkills.length) return null
          const label =
            category === 'tools'
              ? dict.skills.tools
              : (dict.skills as Record<string, string>)[category] ?? category

          return (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: catIdx * 0.1 }}
            >
              <Card className="h-full border-border hover:border-amber-400/30 transition-colors">
                <CardHeader className="pb-4">
                  <h2 className="text-lg font-semibold flex items-center gap-2">
                    <span>{CATEGORY_ICONS[category]}</span>
                    {label}
                  </h2>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {categorySkills.map((skill, i) => (
                      <motion.div
                        key={skill.name}
                        initial={{ opacity: 0, x: -10 }}
                        animate={inView ? { opacity: 1, x: 0 } : {}}
                        transition={{ delay: catIdx * 0.1 + i * 0.05 }}
                      >
                        <div className="flex justify-between items-center mb-1.5">
                          <span className="text-sm font-medium">{skill.name}</span>
                          <span className="text-xs text-amber-400 font-semibold">{skill.level}%</span>
                        </div>
                        <div className="relative">
                          <Progress value={0} className="h-2 bg-secondary" />
                          <motion.div
                            initial={{ width: 0 }}
                            animate={inView ? { width: `${skill.level}%` } : {}}
                            transition={{ duration: 0.8, delay: catIdx * 0.1 + i * 0.05 + 0.3, ease: 'easeOut' }}
                            className="absolute inset-y-0 left-0 bg-gradient-to-r from-amber-400 to-orange-400 rounded-full"
                          />
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
