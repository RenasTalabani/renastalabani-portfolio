'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Download, Printer, MapPin, ExternalLink } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Card, CardContent } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { PERSONAL_INFO, EXPERIENCES, EDUCATION, CERTIFICATES } from '@/lib/data'
import type { Locale } from '@/types'

interface ResumeContentProps {
  lang: Locale
  dict: { resume: Record<string, string> }
}

export function ResumeContent({ lang, dict }: ResumeContentProps) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true })

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 section-padding">
      {/* Header */}
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-12"
      >
        <div>
          <Badge variant="outline" className="border-amber-400/50 text-amber-400 bg-amber-400/5 mb-3">
            {dict.resume.title}
          </Badge>
          <h1 className="text-4xl font-bold">{dict.resume.title}</h1>
          <p className="text-muted-foreground mt-2">{dict.resume.subtitle}</p>
        </div>
        <div className="flex gap-2 print:hidden">
          <Button render={<a href={PERSONAL_INFO.cvUrl} download title="Download CV" />} variant="outline" size="sm">
            <Download className="mr-2 h-4 w-4" />
            {dict.resume.download}
          </Button>
          <Button variant="ghost" size="sm" onClick={() => window.print()}>
            <Printer className="mr-2 h-4 w-4" />
            {dict.resume.print}
          </Button>
        </div>
      </motion.div>

      <Tabs defaultValue="experience">
        <TabsList className="mb-8 print:hidden">
          <TabsTrigger value="experience">{dict.resume.experience}</TabsTrigger>
          <TabsTrigger value="education">{dict.resume.education}</TabsTrigger>
          <TabsTrigger value="certificates">{dict.resume.certificates}</TabsTrigger>
        </TabsList>

        {/* Experience */}
        <TabsContent value="experience">
          <div className="space-y-6">
            {EXPERIENCES.map((exp, i) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="border-border hover:border-amber-400/30 transition-colors">
                  <CardContent className="p-6">
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                      <div>
                        <h3 className="text-lg font-semibold">{exp.role}</h3>
                        <p className="text-amber-400 font-medium">{exp.company}</p>
                        <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
                          <MapPin className="h-3.5 w-3.5" /> {exp.location}
                        </p>
                      </div>
                      <div className="text-right">
                        <Badge variant={exp.current ? 'default' : 'secondary'}>
                          {exp.current ? 'Current' : exp.endDate?.split('-')[0]}
                        </Badge>
                        <p className="text-xs text-muted-foreground mt-1">
                          {exp.startDate.split('-')[0]} — {exp.current ? dict.resume.present : exp.endDate?.split('-')[0]}
                        </p>
                      </div>
                    </div>
                    <Separator className="mb-4" />
                    <ul className="space-y-2">
                      {exp.description.map((d, j) => (
                        <li key={j} className="text-sm text-muted-foreground flex gap-2">
                          <span className="text-amber-400 shrink-0 mt-0.5">▸</span>
                          {d}
                        </li>
                      ))}
                    </ul>
                    {exp.tech && (
                      <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-border">
                        {exp.tech.map((t) => (
                          <Badge key={t} variant="outline" className="text-xs">{t}</Badge>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </TabsContent>

        {/* Education */}
        <TabsContent value="education">
          <div className="space-y-6">
            {EDUCATION.map((edu, i) => (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="border-border hover:border-amber-400/30 transition-colors">
                  <CardContent className="p-6">
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-2">
                      <div>
                        <h3 className="text-lg font-semibold">{edu.degree}</h3>
                        <p className="text-amber-400 font-medium">{edu.institution}</p>
                        <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
                          <MapPin className="h-3.5 w-3.5" /> {edu.location}
                        </p>
                      </div>
                      <Badge variant="secondary">
                        {edu.startDate} — {edu.endDate}
                      </Badge>
                    </div>
                    {edu.description && (
                      <p className="text-sm text-muted-foreground mt-4">{edu.description}</p>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </TabsContent>

        {/* Certificates */}
        <TabsContent value="certificates">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {CERTIFICATES.map((cert, i) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="border-border hover:border-amber-400/30 transition-colors h-full">
                  <CardContent className="p-5">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h3 className="font-semibold text-sm leading-snug">{cert.name}</h3>
                      {cert.url && (
                        <a
                          href={cert.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-amber-400 hover:text-amber-300 shrink-0"
                        >
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      )}
                    </div>
                    <p className="text-amber-400 text-xs font-medium">{cert.issuer}</p>
                    <div className="flex items-center justify-between mt-3">
                      <Badge variant="outline" className="text-xs">{cert.date}</Badge>
                      {cert.credentialId && (
                        <span className="text-xs text-muted-foreground">ID: {cert.credentialId}</span>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
