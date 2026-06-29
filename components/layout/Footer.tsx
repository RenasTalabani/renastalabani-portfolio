import Link from 'next/link'
import { Mail, MessageCircle } from 'lucide-react'
import { GithubIcon, LinkedinIcon, FacebookIcon, InstagramIcon } from '@/components/ui/brand-icons'
import { PERSONAL_INFO, NAV_LINKS, SOCIAL_LINKS } from '@/lib/data'
import type { Locale } from '@/types'

interface FooterProps {
  lang: Locale
  dict: {
    nav: Record<string, string>
    footer: Record<string, string>
    contact: Record<string, string>
  }
}

const SOCIAL_ICONS = [
  { href: SOCIAL_LINKS.github, icon: GithubIcon, label: 'GitHub' },
  { href: SOCIAL_LINKS.linkedin, icon: LinkedinIcon, label: 'LinkedIn' },
  { href: SOCIAL_LINKS.facebook, icon: FacebookIcon, label: 'Facebook' },
  { href: SOCIAL_LINKS.instagram, icon: InstagramIcon, label: 'Instagram' },
  { href: SOCIAL_LINKS.email, icon: Mail, label: 'Email' },
  { href: SOCIAL_LINKS.whatsapp, icon: MessageCircle, label: 'WhatsApp' },
]

export function Footer({ lang, dict }: FooterProps) {
  const localizeHref = (href: string) => `/${lang}${href === '/' ? '' : href}`

  return (
    <footer className="border-t border-border bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <Link href={localizeHref('/')} className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-black font-bold text-sm">
                RT
              </div>
              <span className="font-semibold text-foreground">{PERSONAL_INFO.name}</span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {PERSONAL_INFO.shortBio}
            </p>
            <div className="flex items-center gap-3 mt-4">
              {SOCIAL_ICONS.map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="text-muted-foreground hover:text-amber-400 transition-colors"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-sm font-semibold text-foreground mb-4">Navigation</h3>
            <ul className="space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={localizeHref(link.href)}
                    className="text-sm text-muted-foreground hover:text-amber-400 transition-colors"
                  >
                    {dict.nav[link.label.toLowerCase()] ?? link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold text-foreground mb-4">{dict.contact.title}</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="hover:text-amber-400 transition-colors"
                >
                  {PERSONAL_INFO.email}
                </a>
              </li>
              <li>{PERSONAL_INFO.location}</li>
              <li>
                <a
                  href={SOCIAL_LINKS.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-amber-400 transition-colors"
                >
                  {dict.contact.whatsapp}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted-foreground">
          <p>
            &copy; {new Date().getFullYear()} {PERSONAL_INFO.name}. {dict.footer.rights}
          </p>
          <p>{dict.footer.built_with}</p>
        </div>
      </div>
    </footer>
  )
}
