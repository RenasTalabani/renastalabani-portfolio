import { notFound } from 'next/navigation'
import { ThemeProvider } from '@/components/providers/ThemeProvider'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { Toaster } from '@/components/ui/sonner'
import { getDictionary, hasLocale } from '@/lib/dictionaries'
import type { Locale } from '@/types'

export async function generateStaticParams() {
  return [{ lang: 'en' }, { lang: 'ar' }, { lang: 'ku' }]
}

export default async function LocaleLayout({
  children,
  params,
}: LayoutProps<'/[lang]'>) {
  const { lang } = await params

  if (!hasLocale(lang)) notFound()

  const locale = lang as Locale
  const dict = await getDictionary(locale)
  const isRtl = locale === 'ar' || locale === 'ku'

  return (
    <ThemeProvider>
      <div dir={isRtl ? 'rtl' : 'ltr'} lang={locale} className="flex flex-col min-h-screen">
        <Header lang={locale} dict={dict} />
        <main className="flex-1 pt-16 md:pt-20">{children}</main>
        <Footer lang={locale} dict={dict} />
        <Toaster />
      </div>
    </ThemeProvider>
  )
}
