import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { getDictionary, hasLocale } from '@/lib/dictionaries'
import { ServicesContent } from '@/components/services/ServicesContent'
import type { Locale } from '@/types'

export async function generateMetadata(): Promise<Metadata> {
  return { title: 'Services', description: 'Web development, business systems, and consulting services.' }
}

export default async function ServicesPage({ params }: PageProps<'/[lang]/services'>) {
  const { lang } = await params
  if (!hasLocale(lang)) notFound()
  const locale = lang as Locale
  const dict = await getDictionary(locale)
  return <ServicesContent lang={locale} dict={dict} />
}
