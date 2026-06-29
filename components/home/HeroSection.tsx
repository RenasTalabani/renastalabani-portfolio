'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import { TypeAnimation } from 'react-type-animation'
import { Download, ArrowRight, MessageCircle } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from '@/components/ui/brand-icons'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { PERSONAL_INFO, SOCIAL_LINKS } from '@/lib/data'
import type { Locale } from '@/types'

interface HeroSectionProps {
  lang: Locale
  dict: { hero: Record<string, string>; nav: Record<string, string> }
}

export function HeroSection({ lang, dict }: HeroSectionProps) {
  const localizeHref = (href: string) => `/${lang}${href}`

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-amber-950/10 dark:to-amber-950/20" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,oklch(0.78_0.15_85/0.07),transparent_60%)]" />

      {/* Grid pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,oklch(1_0_0/0.03)_1px,transparent_1px),linear-gradient(to_bottom,oklch(1_0_0/0.03)_1px,transparent_1px)] bg-[size:4rem_4rem]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="order-2 lg:order-1"
          >
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <Badge
                variant="outline"
                className="mb-6 border-amber-400/50 text-amber-400 bg-amber-400/5 text-xs px-3 py-1"
              >
                <span className="w-2 h-2 rounded-full bg-green-400 mr-2 animate-pulse inline-block" />
                {dict.hero.available}
              </Badge>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-muted-foreground text-lg mb-2"
            >
              {dict.hero.greeting}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-4"
            >
              <span className="gradient-text">{PERSONAL_INFO.name}</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="text-xl sm:text-2xl font-medium text-muted-foreground mb-6 h-8"
            >
              <TypeAnimation
                sequence={PERSONAL_INFO.taglines.flatMap((t) => [t, 2000])}
                wrapper="span"
                speed={50}
                repeat={Infinity}
                className="text-amber-400"
              />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="text-muted-foreground leading-relaxed max-w-lg mb-8"
            >
              {PERSONAL_INFO.bio}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="flex flex-wrap gap-3"
            >
              <Button
                render={<Link href={localizeHref('/contact')} />}
                size="lg"
                className="bg-amber-400 hover:bg-amber-500 text-black font-semibold"
              >
                {dict.hero.cta_hire}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>

              <Button render={<Link href={localizeHref('/projects')} />} size="lg" variant="outline" className="border-border">
                {dict.hero.cta_projects}
              </Button>

              <Button render={<a href={PERSONAL_INFO.cvUrl} download title="Download CV" />} size="lg" variant="ghost">
                <Download className="mr-2 h-4 w-4" />
                {dict.hero.cta_cv}
              </Button>
            </motion.div>

            {/* Social links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.8 }}
              className="flex items-center gap-4 mt-8 pt-8 border-t border-border"
            >
              <a
                href={SOCIAL_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <GithubIcon className="h-5 w-5" />
              </a>
              <a
                href={SOCIAL_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <LinkedinIcon className="h-5 w-5" />
              </a>
              <a
                href={SOCIAL_LINKS.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="text-muted-foreground hover:text-green-400 transition-colors"
              >
                <MessageCircle className="h-5 w-5" />
              </a>
              <span className="text-muted-foreground text-sm">{PERSONAL_INFO.email}</span>
            </motion.div>
          </motion.div>

          {/* Avatar / Photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="order-1 lg:order-2 flex justify-center"
          >
            <div className="relative">
              {/* Decorative rings */}
              <div className="absolute inset-0 rounded-full border-2 border-amber-400/20 scale-110 animate-[spin_20s_linear_infinite]" />
              <div className="absolute inset-0 rounded-full border border-amber-400/10 scale-125" />

              {/* Avatar */}
              <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-full overflow-hidden border-4 border-amber-400/30 glow">
                <Image
                  src={PERSONAL_INFO.avatar}
                  alt={PERSONAL_INFO.name}
                  fill
                  className="object-cover"
                  priority
                  onError={(e) => {
                    const target = e.target as HTMLImageElement
                    target.style.display = 'none'
                  }}
                />
                {/* Fallback initials */}
                <div className="absolute inset-0 bg-gradient-to-br from-amber-400/20 to-orange-500/20 flex items-center justify-center text-6xl font-bold text-amber-400">
                  RT
                </div>
              </div>

              {/* Experience badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.8 }}
                className="absolute -bottom-4 -right-4 bg-card border border-border rounded-2xl p-3 shadow-lg"
              >
                <div className="text-center">
                  <div className="text-2xl font-bold text-amber-400">{PERSONAL_INFO.yearsOfExperience}+</div>
                  <div className="text-xs text-muted-foreground">Years Exp.</div>
                </div>
              </motion.div>

              {/* Projects badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 1 }}
                className="absolute -top-4 -left-4 bg-card border border-border rounded-2xl p-3 shadow-lg"
              >
                <div className="text-center">
                  <div className="text-2xl font-bold text-amber-400">30+</div>
                  <div className="text-xs text-muted-foreground">Projects</div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <div className="w-[1px] h-12 bg-gradient-to-b from-amber-400/50 to-transparent animate-pulse" />
      </motion.div>
    </section>
  )
}
