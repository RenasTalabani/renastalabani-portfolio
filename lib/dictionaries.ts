import 'server-only'
import type { Locale } from '@/types'

const dictionaries = {
  en: () => import('@/dictionaries/en.json').then((m) => m.default),
  ar: () => import('@/dictionaries/ar.json').then((m) => m.default),
  ku: () => import('@/dictionaries/ku.json').then((m) => m.default),
}

export const locales: Locale[] = ['en', 'ar', 'ku']
export const defaultLocale: Locale = 'en'

export const hasLocale = (locale: string): locale is Locale =>
  locales.includes(locale as Locale)

export const getDictionary = async (locale: Locale) => dictionaries[locale]()
