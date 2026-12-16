"use client"

import { Code, Database, Minus } from "lucide-react"
import { MdBuild } from "react-icons/md"
import SkillCategories from "./SkillCategories"
import MarqueeSlider from "./MarqueeSlider"
import SectionHeader from "@/components/shared/SectionHeader/SectionHeader"
import { useSkills } from "@/lib/hooks/use-skills"
import { toSkillView, iconForSkill } from "./skill-icons"
import type { Skill } from "@/lib/api/skills"

function groupSkills(skills: Skill[]) {
  const frontend = skills.filter((s) => s.category === "FRONTEND").map(toSkillView)
  const backend = skills.filter((s) => ["BACKEND", "DATABASE"].includes(s.category)).map(toSkillView)
  const tools = skills.filter((s) => ["TOOLS", "DEVOPS", "OTHER", "SOFT_SKILLS"].includes(s.category)).map(toSkillView)
  return { frontend, backend, tools }
}

const defaultFrontend = ["React","Next.js","TypeScript","JavaScript","Tailwind CSS","Shadcn UI"]
const defaultBackend = ["Node.js","Express.js","MongoDB","PostgreSQL","Prisma","JWT"]
const defaultTools = ["Git","GitHub","Docker","Postman","Cloudinary","Figma"]
const defaultPercents: Record<string, number> = { React:95,"Next.js":90,TypeScript:92,JavaScript:95,"Tailwind CSS":95,"Shadcn UI":90,"Node.js":92,"Express.js":90,MongoDB:90,PostgreSQL:85,Prisma:88,JWT:92,Git:95,GitHub:95,Docker:80,Postman:95,Cloudinary:90,Figma:92 }

function fallback(names: string[]) {
  return names.map((name) => ({ name, icon: iconForSkill(name), percent: defaultPercents[name] ?? 85 }))
}

const SkillsSection = () => {
  const { data, isLoading, isError } = useSkills()
  const grouped = data?.length ? groupSkills(data) : null
  const useFallback = !grouped || (!grouped.frontend.length && !grouped.backend.length && !grouped.tools.length)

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
        {isError && <p className="mb-4 text-sm text-destructive">Could not load live skills; showing defaults.</p>}
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {isLoading ? (
          [1, 2, 3].map((i) => <div key={i} className="h-[420px] animate-pulse rounded-[20px] border border-primary/10 bg-card" />)
        ) : useFallback ? (
          <>
            <SkillCategories title="Frontend Development" skills={fallback(defaultFrontend)} icon={<Code size={22} />} />
            <SkillCategories title="Backend Development" skills={fallback(defaultBackend)} icon={<Database size={22} />} />
            <SkillCategories title="Tools & Technologies" skills={fallback(defaultTools)} icon={<MdBuild size={22} />} />
          </>
        ) : (
          <>
            <SkillCategories title="Frontend Development" skills={grouped!.frontend} icon={<Code size={22} />} />
            <SkillCategories title="Backend Development" skills={grouped!.backend} icon={<Database size={22} />} />
            <SkillCategories title="Tools & Technologies" skills={grouped!.tools} icon={<MdBuild size={22} />} />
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
