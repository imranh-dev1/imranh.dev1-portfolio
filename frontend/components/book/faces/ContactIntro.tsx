import { ArrowUpRight, Mail, Minus } from "lucide-react"

export function ContactIntro() {
  return (
    <section className="face face--contact-intro relative flex h-full w-full flex-col overflow-hidden bg-(--face-contact-intro) p-[clamp(24px,3.6vw,44px)]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -bottom-20 size-56 rounded-full bg-primary/10 blur-3xl"
      />

      <div className="flex items-center gap-1 text-sm font-semibold tracking-[0.12em] text-primary uppercase">
        <Minus size={20} strokeWidth={3} className="text-primary" />
        <span>Contact</span>
      </div>

      <h2 className="relative mt-5 text-[30px] leading-[1.15] font-bold text-white">
        Let&apos;s build something
        <br />
        <span className="text-primary">worth shipping.</span>
      </h2>

      <span className="relative mt-5 block h-px w-full bg-primary/30" />

      <p className="relative mt-5 text-sm leading-6 text-muted-foreground">
        I reply within a day. Use the contact form on the site, or reach out
        directly to discuss projects, roles, and collaborations.
      </p>

      <div className="relative mt-auto space-y-3">
        <div className="flex items-center gap-3 rounded-2xl border-[0.3px] border-primary/50 bg-background p-3">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-[10px] bg-primary/10 text-primary">
            <Mail className="size-5" />
          </span>
          <div className="min-w-0">
            <p className="text-xs font-medium text-muted-foreground">Email</p>
            <p className="truncate text-sm font-semibold text-white">
              imranh.dev1@gmail.com
            </p>
          </div>
          <ArrowUpRight className="ml-auto size-4 shrink-0 text-primary" />
        </div>

        <p className="text-center text-xs text-muted-foreground">
          Imran Hossain / Full Stack Developer
        </p>
      </div>
    </section>
  )
}
