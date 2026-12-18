"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { AnimatePresence, motion } from "framer-motion"
import { ExternalLink, Loader2, RefreshCw, Send, X } from "lucide-react"
import { FaWhatsapp } from "react-icons/fa"
import { chatApi, type ChatLink, type ChatMsg } from "@/lib/api/chat"
import { Button } from "@/components/ui/button"

const WHATSAPP_URL = "https://wa.me/8801646048556"
const CHAT_GREETING = `Assalamu Alaikum Imran, I visited your portfolio and would like to talk.`

const WELCOME: ChatMsg = {
  role: "assistant",
  content:
    "Hi, I'm Imran's Assistant. I can help with my projects, skills, experience, education, services, achievements, and contact details.",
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
﻿function AssistantAiIcon({
  className = "size-5",
  animated = true,
  lively = false,
}: {
  className?: string
  animated?: boolean
  lively?: boolean
}) {
  return (
    <span className={`relative inline-flex items-center justify-center ${className}`} aria-hidden="true">
      <motion.svg
        viewBox="0 0 24 24"
        fill="none"
        className="absolute inset-0"
        xmlns="http://www.w3.org/2000/svg"
        animate={
          animated
            ? lively
              ? { y: [0, -1.8, 0], rotate: [0, -6, 0, 6, 0], scale: [1, 1.04, 1] }
              : { y: [0, -1.1, 0], rotate: [0, -3, 0, 3, 0] }
            : undefined
        }
        transition={animated ? { duration: lively ? 1.8 : 2.8, repeat: Infinity, ease: "easeInOut" } : undefined}
      >
        <defs>
          <linearGradient id="robot-shell" x1="6" y1="4" x2="18" y2="20" gradientUnits="userSpaceOnUse">
            <stop stopColor="currentColor" stopOpacity="1" />
            <stop offset="1" stopColor="currentColor" stopOpacity="0.62" />
          </linearGradient>
        </defs>
        {/* antenna */}
        <path d="M12 3.2v2.2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        <motion.circle
          cx="12"
          cy="2.7"
          r="1"
          fill="currentColor"
          animate={animated ? { scale: [1, 1.45, 1], opacity: [0.65, 1, 0.65] } : undefined}
          transition={animated ? { duration: lively ? 0.9 : 1.6, repeat: Infinity, ease: "easeInOut" } : undefined}
          style={{ originX: "12px", originY: "2.7px" }}
        />
        {/* antenna signal */}
        <motion.path
          d="M9.7 1.9c.7-.8 1.6-1.2 2.6-1.2s1.9.4 2.6 1.2"
          stroke="currentColor"
          strokeWidth="0.9"
          strokeLinecap="round"
          animate={animated ? { opacity: [0, 0.8, 0], scale: [0.9, 1.15, 0.9] } : { opacity: 0 }}
          transition={animated ? { duration: lively ? 1.1 : 1.8, repeat: Infinity, ease: "easeOut" } : undefined}
          style={{ originX: "12px", originY: "2.2px" }}
        />
        {/* head */}
        <rect x="4.2" y="6" width="15.6" height="11.2" rx="4.2" fill="url(#robot-shell)" fillOpacity="0.18" stroke="currentColor" strokeWidth="1.4" />
        {/* side ears */}
        <rect x="2.4" y="9.4" width="1.8" height="4.2" rx="0.9" fill="currentColor" fillOpacity="0.85" />
        <rect x="19.8" y="9.4" width="1.8" height="4.2" rx="0.9" fill="currentColor" fillOpacity="0.85" />
        {/* face screen */}
        <rect x="6.4" y="8.2" width="11.2" height="6.6" rx="2.4" fill="currentColor" fillOpacity="0.1" stroke="currentColor" strokeOpacity="0.45" />
        {/* eyes */}
        <motion.circle
          cx="9.2"
          cy="11.3"
          r="1.05"
          fill="currentColor"
          animate={animated ? { scaleY: [1, 1, 0.15, 1, 1], opacity: [1, 1, 0.5, 1, 1] } : undefined}
          transition={animated ? { duration: 3.2, repeat: Infinity, times: [0, 0.46, 0.5, 0.54, 1] } : undefined}
          style={{ originX: "9.2px", originY: "11.3px" }}
        />
        <motion.circle
          cx="14.8"
          cy="11.3"
          r="1.05"
          fill="currentColor"
          animate={animated ? { scaleY: [1, 1, 0.15, 1, 1], opacity: [1, 1, 0.5, 1, 1] } : undefined}
          transition={animated ? { duration: 3.2, repeat: Infinity, times: [0, 0.46, 0.5, 0.54, 1] } : undefined}
          style={{ originX: "14.8px", originY: "11.3px" }}
        />
        {/* smile */}
        <path d="M9.4 14.2c.7.7 1.6 1.1 2.6 1.1s1.9-.4 2.6-1.1" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
        {/* chin */}
        <path d="M9 17.2h6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeOpacity="0.7" />
      </motion.svg>

      {/* AI spark */}
      <motion.svg
        viewBox="0 0 24 24"
        className="absolute -right-1 -top-1 size-[42%]"
        fill="none"
        animate={animated ? { rotate: [0, 14, -10, 0], scale: [0.9, 1.2, 0.95, 1], opacity: [0.75, 1, 0.75] } : undefined}
        transition={animated ? { duration: lively ? 1.4 : 2.4, repeat: Infinity, ease: "easeInOut" } : undefined}
      >
        <path
          d="M12 2.5l1.1 2.6 2.6 1.1-2.6 1.1L12 9.9l-1.1-2.6-2.6-1.1 2.6-1.1L12 2.5Z"
          fill="currentColor"
        />
      </motion.svg>

      {/* signal dots */}
      <motion.span
        className="absolute -left-0.5 bottom-0 size-[18%] rounded-full bg-current"
        animate={animated ? { opacity: [0.15, 0.9, 0.15], y: [0, -2, 0] } : undefined}
        transition={animated ? { duration: lively ? 1 : 1.4, repeat: Infinity, ease: "easeInOut", delay: 0.1 } : undefined}
      />
      <motion.span
        className="absolute left-1 -bottom-0.5 size-[12%] rounded-full bg-current"
        animate={animated ? { opacity: [0.1, 0.7, 0.1], y: [0, -1.5, 0] } : undefined}
        transition={animated ? { duration: lively ? 1 : 1.4, repeat: Infinity, ease: "easeInOut", delay: 0.35 } : undefined}
      />
    </span>
  )
}

function ChatLinkChip({ link }: { link: ChatLink }) {
  const className =
    "inline-flex items-center gap-1.5 rounded-full border border-primary/25 bg-primary/[0.06] px-3 py-1.5 text-[11px] font-medium text-primary transition-all duration-200 hover:border-primary/45 hover:bg-primary/[0.12]"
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
      <ExternalLink size={11} aria-hidden="true" />
    </a>
  )
}

function MessageBubble({ message }: { message: ChatMsg }) {
  const isUser = message.role === "user"
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 8, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className={`flex items-end gap-2.5 ${isUser ? "justify-end" : "justify-start"}`}
    >
      {!isUser && (
        <div className="relative flex size-8 shrink-0 items-center justify-center rounded-full border border-primary/25 bg-gradient-to-br from-primary/20 to-secondary text-primary shadow-sm">
          <AssistantAiIcon className="size-[18px]" />
          <span className="absolute -bottom-0.5 -right-0.5 size-2.5 rounded-full border-2 border-card bg-emerald-400" />
        </div>
      )}
      <div className={`flex max-w-[84%] flex-col gap-1 ${isUser ? "items-end" : "items-start"}`}>
        <div
          className={`px-3.5 py-2.5 text-[13px] leading-relaxed shadow-sm ${
            isUser
              ? "rounded-2xl rounded-br-md bg-primary text-primary-foreground"
              : "rounded-2xl rounded-bl-md border border-border/70 bg-background/70 text-foreground backdrop-blur-sm"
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
        <div className="flex items-center gap-2 px-1 text-[10px] text-muted-foreground/90">
          <span>{isUser ? "You" : "Imran's Assistant"}</span>
          {message.at !== "welcome" && <span>{formatTime(message.at)}</span>}
          {!isUser && (
            <span className="rounded-full bg-emerald-500/10 px-1.5 py-0.5 text-[9px] font-medium text-emerald-500/90">
              AI
            </span>
          )}
          {message.notice && !isUser ? (
            <span className="text-[9px] text-amber-500/90">Fallback</span>
          ) : null}
        </div>
      </div>
    </motion.div>
  )
}

function TypingIndicator() {
  return (
    <div className="flex items-end gap-2.5 justify-start" aria-label="Assistant is typing">
      <div className="relative flex size-8 shrink-0 items-center justify-center rounded-full border border-primary/25 bg-gradient-to-br from-primary/20 to-secondary text-primary shadow-sm">
        <AssistantAiIcon className="size-[18px]" />
      </div>
      <div className="rounded-2xl rounded-bl-md border border-border/70 bg-background/70 px-4 py-3 shadow-sm backdrop-blur-sm">
        <span className="flex items-center gap-1.5">
          <span className="size-1.5 animate-bounce rounded-full bg-primary [animation-delay:-0.24s]" />
          <span className="size-1.5 animate-bounce rounded-full bg-primary [animation-delay:-0.12s]" />
          <span className="size-1.5 animate-bounce rounded-full bg-primary" />
        </span>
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
  const [showScrollHint, setShowScrollHint] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const messagesRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = (behavior: ScrollBehavior = "smooth") => {
    bottomRef.current?.scrollIntoView({ behavior, block: "end" })
  }

  useEffect(() => {
    if (open) scrollToBottom("smooth")
  }, [messages, open, sending])

  useEffect(() => {
    if (open) {
      const t = window.setTimeout(() => inputRef.current?.focus(), 180)
      return () => window.clearTimeout(t)
    }
  }, [open])

  useEffect(() => {
    const sessionId = getSessionId()
    if (!sessionId) return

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

  const handleMessagesScroll = () => {
    const el = messagesRef.current
    if (!el) return
    const distanceFromBottom = el.scrollHeight - el.scrollTop - el.clientHeight
    setShowScrollHint(distanceFromBottom > 120)
  }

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
    <div className="fixed bottom-4 right-4 z-[60] flex flex-col items-end gap-3 sm:bottom-5 sm:right-5">
      <AnimatePresence initial={false}>
        {open && (
          <motion.section
            key="chat-panel"
            aria-label="Imran's Assistant chat"
            initial={{ opacity: 0, y: 20, scale: 0.96, transformOrigin: "bottom right" }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 320, damping: 28, mass: 0.9 }}
            className="flex h-[min(36rem,calc(100dvh-8.5rem))] w-[min(24.5rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-[1.75rem] border border-primary/20 bg-card/95 shadow-2xl shadow-black/25 ring-1 ring-white/5 backdrop-blur-xl supports-[backdrop-filter]:bg-card/90"
          >
            <header className="relative flex items-start justify-between gap-3 border-b border-border/70 bg-gradient-to-r from-primary/[0.12] via-card to-card px-4 py-4">
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" />
              <div className="flex items-start gap-3">
                <div className="relative flex size-11 shrink-0 items-center justify-center rounded-2xl border border-primary/25 bg-gradient-to-br from-primary/20 via-primary/10 to-transparent text-primary shadow-inner shadow-primary/10">
                  <AssistantAiIcon className="size-6" lively />
                  <span className="absolute -bottom-0.5 -right-0.5 size-3 rounded-full border-2 border-card bg-emerald-400 shadow-sm" />
                </div>
                <div className="min-w-0 space-y-1">
                  <div className="flex items-center gap-2">
                    <p className="truncate text-sm font-semibold tracking-tight text-foreground">
                      Imran&apos;s Assistant
                    </p>
                    <span className="inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-2 py-0.5 text-[10px] font-medium text-primary">
                      AI
                    </span>
                  </div>
                  <p className="text-[11px] leading-relaxed text-muted-foreground">
                    Professional answers grounded in portfolio data.
                  </p>
                </div>
              </div>
              <button
                type="button"
                aria-label="Close chat"
                onClick={() => setOpen(false)}
                className="inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-transparent text-muted-foreground transition-all duration-200 hover:border-border/80 hover:bg-muted/70 hover:text-foreground active:scale-95"
              >
                <X size={18} />
              </button>
            </header>

            <div className="relative min-h-0 flex-1 overflow-hidden">
              <div
                ref={messagesRef}
                onScroll={handleMessagesScroll}
                role="log"
                aria-live="polite"
                aria-relevant="additions"
                aria-label="Chat messages"
                tabIndex={0}
                className="chat-scrollbar h-full min-h-0 space-y-4 overflow-y-auto overflow-x-hidden overscroll-contain px-3 py-4 pr-2 sm:px-4 [scrollbar-gutter:stable] touch-pan-y focus:outline-none"
                style={{ WebkitOverflowScrolling: "touch" }}
              >
                {loadingHistory && (
                  <div className="flex items-center gap-2 rounded-xl border border-border/60 bg-muted/40 px-3 py-2.5 text-xs text-muted-foreground">
                    <Loader2 size={14} className="animate-spin text-primary" aria-hidden="true" />
                    Loading conversation...
                  </div>
                )}

                {historyError && !loadingHistory && messages.length <= 1 && (
                  <div className="rounded-xl border border-border/60 bg-muted/40 px-3 py-2.5 text-xs text-muted-foreground">
                    {historyError}
                  </div>
                )}

                {messages.map((message, index) => (
                  <MessageBubble key={`${message.at}-${message.role}-${index}`} message={message} />
                ))}

                {sending && <TypingIndicator />}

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

                <div ref={bottomRef} className="h-px w-full" />
              </div>

              <AnimatePresence>
                {showScrollHint && (
                  <motion.button
                    type="button"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    onClick={() => scrollToBottom("smooth")}
                    className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full border border-border/80 bg-card/95 px-3 py-1.5 text-[10px] font-medium text-muted-foreground shadow-lg backdrop-blur transition hover:text-foreground"
                  >
                    New messages
                  </motion.button>
                )}
              </AnimatePresence>
            </div>

            <div className="border-t border-border/70 bg-background/60 p-3 backdrop-blur-sm">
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
                  className="h-11 min-w-0 flex-1 rounded-full border border-border/80 bg-background/90 px-4 text-sm text-foreground outline-none transition-all duration-200 placeholder:text-muted-foreground/80 focus:border-primary/60 focus:ring-2 focus:ring-primary/15 disabled:opacity-60"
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
                  className="size-11 shrink-0 rounded-full shadow-md shadow-primary/20 transition-all duration-200 hover:scale-[1.03] active:scale-95 disabled:hover:scale-100"
                >
                  {sending ? <Loader2 size={17} className="animate-spin" /> : <Send size={17} />}
                </Button>
              </form>
              <div className="mt-2 flex items-center justify-between gap-3 px-1">
                <p className="text-[10px] text-muted-foreground">
                  Replies use real portfolio data.
                </p>
                <span className="inline-flex items-center gap-1 text-[10px] text-emerald-400/90">
                  <span className="size-1.5 rounded-full bg-emerald-400" />
                  Online
                </span>
              </div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      <div className="flex flex-col items-end gap-3">
        <AnimatePresence>
          {!open && (
            <motion.a
              key="whatsapp-fab"
              href={`${WHATSAPP_URL}?text=${encodeURIComponent(CHAT_GREETING)}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              initial={{ opacity: 0, y: 10, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.8 }}
              transition={{ type: "spring", stiffness: 340, damping: 24 }}
              className="group relative inline-flex size-12 items-center justify-center rounded-full border border-emerald-400/30 bg-card/95 text-emerald-400 shadow-lg shadow-black/20 backdrop-blur transition-all duration-200 hover:scale-105 hover:border-emerald-400/50 hover:bg-emerald-500/10 active:scale-95"
            >
              <span className="absolute inset-0 rounded-full bg-emerald-400/10 opacity-0 blur-md transition-opacity duration-200 group-hover:opacity-100" />
              <FaWhatsapp size={22} className="relative" aria-hidden="true" />
            </motion.a>
          )}
        </AnimatePresence>

        <motion.button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? "Close chat assistant" : "Open AI chat assistant"}
          aria-expanded={open}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          transition={{ type: "spring", stiffness: 380, damping: 22 }}
          className="group relative flex size-14 items-center justify-center rounded-full border border-primary/30 bg-gradient-to-br from-primary to-primary/80 text-primary-foreground shadow-lg shadow-primary/25 outline-none ring-0 transition-colors duration-200 hover:shadow-xl hover:shadow-primary/30"
        >
          <span className="pointer-events-none absolute inset-0 rounded-full bg-primary/30 opacity-70 blur-xl transition-opacity duration-300 group-hover:opacity-100" />
          <span className="pointer-events-none absolute -inset-1 rounded-full border border-primary/20 animate-[ping_2.8s_cubic-bezier(0,0,0.2,1)_infinite] opacity-40" />
          <AnimatePresence initial={false} mode="wait">
            {open ? (
              <motion.span
                key="close"
                initial={{ opacity: 0, rotate: -90, scale: 0.5 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: 90, scale: 0.5 }}
                transition={{ duration: 0.18 }}
                className="relative"
              >
                <X size={24} />
              </motion.span>
            ) : (
              <motion.span
                key="open"
                initial={{ opacity: 0, rotate: 90, scale: 0.5 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: -90, scale: 0.5 }}
                transition={{ duration: 0.18 }}
                className="relative"
              >
                <AssistantAiIcon className="size-7" lively />
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      </div>
    </div>
  )
}


