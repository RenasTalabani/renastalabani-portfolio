import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { getDictionary, hasLocale } from '@/lib/dictionaries'
import { ResumeContent } from '@/components/resume/ResumeContent'
import type { Locale } from '@/types'

export async function generateMetadata(): Promise<Metadata> {
  return { title: 'Resume', description: 'Professional resume of Renas Talabani.' }
}

export default async function ResumePage({ params }: PageProps<'/[lang]/resume'>) {
  const { lang } = await params
  if (!hasLocale(lang)) notFound()
  const locale = lang as Locale
  const dict = await getDictionary(locale)
  return <ResumeContent lang={locale} dict={dict} />
}
