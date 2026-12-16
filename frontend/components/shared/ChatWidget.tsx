"use client"

import { useEffect, useRef, useState } from "react"
import { MessageCircle, X, Send } from "lucide-react"
import { chatApi, type ChatMsg } from "@/lib/api/chat"

function getSessionId() {
  if (typeof window === "undefined") return ""
  const key = "portfolio_chat_session"
  let id = localStorage.getItem(key)
  if (!id) { id = crypto.randomUUID(); localStorage.setItem(key, id) }
  return id
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState("")
  const [messages, setMessages] = useState<ChatMsg[]>([
    { role: "assistant", content: "Hi! Ask me about my projects, skills, or experience.", at: new Date().toISOString() },
  ])
  const [sending, setSending] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth" }) }, [messages, open])

  const send = async () => {
    const text = input.trim()
    if (!text || sending) return
    setInput("")
    const userMsg: ChatMsg = { role: "user", content: text, at: new Date().toISOString() }
    setMessages((m) => [...m, userMsg])
    setSending(true)
    try {
      const res = await chatApi.send({ sessionId: getSessionId(), message: text })
      setMessages((m) => [...m, { role: "assistant", content: res.reply, at: new Date().toISOString() }])
    } catch {
      setMessages((m) => [...m, { role: "assistant", content: "Sorry, I couldn't reach the server. Please try again.", at: new Date().toISOString() }])
    } finally { setSending(false) }
  }

  return (
    <div className="fixed bottom-5 right-5 z-[60]">
      {open && (
        <div className="mb-3 w-[340px] sm:w-[360px] h-[440px] rounded-2xl border border-primary/20 bg-card shadow-2xl flex flex-col overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-secondary/50">
            <div>
              <p className="font-semibold text-sm">Imran&apos;s Assistant</p>
              <p className="text-[11px] text-muted-foreground">Ask about projects, skills, contact</p>
            </div>
            <button onClick={() => setOpen(false)} className="text-muted-foreground hover:text-foreground"><X size={18} /></button>
          </div>
          <div className="flex-1 overflow-y-auto p-3 space-y-3">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[85%] rounded-2xl px-3 py-2 text-sm leading-relaxed ${m.role === "user" ? "bg-primary text-primary-foreground rounded-br-sm" : "bg-muted text-foreground rounded-bl-sm"}`}>
                  {m.content}
                </div>
              </div>
            ))}
            {sending && <div className="text-xs text-muted-foreground">Typing...</div>}
            <div ref={bottomRef} />
          </div>
          <div className="p-3 border-t border-border flex gap-2">
            <input
              className="flex-1 rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-primary"
              placeholder="Type a message..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter") send() }}
            />
            <button onClick={send} disabled={sending} className="rounded-lg bg-primary px-3 text-primary-foreground disabled:opacity-50"><Send size={16} /></button>
          </div>
        </div>
      )}
      <button onClick={() => setOpen((v) => !v)} className="ml-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg hover:scale-105 transition-transform">
        {open ? <X size={22} /> : <MessageCircle size={22} />}
      </button>
    </div>
  )
}
