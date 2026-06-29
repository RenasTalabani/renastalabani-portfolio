import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { getDictionary, hasLocale } from '@/lib/dictionaries'
import { SkillsContent } from '@/components/skills/SkillsContent'
import type { Locale } from '@/types'

export async function generateMetadata(): Promise<Metadata> {
  return { title: 'Skills', description: 'Technical skills and expertise of Renas Talabani.' }
}

export default async function SkillsPage({ params }: PageProps<'/[lang]/skills'>) {
  const { lang } = await params
  if (!hasLocale(lang)) notFound()
  const locale = lang as Locale
  const dict = await getDictionary(locale)
  return <SkillsContent lang={locale} dict={dict} />
}
