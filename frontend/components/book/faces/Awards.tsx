"use client"

import { Minus } from "lucide-react"
import { stats as fallbackStats } from "@/lib/data/content"
import { useSiteStats } from "@/lib/hooks/use-content"

export function Awards() {
  const { data } = useSiteStats()
  const stats = data?.length ? data : fallbackStats

  return (
    <section
      className="face face--awards relative flex h-full w-full flex-col overflow-hidden [background-image:var(--face-awards)] p-[clamp(24px,3.6vw,44px)]"
      id="awards"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -left-20 size-56 rounded-full bg-primary/10 blur-3xl"
      />

      <header className="relative shrink-0">
        <div className="flex items-center gap-1 text-sm font-semibold tracking-[0.12em] text-primary uppercase">
          <Minus size={20} strokeWidth={3} className="text-primary" />
          <span>By the numbers</span>
        </div>
        <h2 className="mt-3 text-[30px] leading-[1.15] font-bold text-white">
          Impact, in numbers
        </h2>
        <span className="mt-5 block h-px w-full bg-primary/30" />
      </header>

      <div className="stats relative mt-5 grid flex-1 grid-cols-2 content-start gap-4 overflow-y-auto pr-2">
        {stats.map((stat) => (
          <div
            className="stat rounded-3xl border-[0.3px] border-primary/50 bg-background p-[18px] shadow-[var(--card-shadow)]"
            key={stat.label}
          >
            <b className="block text-[42px] leading-none font-bold text-primary">
              {stat.value}
            </b>
            <span className="mt-3 block border-t border-border pt-2.5 text-sm font-medium leading-snug text-muted-foreground">
              {stat.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}
