'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { MapPin, Calendar, Briefcase, GraduationCap } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { PERSONAL_INFO, EXPERIENCES, EDUCATION, SKILLS } from '@/lib/data'
import { Progress } from '@/components/ui/progress'
import type { Locale } from '@/types'

interface AboutContentProps {
  lang: Locale
  dict: { about: Record<string, string>; skills: Record<string, string>; resume: Record<string, string> }
}

export function AboutContent({ lang, dict }: AboutContentProps) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true })

  const topSkills = SKILLS.filter((s) => s.level >= 85).slice(0, 8)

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
          {dict.about.title}
        </Badge>
        <h1 className="text-4xl md:text-5xl font-bold mb-4">{dict.about.title}</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">{dict.about.subtitle}</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Left column — bio + meta */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="lg:col-span-1"
        >
          <div className="sticky top-24 space-y-6">
            {/* Avatar placeholder */}
            <div className="w-40 h-40 mx-auto lg:mx-0 rounded-2xl bg-gradient-to-br from-amber-400/20 to-orange-500/20 border border-amber-400/30 flex items-center justify-center text-5xl font-bold text-amber-400">
              RT
            </div>

            <div>
              <h2 className="text-2xl font-bold">{PERSONAL_INFO.name}</h2>
              <p className="text-amber-400 font-medium mt-1">{PERSONAL_INFO.title}</p>
            </div>

            <div className="space-y-2 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-amber-400" />
                <span>{PERSONAL_INFO.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <Briefcase className="h-4 w-4 text-amber-400" />
                <span>{PERSONAL_INFO.yearsOfExperience}+ years of experience</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-amber-400" />
                <Badge variant="outline" className="text-green-400 border-green-400/50 bg-green-400/5 text-xs">
                  Available for work
                </Badge>
              </div>
            </div>

            <Separator />

            {/* Top skills */}
            <div>
              <h3 className="font-semibold mb-4">{dict.about.skills_title}</h3>
              <div className="space-y-3">
                {topSkills.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-foreground">{skill.name}</span>
                      <span className="text-muted-foreground">{skill.level}%</span>
                    </div>
                    <Progress value={skill.level} className="h-1.5" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right column — bio + timeline */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ delay: 0.3 }}
          className="lg:col-span-2 space-y-12"
        >
          {/* Bio */}
          <div>
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <span className="w-8 h-[2px] bg-amber-400 inline-block" />
              {dict.about.bio_title}
            </h2>
            <p className="text-muted-foreground leading-relaxed text-base">
              {PERSONAL_INFO.bio}
            </p>
          </div>

          <Separator />

          {/* Experience Timeline */}
          <div>
            <h2 className="text-2xl font-bold mb-8 flex items-center gap-2">
              <Briefcase className="h-5 w-5 text-amber-400" />
              {dict.resume.experience}
            </h2>
            <div className="relative space-y-8 before:absolute before:left-4 before:top-2 before:bottom-2 before:w-[1px] before:bg-border">
              {EXPERIENCES.map((exp, i) => (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.4 + i * 0.1 }}
                  className="relative pl-12"
                >
                  <div className="absolute left-0 top-2 w-8 h-8 rounded-full bg-amber-400/10 border-2 border-amber-400 flex items-center justify-center">
                    <Briefcase className="h-3.5 w-3.5 text-amber-400" />
                  </div>
                  <div className="bg-card border border-border rounded-xl p-5 hover:border-amber-400/30 transition-colors">
                    <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                      <div>
                        <h3 className="font-semibold text-foreground">{exp.role}</h3>
                        <p className="text-amber-400 text-sm">{exp.company}</p>
                      </div>
                      <div className="text-right">
                        <Badge variant={exp.current ? 'default' : 'secondary'} className="text-xs">
                          {exp.current ? 'Current' : exp.endDate?.split('-')[0]}
                        </Badge>
                        <p className="text-xs text-muted-foreground mt-1">{exp.startDate.split('-')[0]} — {exp.current ? dict.resume.present : exp.endDate?.split('-')[0]}</p>
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground mb-3 flex items-center gap-1">
                      <MapPin className="h-3 w-3" /> {exp.location}
                    </p>
                    <ul className="space-y-1">
                      {exp.description.map((d, j) => (
                        <li key={j} className="text-sm text-muted-foreground flex gap-2">
                          <span className="text-amber-400 mt-1 shrink-0">▸</span>
                          {d}
                        </li>
                      ))}
                    </ul>
                    {exp.tech && (
                      <div className="flex flex-wrap gap-1.5 mt-4">
                        {exp.tech.map((t) => (
                          <Badge key={t} variant="outline" className="text-xs">{t}</Badge>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <Separator />

          {/* Education */}
          <div>
            <h2 className="text-2xl font-bold mb-8 flex items-center gap-2">
              <GraduationCap className="h-5 w-5 text-amber-400" />
              {dict.resume.education}
            </h2>
            {EDUCATION.map((edu) => (
              <div
                key={edu.id}
                className="bg-card border border-border rounded-xl p-5 hover:border-amber-400/30 transition-colors"
              >
                <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                  <div>
                    <h3 className="font-semibold">{edu.degree}</h3>
                    <p className="text-amber-400 text-sm">{edu.institution}</p>
                  </div>
                  <Badge variant="secondary" className="text-xs">
                    {edu.startDate} — {edu.endDate}
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground flex items-center gap-1 mb-2">
                  <MapPin className="h-3 w-3" /> {edu.location}
                </p>
                {edu.description && (
                  <p className="text-sm text-muted-foreground">{edu.description}</p>
                )}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
