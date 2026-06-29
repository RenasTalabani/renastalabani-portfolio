import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { getDictionary, hasLocale } from '@/lib/dictionaries'
import { ProjectsContent } from '@/components/projects/ProjectsContent'
import type { Locale } from '@/types'

export async function generateMetadata(): Promise<Metadata> {
  return { title: 'Projects', description: 'Portfolio of web projects by Renas Talabani.' }
}

export default async function ProjectsPage({ params }: PageProps<'/[lang]/projects'>) {
  const { lang } = await params
  if (!hasLocale(lang)) notFound()
  const locale = lang as Locale
  const dict = await getDictionary(locale)
  return <ProjectsContent lang={locale} dict={dict} />
}
