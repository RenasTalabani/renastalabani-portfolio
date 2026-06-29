import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { getDictionary, hasLocale } from '@/lib/dictionaries'
import { ContactContent } from '@/components/contact/ContactContent'
import type { Locale } from '@/types'

export async function generateMetadata(): Promise<Metadata> {
  return { title: 'Contact', description: 'Get in touch with Renas Talabani.' }
}

export default async function ContactPage({ params }: PageProps<'/[lang]/contact'>) {
  const { lang } = await params
  if (!hasLocale(lang)) notFound()
  const locale = lang as Locale
  const dict = await getDictionary(locale)
  return <ContactContent lang={locale} dict={dict} />
}
