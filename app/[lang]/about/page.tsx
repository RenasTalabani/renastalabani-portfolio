import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { getDictionary, hasLocale } from '@/lib/dictionaries'
import { AboutContent } from '@/components/about/AboutContent'
import type { Locale } from '@/types'

export async function generateMetadata({ params }: PageProps<'/[lang]/about'>): Promise<Metadata> {
  const { lang } = await params
  return { title: 'About Me', description: 'Learn about Renas Talabani – background, journey, and expertise.' }
}

export default async function AboutPage({ params }: PageProps<'/[lang]/about'>) {
  const { lang } = await params
  if (!hasLocale(lang)) notFound()
  const locale = lang as Locale
  const dict = await getDictionary(locale)
  return <AboutContent lang={locale} dict={dict} />
}
