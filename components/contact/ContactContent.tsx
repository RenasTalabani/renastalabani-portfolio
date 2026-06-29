'use client'

import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod/v4'
import { toast } from 'sonner'
import { Mail, Phone, MapPin, MessageCircle, Send, Loader2 } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Card, CardContent } from '@/components/ui/card'
import { PERSONAL_INFO, SOCIAL_LINKS } from '@/lib/data'
import type { Locale } from '@/types'

interface ContactContentProps {
  lang: Locale
  dict: { contact: Record<string, string>; common: Record<string, string> }
}

const schema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.email('Invalid email address'),
  subject: z.string().min(3, 'Subject must be at least 3 characters'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
})

type FormData = z.infer<typeof schema>

export function ContactContent({ lang, dict }: ContactContentProps) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true })
  const [loading, setLoading] = useState(false)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(schema) })

  const onSubmit = async (data: FormData) => {
    setLoading(true)
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (!res.ok) throw new Error()
      toast.success(dict.contact.success)
      reset()
    } catch {
      toast.error(dict.contact.error)
    } finally {
      setLoading(false)
    }
  }

  const INFO_ITEMS = [
    {
      icon: Mail,
      label: dict.contact.email_label,
      value: PERSONAL_INFO.email,
      href: `mailto:${PERSONAL_INFO.email}`,
    },
    {
      icon: Phone,
      label: dict.contact.phone,
      value: PERSONAL_INFO.phone,
      href: `tel:${PERSONAL_INFO.phone}`,
    },
    {
      icon: MapPin,
      label: dict.contact.location,
      value: PERSONAL_INFO.location,
    },
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 section-padding">
      {/* Header */}
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        className="text-center mb-16"
      >
        <Badge variant="outline" className="border-amber-400/50 text-amber-400 bg-amber-400/5 mb-4">
          {dict.contact.title}
        </Badge>
        <h1 className="text-4xl md:text-5xl font-bold mb-4">{dict.contact.title}</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">{dict.contact.subtitle}</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
        {/* Left — info */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="lg:col-span-2 space-y-6"
        >
          {INFO_ITEMS.map(({ icon: Icon, label, value, href }) => (
            <Card key={label} className="border-border hover:border-amber-400/30 transition-colors">
              <CardContent className="p-5 flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-amber-400/10 flex items-center justify-center shrink-0">
                  <Icon className="h-5 w-5 text-amber-400" />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground mb-0.5">{label}</div>
                  {href ? (
                    <a href={href} className="text-sm font-medium hover:text-amber-400 transition-colors">
                      {value}
                    </a>
                  ) : (
                    <div className="text-sm font-medium">{value}</div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}

          {/* WhatsApp CTA */}
          <Button
            render={<a href={SOCIAL_LINKS.whatsapp} target="_blank" rel="noopener noreferrer" title="Chat on WhatsApp" />}
            className="w-full bg-green-500 hover:bg-green-600 text-white"
            size="lg"
          >
            <MessageCircle className="mr-2 h-5 w-5" />
            {dict.contact.whatsapp}
          </Button>

          {/* Map placeholder */}
          <div className="rounded-2xl overflow-hidden border border-border h-48 bg-card flex items-center justify-center text-muted-foreground text-sm">
            <div className="text-center">
              <MapPin className="h-8 w-8 mx-auto mb-2 text-amber-400" />
              <p>{PERSONAL_INFO.location}</p>
            </div>
          </div>
        </motion.div>

        {/* Right — form */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ delay: 0.3 }}
          className="lg:col-span-3"
        >
          <Card className="border-border">
            <CardContent className="p-6 sm:p-8">
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <Label htmlFor="name" className="text-sm mb-1.5 block">{dict.contact.name}</Label>
                    <Input id="name" {...register('name')} placeholder="John Doe" />
                    {errors.name && (
                      <p className="text-xs text-destructive mt-1">{errors.name.message}</p>
                    )}
                  </div>
                  <div>
                    <Label htmlFor="email" className="text-sm mb-1.5 block">{dict.contact.email}</Label>
                    <Input id="email" type="email" {...register('email')} placeholder="john@example.com" />
                    {errors.email && (
                      <p className="text-xs text-destructive mt-1">{errors.email.message}</p>
                    )}
                  </div>
                </div>

                <div>
                  <Label htmlFor="subject" className="text-sm mb-1.5 block">{dict.contact.subject}</Label>
                  <Input id="subject" {...register('subject')} placeholder="Project Inquiry" />
                  {errors.subject && (
                    <p className="text-xs text-destructive mt-1">{errors.subject.message}</p>
                  )}
                </div>

                <div>
                  <Label htmlFor="message" className="text-sm mb-1.5 block">{dict.contact.message}</Label>
                  <Textarea
                    id="message"
                    {...register('message')}
                    placeholder="Tell me about your project..."
                    rows={6}
                    className="resize-none"
                  />
                  {errors.message && (
                    <p className="text-xs text-destructive mt-1">{errors.message.message}</p>
                  )}
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-amber-400 hover:bg-amber-500 text-black font-semibold"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      {dict.contact.sending}
                    </>
                  ) : (
                    <>
                      <Send className="mr-2 h-4 w-4" />
                      {dict.contact.send}
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}
