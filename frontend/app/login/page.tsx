"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { authApi } from "@/lib/api/auth"
import { toast } from "sonner"

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      await authApi.login({ email, password })
      toast.success("Logged in")
      router.push("/dashboard")
      router.refresh()
    } catch (err: any) {
      toast.error(err?.data?.message || err?.message || "Login failed")
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center px-4 bg-background">
      <div className="w-full max-w-md rounded-2xl border border-primary/20 bg-card p-8 shadow-xl">
        <h1 className="text-3xl font-bold text-center mb-2"><span className="text-primary">&lt; Admin </span>Login /&gt;</h1>
        <p className="text-muted-foreground text-center mb-8 text-sm">Sign in to manage your portfolio.</p>
        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label className="block text-sm mb-1">Email</label>
            <input className="w-full rounded-lg border border-border bg-background px-3 py-2 outline-none focus:border-primary" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>
          <div>
            <label className="block text-sm mb-1">Password</label>
            <input className="w-full rounded-lg border border-border bg-background px-3 py-2 outline-none focus:border-primary" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </div>
          <Button type="submit" className="w-full" disabled={loading}>{loading ? "Signing in..." : "Sign in"}</Button>
        </form>
      </div>
    </main>
  )
}
