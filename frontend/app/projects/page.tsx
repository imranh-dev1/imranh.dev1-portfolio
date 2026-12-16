"use client"

import { useProjects } from "@/lib/hooks/use-projects"
import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function ProjectsPage() {
  const { data, isLoading, isError } = useProjects()
  const projects = data || []

  return (
    <main className="min-h-screen pt-28 pb-20">
      <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-0">
        <div className="mb-10 text-center">
          <p className="text-sm font-semibold tracking-[0.12em] text-primary uppercase mb-2">Portfolio</p>
          <h1 className="text-4xl md:text-5xl font-bold"><span className="text-primary">&lt; All </span>Projects /&gt;</h1>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">A full list of projects I have built.</p>
        </div>

        {isLoading && <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">{[1,2,3,4,5,6].map(i => <div key={i} className="h-[420px] animate-pulse rounded-[18px] border border-primary/10 bg-secondary" />)}</div>}
        {isError && <p className="text-center text-destructive">Failed to load projects.</p>}

        {!isLoading && !isError && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <div key={project.id} className="group rounded-[18px] border border-transparent bg-secondary p-6 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:border-primary">
                <div className="mb-4 h-48 overflow-hidden rounded-lg">
                  <Image src={project.imageUrl} alt={project.title} width={800} height={600} className="h-auto min-h-full w-full object-cover object-top transition-transform duration-[4000ms] ease-in-out group-hover:-translate-y-[70%]" />
                </div>
                <p className="mb-2 text-sm font-semibold text-muted-foreground">{project.category}</p>
                <h3 className="mb-2 text-xl font-semibold text-primary">{project.title}</h3>
                <p className="text-sm leading-6 text-muted-foreground">{(project.overview || "").slice(0, 160)}{(project.overview||"").length > 160 ? "..." : ""}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {(project.technologies || []).slice(0,4).map((t) => <span key={t} className="rounded-full border border-primary/30 px-3 py-[3px] text-xs text-primary">{t}</span>)}
                </div>
                <div className="mt-4 flex gap-2">
                  {project.liveUrl && <Button asChild size="sm" variant="secondary"><Link href={project.liveUrl} target="_blank">Live <ArrowUpRight size={14} /></Link></Button>}
                  {project.githubUrl && <Button asChild size="sm" variant="ghost"><Link href={project.githubUrl} target="_blank">GitHub</Link></Button>}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  )
}
