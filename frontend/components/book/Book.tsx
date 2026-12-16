"use client"

import { useRef } from "react"
import { Leaf } from "@/components/book/Leaf"
import { Cover } from "@/components/book/faces/Cover"
import { ExperienceCard, type ExperienceView } from "@/components/book/faces/ExperienceCard"
import { Awards } from "@/components/book/faces/Awards"
import { ContactIntro } from "@/components/book/faces/ContactIntro"
import { useBookFlip } from "@/hooks/useBookFlip"
import { useExperiences } from "@/lib/hooks/use-experiences"
import { experienceData } from "@/lib/data/experience"

function formatPeriod(startDate?: string, endDate?: string | null, isCurrent?: boolean) {
  if (!startDate) return ""
  const fmt = (d: string) => new Date(d).toLocaleString("en-US", { month: "short", year: "numeric" })
  const start = fmt(startDate)
  const end = isCurrent || !endDate ? "Present" : fmt(endDate)
  return `${start} - ${end}`
}

export function Book() {
  const sceneRef = useRef<HTMLDivElement>(null)
  const bookRef = useRef<HTMLDivElement>(null)
  const hintRef = useRef<HTMLParagraphElement>(null)

  const { data } = useExperiences()

  const experiences: ExperienceView[] = (data && data.length ? data : []).map((e) => ({
    id: e.id,
    period: formatPeriod(e.startDate, e.endDate, e.isCurrent),
    title: e.role,
    company: [e.company, e.location].filter(Boolean).join(" • "),
    description: e.description,
    achievements: e.achievements || [],
    technologies: e.technologies || [],
  }))

  const fallback: ExperienceView[] = experienceData.map((e) => ({
    id: String(e.id),
    period: e.period,
    title: e.title,
    company: e.company,
    description: e.description,
    achievements: e.achievements,
    technologies: e.technologies,
  }))

  const items = experiences.length ? experiences : fallback

  useBookFlip({ sceneRef, bookRef, hintRef })

  const leaves: { front: React.ReactNode; back: React.ReactNode }[] = []
  for (let i = 0; i < items.length; i += 2) {
    const front = <ExperienceCard exp={items[i]} order={i + 1} total={items.length} />
    const next = items[i + 1]
    const back = next ? <ExperienceCard exp={next} order={i + 2} total={items.length} /> : <Awards />
    leaves.push({ front, back })
  }

  return (
    <div
      className="scene relative grid h-screen place-items-center overflow-hidden rounded-[20px] [background-image:var(--scene-bg)] p-3 [perspective-origin:50%_45%] [perspective:2200px]"
      id="scene"
      ref={sceneRef}
    >
      <div
        className="book relative h-(--ph) w-[calc(var(--pw)*2)] [transform:scale(var(--book-scale))_rotateX(4deg)] bg-(--panel) [filter:drop-shadow(var(--book-shadow))] transform-3d"
        id="book"
        ref={bookRef}
      >
        <div className="page page--left-base absolute top-0 left-0 h-full w-(--pw)">
          <Cover />
        </div>

        <div className="page page--right-base absolute top-0 left-(--pw) z-0 h-full w-(--pw)">
          <ContactIntro />
        </div>

        {leaves.map((leaf, i) => (
          <Leaf key={i} index={i} front={leaf.front} back={leaf.back} />
        ))}
      </div>

      <p className="scene__hint absolute bottom-5.5 left-1/2 -translate-x-1/2 text-[.7rem] tracking-[.25em] text-muted-foreground uppercase [transition:opacity_.4s]" id="sceneHint" ref={hintRef}>
        scroll
      </p>
    </div>
  )
}
