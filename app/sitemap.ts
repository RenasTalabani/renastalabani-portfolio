import type { MetadataRoute } from 'next'
import { BLOG_POSTS, PROJECTS } from '@/lib/data'

const BASE_URL = 'https://www.renastalabani.com'
const LOCALES = ['en', 'ar', 'ku']

const STATIC_ROUTES = ['', '/about', '/resume', '/projects', '/skills', '/achievements', '/services', '/blog', '/contact']

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = LOCALES.flatMap((lang) =>
    STATIC_ROUTES.map((route) => ({
      url: `${BASE_URL}/${lang}${route}`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: route === '' ? 1 : 0.8,
    }))
  )

  const blogPages = LOCALES.flatMap((lang) =>
    BLOG_POSTS.filter((p) => p.published).map((post) => ({
      url: `${BASE_URL}/${lang}/blog/${post.slug}`,
      lastModified: new Date(post.date),
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    }))
  )

  return [...staticPages, ...blogPages]
}
