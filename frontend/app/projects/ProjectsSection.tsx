"use client"

import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import { ArrowUpRight, Minus } from "lucide-react"
import { Button } from "@/components/ui/button"
import ProjectDetailsDialog from "@/components/projects/project-details-dialog"
import SectionHeader from "@/components/shared/SectionHeader/SectionHeader"
import { useProjects } from "@/lib/hooks/use-projects"
import type { Project } from "@/lib/api/projects"

export type ProjectView = {
  id: string
  title: string
  category: string
  image: string
  overview: string
  features: string[]
  technologies: string[]
  challenges: string
  solution: string
  stats: { label: string; value: string }[]
  live: string
  github: string
}

function toProjectView(p: Project): ProjectView {
  return {
    id: p.id,
    title: p.title,
    category: p.category || p.subtitle || "Project",
    image: p.imageUrl,
    overview: p.overview || p.description || "",
    features: p.features?.length ? p.features : [],
    technologies: p.technologies?.length ? p.technologies : p.techStack || [],
    challenges: p.challenges || "No challenge details provided.",
    solution: p.solution || "No solution details provided.",
    stats: p.stats?.length ? p.stats : [
      { label: "Status", value: p.status === "PUBLISHED" ? "Live" : p.status },
      { label: "Stack", value: String((p.technologies?.length || p.techStack?.length || 0)) + "+" },
    ],
    live: p.liveUrl || "#",
    github: p.githubUrl || p.githubFront || p.githubBack || "#",
  }
}

export default function ProjectsSection() {
  const { data, isLoading, isError } = useProjects()
  const [selectedProject, setSelectedProject] = useState<ProjectView | null>(null)
  const projects = (data || []).slice(0, 6).map(toProjectView)
  const total = (data || []).length

  return (
    <section id="projects" className="container mx-auto scroll-mt-24 py-24 px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-0">
      <div className="mx-auto mb-8 flex w-full flex-col items-center text-center">
        <div className="mb-3 flex items-center justify-center gap-1 text-sm font-semibold tracking-[0.12em] text-primary uppercase">
          <Minus size={20} strokeWidth={3} className="text-primary" />
          <span>Projects</span>
        </div>

        <div className="flex w-full justify-center">
          <SectionHeader>
            <span className="text-primary">&lt; My </span>
            Work /&gt;
          </SectionHeader>
        </div>

        <p className="mx-auto mt-4 max-w-2xl text-center leading-[1.9] text-muted-foreground">
          A selection of projects I have built, showcasing my experience,
          technical skills, and approach to solving real-world problems.
        </p>
      </div>

      {isLoading && (
        <div className="grid grid-cols-1 gap-6 px-6 sm:grid-cols-2 lg:grid-cols-3 lg:px-0">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-[420px] animate-pulse rounded-[18px] border border-primary/10 bg-secondary" />
          ))}
        </div>
      )}

      {isError && !isLoading && (
        <div className="py-10 text-center text-destructive">Failed to load projects. Please try again later.</div>
      )}

      {!isLoading && !isError && (
        <div className="grid grid-cols-1 gap-6 px-6 sm:grid-cols-2 lg:grid-cols-3 lg:px-0">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group rounded-[18px] border border-transparent bg-secondary p-6 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:border-primary hover:shadow-[0_10px_35px_rgba(19,187,255,.18)]"
            >
              <div className="mb-4 h-48 overflow-hidden rounded-lg shadow-md">
                <Image
                  src={project.image}
                  alt={project.title}
                  width={800}
                  height={600}
                  className="h-auto min-h-full w-full object-cover object-top transition-transform duration-[4000ms] ease-in-out group-hover:-translate-y-[70%]"
                />
              </div>

              <p className="mb-2 text-sm font-semibold text-muted-foreground">{project.category}</p>
              <h3 className="mb-2 text-xl font-semibold text-primary">{project.title}</h3>
              <p className="text-sm leading-6 text-muted-foreground">
                {project.overview.length > 180 ? `${project.overview.slice(0, 180)}...` : project.overview}
              </p>

              <div className="mx-auto flex flex-wrap justify-center gap-3 rounded-2xl p-4">
                {project.technologies.slice(0, 5).map((technology, index) => (
                  <span
                    key={`${technology}-${index}`}
                    className="rounded-full border border-primary/30 px-3 py-[3px] text-sm text-primary transition-all duration-200 hover:border-primary hover:bg-primary/10"
                  >
                    {technology}
                  </span>
                ))}
                {project.technologies.length > 5 && (
                  <span className="rounded-full border border-foreground/20 px-3 py-[3px] text-sm text-muted-foreground">
                    +{project.technologies.length - 5} more
                  </span>
                )}
              </div>
              <div className="flex items-center justify-center">
                <Button variant="secondary" className="uppercase" onClick={() => setSelectedProject(project)}>
                  View More / Details
                  <ArrowUpRight />
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}

      {!isLoading && !isError && projects.length === 0 && (
        <div className="py-10 text-center text-muted-foreground">No projects found.</div>
      )}

      <ProjectDetailsDialog
        project={selectedProject}
        open={!!selectedProject}
        onOpenChange={(open) => {
          if (!open) setSelectedProject(null)
        }}
      />

      {total > 6 && (
        <div className="mt-10 flex justify-center">
          <Button asChild variant="primary" className="uppercase tracking-wide">
            <Link href="/projects">View all projects <ArrowUpRight className="ml-1" /></Link>
          </Button>
        </div>
      )}
    </section>
  )
}
