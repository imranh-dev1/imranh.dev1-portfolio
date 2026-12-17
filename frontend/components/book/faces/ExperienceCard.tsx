import { BriefcaseBusiness, CalendarDays, MapPin, Minus } from "lucide-react"
import { iconForSkill } from "@/app/(public)/Skills/skill-icons"

export type ExperienceView = {
  id: string
  period: string
  title: string
  company: string
  employmentType?: string
  location?: string
  companyLogo?: string
  description: string
  achievements: string[]
  technologies: string[]
}

interface ExperienceCardProps {
  exp: ExperienceView
  order: number
  total: number
}

function companyInitials(company: string) {
  const words = company
    .split(/[\s,]+/)
    .filter((word) => word && !/^(the|and|it|bd|inc|ltd)$/i.test(word))
  return (
    words
      .slice(0, 2)
      .map((word) => word[0])
      .join("") || "CO"
  ).toUpperCase()
}

export function ExperienceCard({ exp, order, total }: ExperienceCardProps) {
  const page = `${String(order).padStart(2, "0")} / ${String(total).padStart(2, "0")}`

  return (
    <section
      className="face face--experience relative flex h-full w-full flex-col overflow-hidden bg-(--face-experience) p-[clamp(24px,3.6vw,44px)]"
      id={`experience-${exp.id}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-20 size-56 rounded-full bg-primary/10 blur-3xl"
      />

      <header className="relative shrink-0">
        <div className="flex items-center gap-1 text-sm font-semibold tracking-[0.12em] text-primary uppercase">
          <Minus size={20} strokeWidth={3} className="text-primary" />
          <span>{page} - Experience</span>
        </div>

        <h2 className="mt-3 text-[26px] leading-[1.15] font-bold text-white">
          {exp.title}
        </h2>

        <div className="mt-4 flex items-center gap-3">
          <div
            className="flex size-12 shrink-0 items-center justify-center rounded-xl border-[0.3px] border-primary/50 bg-primary/10 text-base font-bold text-primary [background-position:center] [background-size:cover]"
            style={
              exp.companyLogo
                ? { backgroundImage: `url(${exp.companyLogo})` }
                : undefined
            }
          >
            {exp.companyLogo ? "" : companyInitials(exp.company)}
          </div>

          <div className="min-w-0">
            <p className="truncate text-[18px] font-semibold text-primary">
              {exp.company}
            </p>
            <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm leading-6 text-muted-foreground">
              {exp.employmentType ? (
                <span className="inline-flex items-center gap-1.5">
                  <BriefcaseBusiness className="size-4 text-primary" />
                  {exp.employmentType}
                </span>
              ) : null}
              {exp.location ? (
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="size-4 text-primary" />
                  {exp.location}
                </span>
              ) : null}
            </div>
          </div>
        </div>

        <p className="mt-2 flex items-center gap-2 text-sm leading-6 text-muted-foreground">
          <CalendarDays className="size-4 text-primary" />
          {exp.period}
        </p>

        <span className="mt-5 block h-px w-full bg-primary/30" />
      </header>

      <div className="relative mt-5 flex-1 overflow-y-auto pr-2">
        <p className="text-sm leading-6 text-muted-foreground">
          {exp.description}
        </p>

        <div className="mt-5 flex items-center gap-1 text-sm font-semibold tracking-[0.12em] text-primary uppercase">
          <Minus size={16} strokeWidth={3} />
          <span>Key contributions</span>
        </div>

        {exp.achievements.length > 0 ? (
          <ul className="mt-3 space-y-2">
            {exp.achievements.map((achievement) => (
              <li
                className="flex gap-3 text-sm leading-6 text-muted-foreground"
                key={achievement}
              >
                <span className="mt-[11px] size-1.5 shrink-0 rounded-full bg-primary" />
                <span>{achievement}</span>
              </li>
            ))}
          </ul>
        ) : null}

        {exp.technologies.length > 0 ? (
          <>
            <div className="mt-5 flex items-center gap-1 text-sm font-semibold tracking-[0.12em] text-primary uppercase">
              <Minus size={16} strokeWidth={3} />
              <span>Tech stack</span>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {exp.technologies.map((tech) => (
                <span
                  className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/5 px-3 py-1 text-sm text-primary"
                  key={tech}
                >
                  <span className="inline-flex items-center text-base leading-none [&>svg]:size-4">
                    {iconForSkill(tech)}
                  </span>
                  {tech}
                </span>
              ))}
            </div>
          </>
        ) : null}
      </div>
    </section>
  )
}
