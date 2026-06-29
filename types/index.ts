export type Locale = 'en' | 'ar' | 'ku'

export interface Project {
  id: string
  title: string
  description: string
  longDescription?: string
  tech: string[]
  image?: string
  screenshots?: string[]
  github?: string
  live?: string
  featured: boolean
  category: string
  year: number
}

export interface Experience {
  id: string
  role: string
  company: string
  location: string
  startDate: string
  endDate: string | null
  current: boolean
  description: string[]
  tech?: string[]
}

export interface Education {
  id: string
  degree: string
  institution: string
  location: string
  startDate: string
  endDate: string
  description?: string
}

export interface Certificate {
  id: string
  name: string
  issuer: string
  date: string
  url?: string
  credentialId?: string
}

export interface Skill {
  name: string
  level: number
  category: 'frontend' | 'backend' | 'database' | 'tools' | 'business' | 'sports' | 'languages' | 'other'
}

export interface Achievement {
  id: string
  title: string
  description: string
  date: string
  icon?: string
  category: 'award' | 'certification' | 'milestone' | 'publication'
}

export interface Service {
  id: string
  title: string
  description: string
  features: string[]
  icon: string
}

export interface BlogPost {
  id: string
  slug: string
  title: string
  excerpt: string
  content?: string
  category: string
  tags: string[]
  date: string
  readTime: number
  image?: string
  published: boolean
}

export interface Testimonial {
  id: string
  name: string
  role: string
  company: string
  content: string
  avatar?: string
  rating: number
}

export interface ContactFormData {
  name: string
  email: string
  subject: string
  message: string
}

export interface Stat {
  label: string
  value: string | number
  suffix?: string
}
