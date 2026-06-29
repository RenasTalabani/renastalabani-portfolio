import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { getDictionary, hasLocale } from '@/lib/dictionaries'
import { AchievementsContent } from '@/components/achievements/AchievementsContent'
import type { Locale } from '@/types'

export async function generateMetadata(): Promise<Metadata> {
  return { title: 'Achievements', description: 'Awards, certifications and milestones of Renas Talabani.' }
}

export default async function AchievementsPage({ params }: PageProps<'/[lang]/achievements'>) {
  const { lang } = await params
  if (!hasLocale(lang)) notFound()
  const locale = lang as Locale
  const dict = await getDictionary(locale)
  return <AchievementsContent lang={locale} dict={dict} />
}
