import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: {
    default: 'Renas D. Talabani — Business Development Supervisor | GYM Trainer | App Developer | Kurdistan',
    template: '%s | Renas D. Talabani',
  },
  description:
    'Renas D. Talabani — Founder of K&I Innovation, Communication & Business Development Supervisor, Certified GYM Trainer, Physical Education Specialist, and App Developer based in Kurdistan Region, Iraq. Fluent in Kurdish, English (C2), and Arabic (C2).',
  keywords: [
    'Renas Talabani',
    'Renas D. Talabani',
    'K&I Innovation',
    'Kurdistan developer',
    'Flutter developer Kurdistan',
    'GYM trainer Kurdistan',
    'GYM trainer Sulaymaniyah',
    'Physical Education specialist Iraq',
    'Business development Kurdistan',
    'app developer Iraq',
    'Dania Sport Zone supervisor',
    'SMT Shipment',
    'Dar al Iraq',
    'Certified GYM trainer Iraq',
    'Flutter Dart developer',
    'business systems Kurdistan',
    'Renas Talabani developer',
    'Renas Talabani coach',
    'KRI developer',
  ],
  authors: [{ name: 'Renas D. Talabani', url: 'https://renastalabani-portfolio-l2vd-1ov79leyh-renastalabanis-projects.vercel.app' }],
  creator: 'Renas D. Talabani',
  metadataBase: new URL('https://renastalabani-portfolio-l2vd-1ov79leyh-renastalabanis-projects.vercel.app'),
  alternates: {
    canonical: 'https://renastalabani-portfolio-l2vd-1ov79leyh-renastalabanis-projects.vercel.app',
    languages: {
      'en': 'https://renastalabani-portfolio-l2vd-1ov79leyh-renastalabanis-projects.vercel.app/en',
      'ar': 'https://renastalabani-portfolio-l2vd-1ov79leyh-renastalabanis-projects.vercel.app/ar',
      'ku': 'https://renastalabani-portfolio-l2vd-1ov79leyh-renastalabanis-projects.vercel.app/ku',
    },
  },
  openGraph: {
    type: 'website',
    siteName: 'Renas D. Talabani',
    title: 'Renas D. Talabani — Business Development | GYM Trainer | App Developer | Kurdistan',
    description: 'Founder of K&I Innovation. Business Development Supervisor, Certified GYM Trainer & Physical Education Specialist based in Kurdistan, Iraq.',
    url: 'https://renastalabani-portfolio-l2vd-1ov79leyh-renastalabanis-projects.vercel.app',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Renas D. Talabani — Kurdistan',
    description: 'Founder @ K&I Innovation | GYM Trainer | App Developer | Business Development Supervisor',
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  verification: {
    google: 'add-your-google-search-console-verification-code-here',
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Renas D. Talabani',
  url: 'https://renastalabani-portfolio-l2vd-1ov79leyh-renastalabanis-projects.vercel.app',
  email: 'renastalabani@gmail.com',
  telephone: '+9647701571162',
  image: 'https://renastalabani-portfolio-l2vd-1ov79leyh-renastalabanis-projects.vercel.app/images/avatar.jpg',
  jobTitle: 'Business Development Supervisor & Founder',
  worksFor: {
    '@type': 'Organization',
    name: 'K&I Innovation',
  },
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: 'University of Sulaymaniyah',
  },
  address: {
    '@type': 'PostalAddress',
    addressRegion: 'Kurdistan Region',
    addressCountry: 'IQ',
  },
  knowsLanguage: ['Kurdish', 'English', 'Arabic'],
  sameAs: [
    'https://github.com/RenasTalabani',
    'https://linkedin.com/in/renastalabani',
    'https://www.instagram.com/renas.talabani/',
    'https://www.instagram.com/k.i_innovations/',
    'https://www.facebook.com/renastalabani',
  ],
  description: 'Founder of K&I Innovation, Communication & Business Development Supervisor, Certified GYM Trainer, Physical Education Specialist, and App Developer based in Kurdistan Region, Iraq.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} dark`}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-background text-foreground antialiased">
        {children}
      </body>
    </html>
  )
}
