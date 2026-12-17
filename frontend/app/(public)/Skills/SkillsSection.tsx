"use client"

import { useEffect } from "react"
import { Code, Database, Minus } from "lucide-react"
import { MdBuild } from "react-icons/md"
import SkillCategories from "./SkillCategories"
import MarqueeSlider from "./MarqueeSlider"
import SectionHeader from "@/components/shared/SectionHeader/SectionHeader"
import { useSkills } from "@/lib/hooks/use-skills"
import { refreshScrollTriggers } from "@/lib/scroll-trigger"
import { toSkillView } from "./skill-icons"
import type { Skill } from "@/lib/api/skills"

const marqueeOnlySkills = new Set(["frontend development", "tools & technologies", "tools and technologies"])

function groupSkills(skills: Skill[]) {
  const barSkills = skills.filter((s) => !marqueeOnlySkills.has(s.name.trim().toLowerCase()))
  const frontend = barSkills.filter((s) => s.category === "FRONTEND").map(toSkillView)
  const backend = barSkills.filter((s) => ["BACKEND", "DATABASE"].includes(s.category)).map(toSkillView)
  const tools = barSkills.filter((s) => ["TOOLS", "DEVOPS", "OTHER", "SOFT_SKILLS"].includes(s.category)).map(toSkillView)
  return { frontend, backend, tools }
}

const SkillsSection = () => {
  const { data, isLoading, isError } = useSkills()
  const grouped = groupSkills(data ?? [])

  useEffect(() => {
    if (!isLoading) refreshScrollTriggers()
  }, [data, isLoading])

  return (
    <section id="skills" className="container mx-auto scroll-mt-24 px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-0 pt-24">
      <div className="text-center">
        <div className="mb-2 flex items-center justify-center gap-1 text-sm font-semibold tracking-[0.12em] text-primary uppercase">
          <Minus size={20} strokeWidth={3} className="text-primary" />
          <span>Expertise</span>
        </div>
        <div className="flex justify-center">
          <SectionHeader className="text-center">
            <span className="text-primary">&lt; Skill </span>
            `s /&gt;
          </SectionHeader>
        </div>
        <p className="mx-auto mt-3 mb-8 max-w-3xl text-center leading-[1.9] text-muted-foreground">
          I specialize in building fast, responsive, and scalable web
          applications using modern frontend and backend technologies, with a
          strong focus on clean code, performance, and user experience.
        </p>
        {isError && <p className="mb-4 text-sm text-destructive">Could not load skills. Please try again later.</p>}
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {isLoading ? (
          [1, 2, 3].map((i) => <div key={i} className="h-[420px] animate-pulse rounded-[20px] border border-primary/10 bg-card" />)
        ) : (
          <>
            <SkillCategories title="Frontend Development" skills={grouped.frontend} icon={<Code size={22} />} />
            <SkillCategories title="Backend Development" skills={grouped.backend} icon={<Database size={22} />} />
            <SkillCategories title="Tools & Technologies" skills={grouped.tools} icon={<MdBuild size={22} />} />
          </>
        )}
      </div>

      <div className="pt-6">
        <MarqueeSlider skills={data} />
      </div>
    </section>
  )
}

export default SkillsSection
