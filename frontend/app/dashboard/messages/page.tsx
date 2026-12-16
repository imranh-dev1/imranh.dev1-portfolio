"use client"

import { useEffect, useState } from "react"
import { messagesApi, type Message } from "@/lib/api/messages"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"

export default function DashboardMessagesPage() {
  const [items, setItems] = useState<Message[]>([])
  const load = () => messagesApi.list().then(setItems).catch(() => toast.error("Failed to load messages"))
  useEffect(() => { load() }, [])

  const remove = async (id: string) => { if (!confirm("Delete this message?")) return; await messagesApi.remove(id); toast.success("Deleted"); load() }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Messages</h1>
      <div className="space-y-3">
        {items.map((m) => (
          <div key={m.id} className="rounded-xl border border-border bg-card p-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-semibold">{m.name} <span className="text-muted-foreground font-normal">&lt;{m.email}&gt;</span></p>
                {m.subject && <p className="text-sm text-primary">{m.subject}</p>}
                <p className="text-sm text-muted-foreground mt-2 whitespace-pre-wrap">{m.message}</p>
                <p className="text-xs text-muted-foreground mt-2">{new Date(m.createdAt).toLocaleString()}</p>
              </div>
              <Button size="sm" variant="destructive" onClick={() => remove(m.id)}>Delete</Button>
            </div>
          </div>
        ))}
        {items.length === 0 && <p className="text-muted-foreground">No messages yet.</p>}
      </div>
    </div>
  )
}
