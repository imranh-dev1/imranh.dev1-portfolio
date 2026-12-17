import { ArrowDown, ArrowRight, MapPin, Minus } from "lucide-react"

export function Cover() {
  return (
    <section className="face face--cover relative flex h-full w-full flex-col overflow-hidden [background-image:var(--face-cover)] p-[clamp(24px,3.6vw,44px)]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -right-24 size-72 rounded-full border border-white/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -bottom-24 size-56 rounded-full bg-primary/20 blur-3xl"
      />

      <div className="relative flex items-center gap-1 text-sm font-semibold tracking-[0.12em] text-white uppercase">
        <Minus size={20} strokeWidth={3} className="text-primary" />
        <span>Experience</span>
        <ArrowRight className="ml-auto size-4" />
      </div>

      <div className="relative mt-auto">
        <p className="text-[18px] font-semibold text-primary">
          Full Stack Developer
        </p>

        <h1 className="mt-3 text-[clamp(2rem,5vw,2.75rem)] leading-[1.05] font-bold text-white">
          <span className="text-primary">IMRAN </span> HOSSAIN
        </h1>

        <p className="mt-4 text-sm leading-6 text-white/85">
          Full Stack Developer building sharp, motion-driven web products with
          clean code and production-ready interfaces.
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm leading-6 text-white/75">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="size-4" />
            Dhaka, Bangladesh
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="size-1.5 rounded-full bg-primary" />
            25K+ users shipped
          </span>
        </div>

        <div className="scroll-hint mt-6 inline-flex items-center gap-2.5 rounded-full border border-white/30 bg-white/10 px-4 py-1.5 text-sm font-semibold tracking-[0.12em] text-white uppercase">
          <span>Scroll to open</span>
          <ArrowDown className="size-4 animate-[bob_1.4s_ease-in-out_infinite] text-primary motion-reduce:animate-none" />
        </div>
      </div>
    </section>
  )
}
