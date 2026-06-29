'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Trophy, Award, Target, BookOpen } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { ACHIEVEMENTS, STATS } from '@/lib/data'
import type { Locale } from '@/types'

interface AchievementsContentProps {
  lang: Locale
  dict: { achievements: Record<string, string>; common: Record<string, string> }
}

const CATEGORY_ICONS = {
  award: Trophy,
  certification: Award,
  milestone: Target,
  publication: BookOpen,
}

const CATEGORY_COLORS = {
  award: 'text-yellow-400',
  certification: 'text-blue-400',
  milestone: 'text-green-400',
  publication: 'text-purple-400',
}

export function AchievementsContent({ lang, dict }: AchievementsContentProps) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true })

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
          {dict.achievements.title}
        </Badge>
        <h1 className="text-4xl md:text-5xl font-bold mb-4">{dict.achievements.title}</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">{dict.achievements.subtitle}</p>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
        {STATS.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: i * 0.1 }}
            className="text-center bg-card border border-border rounded-2xl p-6 hover:border-amber-400/30 transition-colors"
          >
            <div className="text-4xl font-bold text-amber-400 mb-2">
              {stat.value}{stat.suffix}
            </div>
            <div className="text-sm text-muted-foreground">{stat.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Achievements grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {ACHIEVEMENTS.map((achievement, i) => {
          const Icon = CATEGORY_ICONS[achievement.category] ?? Trophy
          const colorClass = CATEGORY_COLORS[achievement.category] ?? 'text-amber-400'

          return (
            <motion.div
              key={achievement.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 + i * 0.1 }}
            >
              <Card className="h-full group hover:border-amber-400/30 transition-colors">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className={`p-3 rounded-xl bg-card border border-border ${colorClass}`}>
                      <Icon className="h-6 w-6" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <h3 className="font-semibold leading-snug group-hover:text-amber-400 transition-colors">
                          {achievement.title}
                        </h3>
                        <Badge variant="outline" className="text-xs shrink-0">{achievement.date}</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{achievement.description}</p>
                      <Badge
                        variant="secondary"
                        className="mt-3 text-xs capitalize"
                      >
                        {achievement.category}
                      </Badge>
                    </div>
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
