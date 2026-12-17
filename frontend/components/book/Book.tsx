"use client"

import { useRef } from "react"
import { Leaf } from "@/components/book/Leaf"
import { Cover } from "@/components/book/faces/Cover"
import { ExperienceCard, type ExperienceView } from "@/components/book/faces/ExperienceCard"
import { Awards } from "@/components/book/faces/Awards"
import { TechStack } from "@/components/book/faces/TechStack"
import { ContactIntro } from "@/components/book/faces/ContactIntro"
import { useBookFlip } from "@/hooks/useBookFlip"
import { useExperiences } from "@/lib/hooks/use-experiences"
import { experienceData } from "@/lib/data/experience"

function formatPeriod(startDate?: string, endDate?: string | null, isCurrent?: boolean) {
  if (!startDate) return ""
  const fmt = (d: string) =>
    new Date(d).toLocaleString("en-US", {
      month: "short",
      day: "2-digit",
      year: "numeric",
      timeZone: "UTC",
    })
  const start = fmt(startDate)
  const end = isCurrent || !endDate ? "Present" : fmt(endDate)
  return `${start} – ${end}`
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
    company: e.company,
    employmentType: e.employmentType ?? undefined,
    location: e.location ?? undefined,
    companyLogo: e.companyLogo ?? undefined,
    description: e.description,
    achievements: e.achievements || [],
    technologies: e.technologies || [],
  }))

  const fallback: ExperienceView[] = experienceData.map((e) => ({
    id: String(e.id),
    period: e.period,
    title: e.title,
    company: e.company,
    employmentType: e.employmentType,
    location: e.location,
    description: e.description,
    achievements: e.achievements,
    technologies: e.technologies,
  }))

  const items = experiences.length ? experiences : fallback

  useBookFlip({
    sceneRef,
    bookRef,
    hintRef,
    refreshKey: `${data?.length ?? 0}-${items.length}`,
  })

  const pages: React.ReactNode[] = items.map((exp, i) => (
    <ExperienceCard
      key={exp.id}
      exp={exp}
      order={i + 1}
      total={items.length}
    />
  ))
  pages.push(<TechStack key="tech-stack" />)
  pages.push(<Awards key="awards" />)
  if (pages.length % 2 === 1) {
    pages.push(<ContactIntro key="ending-contact" />)
  }

  const leaves: { front: React.ReactNode; back: React.ReactNode }[] = []
  for (let i = 0; i < pages.length; i += 2) {
    leaves.push({ front: pages[i], back: pages[i + 1] })
  }

  return (
    <div
      className="scene relative grid h-screen place-items-center overflow-hidden rounded-[20px] [background-image:var(--scene-bg)] p-3 [perspective-origin:50%_45%] [perspective:2200px]"
      id="scene"
      ref={sceneRef}
    >
      <div
        className="book relative h-(--ph) w-[calc(var(--pw)*2)] rounded-[10px] bg-(--panel) shadow-[var(--book-shadow)] transform-3d"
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

      <p
        className="scene__hint absolute bottom-5.5 left-1/2 -translate-x-1/2 text-[.7rem] tracking-[.25em] text-muted-foreground uppercase [transition:opacity_.4s]"
        id="sceneHint"
        ref={hintRef}
      >
        scroll
      </p>
    </div>
  )
}
