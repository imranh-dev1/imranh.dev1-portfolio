"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { authApi, type AdminUser } from "@/lib/api/auth"
import { Button } from "@/components/ui/button"
import { LayoutDashboard, FolderKanban, Wrench, Briefcase, Mail, Settings, LogOut } from "lucide-react"

const nav = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/projects", label: "Projects", icon: FolderKanban },
  { href: "/dashboard/skills", label: "Skills", icon: Wrench },
  { href: "/dashboard/experiences", label: "Experience", icon: Briefcase },
  { href: "/dashboard/messages", label: "Messages", icon: Mail },
  { href: "/dashboard/settings", label: "Settings", icon: Settings },
]

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const pathname = usePathname()
  const [user, setUser] = useState<AdminUser | null>(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    authApi.me().then((u) => { setUser(u); setReady(true); }).catch(() => { router.replace("/login"); })
  }, [router])

  const logout = async () => {
    await authApi.logout().catch(() => {})
    router.replace("/login")
  }

  if (!ready) return <div className="min-h-screen flex items-center justify-center text-muted-foreground">Loading dashboard...</div>

  return (
    <div className="min-h-screen bg-background pt-20">
      <div className="container mx-auto px-4 py-8 flex gap-6">
        <aside className="w-64 shrink-0 rounded-2xl border border-primary/15 bg-card p-4 h-fit sticky top-24">
          <div className="mb-6 px-2">
            <p className="text-xs text-muted-foreground uppercase tracking-wider">Signed in as</p>
            <p className="font-semibold truncate">{user?.name}</p>
            <p className="text-xs text-muted-foreground truncate">{user?.email}</p>
          </div>
          <nav className="space-y-1">
            {nav.map((item) => {
              const Icon = item.icon
              const active = pathname === item.href
              return (
                <Link key={item.href} href={item.href} className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors ${active ? "bg-primary/15 text-primary" : "text-muted-foreground hover:bg-muted hover:text-foreground"}`}>
                  <Icon size={16} /> {item.label}
                </Link>
              )
            })}
          </nav>
          <div className="mt-6 pt-4 border-t border-border space-y-2">
            <Link href="/" className="block text-sm text-muted-foreground hover:text-primary px-3">← Back to site</Link>
            <Button variant="ghost" className="w-full justify-start gap-3 text-muted-foreground" onClick={logout}><LogOut size={16} /> Logout</Button>
          </div>
        </aside>
        <div className="flex-1 min-w-0">{children}</div>
      </div>
    </div>
  )
}
