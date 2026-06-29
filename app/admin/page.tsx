import type { Metadata } from 'next'
import { LayoutDashboard, FolderOpen, FileText, Mail, TrendingUp, Users } from 'lucide-react'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { PROJECTS, BLOG_POSTS, STATS } from '@/lib/data'

export const metadata: Metadata = { title: 'Dashboard' }

const QUICK_STATS = [
  { label: 'Total Projects', value: PROJECTS.length, icon: FolderOpen, color: 'text-blue-400' },
  { label: 'Blog Posts', value: BLOG_POSTS.filter((p) => p.published).length, icon: FileText, color: 'text-green-400' },
  { label: 'Years Experience', value: `${STATS[0].value}+`, icon: TrendingUp, color: 'text-amber-400' },
  { label: 'Happy Clients', value: `${STATS[2].value}+`, icon: Users, color: 'text-purple-400' },
]

export default function AdminDashboard() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold flex items-center gap-2">
          <LayoutDashboard className="h-7 w-7 text-amber-400" />
          Dashboard
        </h1>
        <p className="text-muted-foreground mt-1">Welcome back, Renas. Here&apos;s an overview.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {QUICK_STATS.map((stat) => (
          <Card key={stat.label} className="border-border">
            <CardContent className="p-5">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm text-muted-foreground">{stat.label}</span>
                <stat.icon className={`h-5 w-5 ${stat.color}`} />
              </div>
              <div className="text-3xl font-bold">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Projects */}
        <Card className="border-border">
          <CardHeader className="pb-3">
            <h2 className="font-semibold flex items-center gap-2">
              <FolderOpen className="h-4 w-4 text-amber-400" /> Recent Projects
            </h2>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {PROJECTS.slice(0, 5).map((p) => (
                <div key={p.id} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                  <div>
                    <div className="text-sm font-medium">{p.title}</div>
                    <div className="text-xs text-muted-foreground">{p.category} · {p.year}</div>
                  </div>
                  {p.featured && <Badge variant="outline" className="text-xs text-amber-400 border-amber-400/30">Featured</Badge>}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Blog */}
        <Card className="border-border">
          <CardHeader className="pb-3">
            <h2 className="font-semibold flex items-center gap-2">
              <FileText className="h-4 w-4 text-amber-400" /> Recent Blog Posts
            </h2>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {BLOG_POSTS.slice(0, 5).map((p) => (
                <div key={p.id} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                  <div>
                    <div className="text-sm font-medium line-clamp-1">{p.title}</div>
                    <div className="text-xs text-muted-foreground">{p.category} · {p.date}</div>
                  </div>
                  <Badge variant={p.published ? 'default' : 'secondary'} className="text-xs">
                    {p.published ? 'Published' : 'Draft'}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
