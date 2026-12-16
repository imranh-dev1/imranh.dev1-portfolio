"use client"

import { useEffect, useState } from "react"
import { projectsApi } from "@/lib/api/projects"
import { skillsApi } from "@/lib/api/skills"
import { experiencesApi } from "@/lib/api/experiences"
import { messagesApi } from "@/lib/api/messages"

export default function DashboardPage() {
  const [stats, setStats] = useState({ projects: 0, skills: 0, experiences: 0, messages: 0 })

  useEffect(() => {
    Promise.all([
      projectsApi.listAll().catch(() => []),
      skillsApi.list().catch(() => []),
      experiencesApi.list().catch(() => []),
      messagesApi.list().catch(() => []),
    ]).then(([p, s, e, m]) => setStats({ projects: p.length, skills: s.length, experiences: e.length, messages: m.length }))
  }, [])

  const cards = [
    { label: "Projects", value: stats.projects },
    { label: "Skills", value: stats.skills },
    { label: "Experiences", value: stats.experiences },
    { label: "Messages", value: stats.messages },
  ]

  return (
    <div>
      <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
      <p className="text-muted-foreground mb-8">Manage your portfolio content.</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {cards.map((c) => (
          <div key={c.label} className="rounded-2xl border border-primary/15 bg-card p-6">
            <p className="text-sm text-muted-foreground">{c.label}</p>
            <p className="text-4xl font-bold text-primary mt-2">{c.value}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
