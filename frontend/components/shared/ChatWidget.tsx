"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { Bot, ExternalLink, Loader2, MessageCircle, RefreshCw, Send, X } from "lucide-react"
import { chatApi, type ChatLink, type ChatMsg } from "@/lib/api/chat"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

const WELCOME: ChatMsg = {
  role: "assistant",
  content:
    "Hi, I’m Imran’s Assistant. Ask me about my projects, skills, experience, education, services, achievements, or how to contact me.",
  at: "welcome",
}

function getSessionId() {
  if (typeof window === "undefined") return ""
  const key = "portfolio_chat_session"
  let id = localStorage.getItem(key)
  if (!id) {
    id = crypto.randomUUID()
    localStorage.setItem(key, id)
  }
  return id
}

function formatTime(value: string) {
  if (!value || value === "welcome") return ""
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return ""
  return date.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })
}

function isInternalLink(href: string) {
  return href.startsWith("/")
}

function ChatLinkChip({ link }: { link: ChatLink }) {
  const className =
    "inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-background/70 px-3 py-1.5 text-xs font-medium text-primary transition hover:bg-primary/10"
  if (isInternalLink(link.href) && !link.external) {
    return (
      <Link href={link.href} className={className}>
        {link.label}
      </Link>
    )
  }
  return (
    <a href={link.href} target="_blank" rel="noopener noreferrer" className={className}>
      {link.label}
      <ExternalLink size={12} aria-hidden="true" />
    </a>
  )
}

function MessageBubble({ message }: { message: ChatMsg }) {
  const isUser = message.role === "user"
  return (
    <div className={`flex items-end gap-2 ${isUser ? "justify-end" : "justify-start"}`}>
      {!isUser && (
        <Avatar className="size-8 shrink-0 border border-primary/25 bg-secondary/60">
          <AvatarFallback className="bg-transparent text-primary">
            <Bot size={15} aria-hidden="true" />
          </AvatarFallback>
        </Avatar>
      )}
      <div className={`max-w-[84%] ${isUser ? "items-end" : "items-start"} flex flex-col gap-1`}>
        <div
          className={`rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed shadow-sm ${
            isUser
              ? "rounded-br-md bg-primary text-primary-foreground"
              : "rounded-bl-md border border-border/70 bg-muted/70 text-foreground"
          } ${message.error ? "border-destructive/40 bg-destructive/10 text-foreground" : ""}`}
        >
          <p className="whitespace-pre-wrap break-words">{message.content}</p>
          {message.links?.length ? (
            <div className="mt-3 flex flex-wrap gap-2">
              {message.links.map((link) => (
                <ChatLinkChip key={`${link.href}-${link.label}`} link={link} />
              ))}
            </div>
          ) : null}
        </div>
        <div className="flex items-center gap-2 px-1 text-[10px] text-muted-foreground">
          <span>{isUser ? "You" : "Imran's Assistant"}</span>
          {message.at !== "welcome" && <span>{formatTime(message.at)}</span>}
          {message.mode === "database" && !isUser && <span className="text-primary/80">DB</span>}
        </div>
      </div>
    </div>
  )
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState("")
  const [messages, setMessages] = useState<ChatMsg[]>([WELCOME])
  const [sending, setSending] = useState(false)
  const [loadingHistory, setLoadingHistory] = useState(true)
  const [historyError, setHistoryError] = useState<string | null>(null)
  const [lastFailedMessage, setLastFailedMessage] = useState<string | null>(null)
  const bottomRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" })
  }, [messages, open, sending])

  useEffect(() => {
    if (open) inputRef.current?.focus()
  }, [open])

  useEffect(() => {
    const sessionId = getSessionId()
    if (!sessionId) {
      setLoadingHistory(false)
      return
    }

    let active = true
    ;(async () => {
      try {
        const history = await chatApi.history(sessionId)
        if (!active) return
        if (Array.isArray(history) && history.length > 0) {
          setMessages(history)
        }
      } catch {
        if (!active) return
        setHistoryError("Couldn't load previous messages.")
      } finally {
        if (active) setLoadingHistory(false)
      }
    })()

    return () => {
      active = false
    }
  }, [])

  const send = async (overrideText?: string) => {
    const text = (overrideText ?? input).trim()
    if (!text || sending) return

    setInput("")
    setLastFailedMessage(null)

    const userMsg: ChatMsg = { role: "user", content: text, at: new Date().toISOString() }
    setMessages((current) => [...current, userMsg])
    setSending(true)

    try {
      const res = await chatApi.send({ sessionId: getSessionId(), message: text })
      const assistantMsg: ChatMsg = {
        role: "assistant",
        content: res.reply,
        at: new Date().toISOString(),
        links: res.links,
        mode: res.mode,
        notice: res.notice,
      }
      setMessages((current) => [...current, assistantMsg])
    } catch {
      setLastFailedMessage(text)
      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          content: "Sorry, I couldn't reach the assistant right now. Please try again.",
          at: new Date().toISOString(),
          error: true,
        },
      ])
    } finally {
      setSending(false)
    }
  }

  return (
    <div className="fixed bottom-4 right-4 z-[60] sm:bottom-5 sm:right-5">
      {open && (
        <section
          aria-label="Imran's Assistant chat"
          className="mb-3 flex h-[min(34rem,calc(100dvh-7.5rem))] w-[min(24rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-3xl border border-primary/20 bg-card/95 shadow-2xl backdrop-blur supports-[backdrop-filter]:bg-card/90"
        >
          <header className="flex items-start justify-between gap-3 border-b border-border/80 bg-gradient-to-r from-secondary/70 to-background px-4 py-3.5">
            <div className="flex items-start gap-3">
              <Avatar className="size-10 border border-primary/30 bg-primary/10">
                <AvatarFallback className="bg-transparent text-primary">
                  <Bot size={18} aria-hidden="true" />
                </AvatarFallback>
              </Avatar>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <p className="text-sm font-semibold text-foreground">Imran&apos;s Assistant</p>
                  <Badge variant="secondary" className="h-5 px-2 text-[10px]">
                    Portfolio AI
                  </Badge>
                </div>
                <p className="text-[11px] leading-relaxed text-muted-foreground">
                  Answers are grounded in my portfolio database.
                </p>
              </div>
            </div>
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              aria-label="Close chat"
              onClick={() => setOpen(false)}
              className="rounded-full text-muted-foreground hover:text-foreground"
            >
              <X size={18} />
            </Button>
          </header>

          <div
            role="log"
            aria-live="polite"
            aria-relevant="additions"
            aria-label="Chat messages"
            className="min-h-0 flex-1 space-y-4 overflow-y-auto overscroll-contain px-3 py-4 sm:px-4 [scrollbar-gutter:stable]"
          >
            {loadingHistory && (
              <div className="flex items-center gap-2 rounded-xl border border-border/60 bg-muted/40 px-3 py-2 text-xs text-muted-foreground">
                <Loader2 size={14} className="animate-spin" aria-hidden="true" />
                Loading conversation...
              </div>
            )}

            {historyError && !loadingHistory && messages.length <= 1 && (
              <div className="rounded-xl border border-border/60 bg-muted/40 px-3 py-2 text-xs text-muted-foreground">
                {historyError}
              </div>
            )}

            {messages.map((message, index) => (
              <MessageBubble key={`${message.at}-${message.role}-${index}`} message={message} />
            ))}

            {sending && (
              <div className="flex items-end gap-2 justify-start" aria-label="Assistant is typing">
                <Avatar className="size-8 shrink-0 border border-primary/25 bg-secondary/60">
                  <AvatarFallback className="bg-transparent text-primary">
                    <Bot size={15} aria-hidden="true" />
                  </AvatarFallback>
                </Avatar>
                <div className="rounded-2xl rounded-bl-md border border-border/70 bg-muted/70 px-4 py-3">
                  <span className="flex items-center gap-1.5">
                    <span className="size-1.5 animate-bounce rounded-full bg-primary [animation-delay:-0.2s]" />
                    <span className="size-1.5 animate-bounce rounded-full bg-primary [animation-delay:-0.1s]" />
                    <span className="size-1.5 animate-bounce rounded-full bg-primary" />
                  </span>
                </div>
              </div>
            )}

            {lastFailedMessage && !sending && (
              <div className="flex justify-start pl-10">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => send(lastFailedMessage)}
                  className="h-8 gap-2 rounded-full text-xs"
                >
                  <RefreshCw size={13} aria-hidden="true" />
                  Retry
                </Button>
              </div>
            )}

            <div ref={bottomRef} />
          </div>

          <div className="border-t border-border/80 bg-background/70 p-3">
            <form
              className="flex items-center gap-2"
              onSubmit={(event) => {
                event.preventDefault()
                void send()
              }}
            >
              <label htmlFor="portfolio-chat-input" className="sr-only">
                Message Imran&apos;s Assistant
              </label>
              <input
                id="portfolio-chat-input"
                ref={inputRef}
                className="h-10 min-w-0 flex-1 rounded-full border border-border bg-background px-4 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20 disabled:opacity-60"
                placeholder="Ask about my projects, skills..."
                value={input}
                maxLength={2000}
                onChange={(event) => setInput(event.target.value)}
                disabled={sending}
                autoComplete="off"
              />
              <Button
                type="submit"
                size="icon"
                disabled={sending || !input.trim()}
                aria-label="Send message"
                className="size-10 shrink-0 rounded-full"
              >
                {sending ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
              </Button>
            </form>
            <p className="mt-2 px-1 text-[10px] text-muted-foreground">
              I only answer from portfolio data stored in the database.
            </p>
          </div>
        </section>
      )}

      <Button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label={open ? "Close chat assistant" : "Open chat assistant"}
        aria-expanded={open}
        className="ml-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg shadow-primary/20 transition hover:scale-105 hover:bg-primary/90"
      >
        {open ? <X size={22} /> : <MessageCircle size={22} />}
      </Button>
    </div>
  )
}
