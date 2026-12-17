import { Minus, Sparkles } from "lucide-react"
import { iconForSkill } from "@/app/(public)/Skills/skill-icons"

const techStack = [
  "React",
  "Next.js",
  "JavaScript",
  "Tailwind CSS",
  "Material UI",
  "REST API",
  "Cloudinary",
  "Git",
  "GitHub",
]

export function TechStack() {
  return (
    <section
      className="face face--tech-stack relative flex h-full w-full flex-col overflow-hidden bg-(--face-experience) p-[clamp(24px,3.6vw,44px)]"
      id="tech-stack"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 size-64 rounded-full bg-primary/10 blur-3xl"
      />

      <header className="relative shrink-0">
        <div className="flex items-center gap-1 text-sm font-semibold tracking-[0.12em] text-primary uppercase">
          <Minus size={20} strokeWidth={3} className="text-primary" />
          <span>Tech stack</span>
        </div>
        <h2 className="mt-3 text-[30px] leading-[1.15] font-bold text-white">
          Tools I work with
        </h2>
        <span className="mt-5 block h-px w-full bg-primary/30" />
      </header>

      <p className="relative mt-5 shrink-0 text-sm leading-6 text-muted-foreground">
        A focused, production-ready stack for building fast interfaces and the
        APIs behind them.
      </p>

      <div className="relative mt-5 grid flex-1 grid-cols-2 content-start gap-3 overflow-y-auto pr-2 sm:grid-cols-3">
        {techStack.map((tech) => (
          <div
            className="flex min-h-22 flex-col justify-center gap-3 rounded-2xl border-[0.3px] border-primary/40 bg-background p-4 shadow-[var(--card-shadow)] transition-colors hover:border-primary"
            key={tech}
          >
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-2xl leading-none [&>svg]:size-6">
              {iconForSkill(tech)}
            </span>
            <span className="text-sm font-semibold leading-snug text-white">
              {tech}
            </span>
          </div>
        ))}
      </div>

      <div className="relative mt-4 flex shrink-0 items-center gap-2 text-xs text-muted-foreground">
        <Sparkles className="size-4 text-primary" />
        <span>Continuously learning &amp; shipping</span>
      </div>
    </section>
  )
}
