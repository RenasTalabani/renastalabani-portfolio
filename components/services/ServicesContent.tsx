'use client'

import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod/v4'
import { toast } from 'sonner'
import { Code, Building, Map, Lightbulb, CheckCircle2, Send, Loader2 } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { SERVICES } from '@/lib/data'
import type { Locale } from '@/types'

interface ServicesContentProps {
  lang: Locale
  dict: { services: Record<string, string>; contact: Record<string, string> }
}

const ICON_MAP: Record<string, React.ElementType> = {
  Code,
  Building,
  Map,
  Lightbulb,
}

const schema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.email('Valid email required'),
  service: z.string().min(1, 'Please select a service'),
  message: z.string().min(10, 'Please describe what you need (min 10 chars)'),
})

type FormData = z.infer<typeof schema>

export function ServicesContent({ lang, dict }: ServicesContentProps) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true })
  const [loading, setLoading] = useState(false)

  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  })

  const onSubmit = async (data: FormData) => {
    setLoading(true)
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          subject: `Service Request: ${data.service}`,
          message: data.message,
        }),
      })
      if (!res.ok) throw new Error()
      toast.success('Your request has been sent! I will get back to you soon.')
      reset()
    } catch {
      toast.error('Something went wrong. Please try again or contact me directly.')
    } finally {
      setLoading(false)
    }
  }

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
          {dict.services.title}
        </Badge>
        <h1 className="text-4xl md:text-5xl font-bold mb-4">{dict.services.title}</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">{dict.services.subtitle}</p>
      </motion.div>

      {/* Services grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-20">
        {SERVICES.map((service, i) => {
          const Icon = ICON_MAP[service.icon] ?? Code
          return (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15 }}
            >
              <Card className="h-full group hover:border-amber-400/50 transition-all duration-300 hover:-translate-y-1">
                <CardHeader className="pb-4">
                  <div className="w-12 h-12 rounded-xl bg-amber-400/10 border border-amber-400/30 flex items-center justify-center mb-4 group-hover:bg-amber-400/20 transition-colors">
                    <Icon className="h-6 w-6 text-amber-400" />
                  </div>
                  <h2 className="text-xl font-bold group-hover:text-amber-400 transition-colors">
                    {service.title}
                  </h2>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
      </div>

      {/* Inquiry form */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.5 }}
        className="max-w-2xl mx-auto"
      >
        <div className="text-center mb-8">
          <Badge variant="outline" className="border-amber-400/50 text-amber-400 bg-amber-400/5 mb-4">
            Request a Service
          </Badge>
          <h2 className="text-2xl md:text-3xl font-bold mb-2">What Can I Help You With?</h2>
          <p className="text-muted-foreground text-sm">
            Fill in the form below and your message will be sent directly to me.
          </p>
        </div>

        <Card className="border-amber-400/20">
          <CardContent className="p-6 sm:p-8">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <Label htmlFor="name" className="text-sm mb-1.5 block">Your Name</Label>
                  <Input id="name" {...register('name')} placeholder="John Doe" />
                  {errors.name && <p className="text-xs text-destructive mt-1">{errors.name.message}</p>}
                </div>
                <div>
                  <Label htmlFor="email" className="text-sm mb-1.5 block">Your Email</Label>
                  <Input id="email" type="email" {...register('email')} placeholder="john@example.com" />
                  {errors.email && <p className="text-xs text-destructive mt-1">{errors.email.message}</p>}
                </div>
              </div>

              <div>
                <Label htmlFor="service" className="text-sm mb-1.5 block">Service Needed</Label>
                <select
                  id="service"
                  {...register('service')}
                  className="w-full h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
                >
                  <option value="">Select a service...</option>
                  {SERVICES.map((s) => (
                    <option key={s.id} value={s.title}>{s.title}</option>
                  ))}
                  <option value="Other">Other / Not Listed</option>
                </select>
                {errors.service && <p className="text-xs text-destructive mt-1">{errors.service.message}</p>}
              </div>

              <div>
                <Label htmlFor="message" className="text-sm mb-1.5 block">Describe What You Need</Label>
                <Textarea
                  id="message"
                  {...register('message')}
                  placeholder="Tell me about your project, requirements, timeline, or any questions..."
                  rows={5}
                  className="resize-none"
                />
                {errors.message && <p className="text-xs text-destructive mt-1">{errors.message.message}</p>}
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
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="mr-2 h-4 w-4" />
                    Send Request
                  </>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}
