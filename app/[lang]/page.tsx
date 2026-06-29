import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { HeroSection } from '@/components/home/HeroSection'
import { StatsSection } from '@/components/home/StatsSection'
import { FeaturedProjects } from '@/components/home/FeaturedProjects'
import { TestimonialsSection } from '@/components/home/TestimonialsSection'
import { getDictionary, hasLocale } from '@/lib/dictionaries'
import type { Locale } from '@/types'

export async function generateMetadata({ params }: PageProps<'/[lang]'>): Promise<Metadata> {
  const { lang } = await params
  return {
    title: 'Home',
    alternates: {
      canonical: `/${lang}`,
      languages: { en: '/en', ar: '/ar', ku: '/ku' },
    },
  }
}

export default async function HomePage({ params }: PageProps<'/[lang]'>) {
  const { lang } = await params
  if (!hasLocale(lang)) notFound()

  const locale = lang as Locale
  const dict = await getDictionary(locale)

  return (
    <>
      <HeroSection lang={locale} dict={dict} />
      <StatsSection />
      <FeaturedProjects lang={locale} dict={dict} />
      <TestimonialsSection />
    </>
  )
}
