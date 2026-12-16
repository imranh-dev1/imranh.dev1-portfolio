"use client"

import { useState } from "react"
import { authApi } from "@/lib/api/auth"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"

export default function DashboardSettingsPage() {
  const [currentPassword, setCurrent] = useState("")
  const [newPassword, setNew] = useState("")
  const [loading, setLoading] = useState(false)

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      await authApi.changePassword({ currentPassword, newPassword })
      toast.success("Password changed")
      setCurrent(""); setNew("")
    } catch (err: any) {
      toast.error(err?.data?.message || err?.message || "Failed to change password")
    } finally { setLoading(false) }
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Settings</h1>
      <form onSubmit={submit} className="max-w-md rounded-2xl border border-primary/15 bg-card p-6 space-y-4">
        <h2 className="font-semibold text-lg">Change password</h2>
        <div>
          <label className="block text-sm mb-1">Current password</label>
          <input className="w-full rounded-lg border border-border bg-background px-3 py-2 outline-none focus:border-primary" type="password" value={currentPassword} onChange={e=>setCurrent(e.target.value)} required />
        </div>
        <div>
          <label className="block text-sm mb-1">New password</label>
          <input className="w-full rounded-lg border border-border bg-background px-3 py-2 outline-none focus:border-primary" type="password" minLength={6} value={newPassword} onChange={e=>setNew(e.target.value)} required />
        </div>
        <Button type="submit" disabled={loading}>{loading ? "Saving..." : "Change password"}</Button>
      </form>
    </div>
  )
}
