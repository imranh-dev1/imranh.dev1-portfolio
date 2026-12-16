"use client"

import { useEffect, useState } from "react"
import { projectsApi, type Project } from "@/lib/api/projects"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"

const empty = { title: "", slug: "", category: "Full Stack", overview: "", imageUrl: "", liveUrl: "", githubUrl: "", technologies: "", features: "", status: "PUBLISHED" as const, featured: true, order: 0 }

export default function DashboardProjectsPage() {
  const [items, setItems] = useState<Project[]>([])
  const [form, setForm] = useState<any>(empty)
  const [editing, setEditing] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const load = () => projectsApi.listAll().then(setItems).catch(() => toast.error("Failed to load projects"))
  useEffect(() => { load() }, [])

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    const payload: any = {
      ...form,
      technologies: form.technologies.split(",").map((s: string) => s.trim()).filter(Boolean),
      features: form.features.split("\n").map((s: string) => s.trim()).filter(Boolean),
      order: Number(form.order) || 0,
    }
    try {
      if (editing) { await projectsApi.update(editing, payload); toast.success("Project updated") }
      else { await projectsApi.create(payload); toast.success("Project created") }
      setForm(empty); setEditing(null); load()
    } catch (err: any) { toast.error(err?.data?.message || "Save failed") }
    finally { setLoading(false) }
  }

  const edit = (p: Project) => {
    setEditing(p.id)
    setForm({ ...p, technologies: (p.technologies || []).join(", "), features: (p.features || []).join("\n") })
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const remove = async (id: string) => {
    if (!confirm("Delete this project?")) return
    await projectsApi.remove(id); toast.success("Deleted"); load()
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Projects</h1>

      <form onSubmit={submit} className="rounded-2xl border border-primary/15 bg-card p-6 mb-8 space-y-3">
        <h2 className="font-semibold text-lg">{editing ? "Edit project" : "Add new project"}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <input className="input" placeholder="Title" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} required />
          <input className="input" placeholder="Slug" value={form.slug} onChange={e => setForm({ ...form, slug: e.target.value })} required />
          <input className="input" placeholder="Category" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} required />
          <input className="input" placeholder="Image URL (/images/projects/..)" value={form.imageUrl} onChange={e => setForm({ ...form, imageUrl: e.target.value })} required />
          <input className="input" placeholder="Live URL" value={form.liveUrl || ""} onChange={e => setForm({ ...form, liveUrl: e.target.value })} />
          <input className="input" placeholder="GitHub URL" value={form.githubUrl || ""} onChange={e => setForm({ ...form, githubUrl: e.target.value })} />
          <input className="input" placeholder="Order" type="number" value={form.order} onChange={e => setForm({ ...form, order: e.target.value })} />
          <select className="input" value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}>
            <option value="PUBLISHED">PUBLISHED</option>
            <option value="DRAFT">DRAFT</option>
            <option value="ARCHIVED">ARCHIVED</option>
          </select>
        </div>
        <textarea className="input min-h-24" placeholder="Overview" value={form.overview} onChange={e => setForm({ ...form, overview: e.target.value })} required />
        <input className="input" placeholder="Technologies (comma separated)" value={form.technologies} onChange={e => setForm({ ...form, technologies: e.target.value })} />
        <textarea className="input min-h-24" placeholder="Features (one per line)" value={form.features} onChange={e => setForm({ ...form, features: e.target.value })} />
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={!!form.featured} onChange={e => setForm({ ...form, featured: e.target.checked })} /> Featured</label>
        <div className="flex gap-2">
          <Button type="submit" disabled={loading}>{loading ? "Saving..." : editing ? "Update project" : "Create project"}</Button>
          {editing && <Button type="button" variant="secondary" onClick={() => { setEditing(null); setForm(empty) }}>Cancel</Button>}
        </div>
      </form>

      <div className="space-y-3">
        {items.map((p) => (
          <div key={p.id} className="rounded-xl border border-border bg-card p-4 flex items-center justify-between gap-4">
            <div className="min-w-0">
              <p className="font-semibold truncate">{p.title} <span className="text-xs text-muted-foreground">({p.status})</span></p>
              <p className="text-xs text-muted-foreground truncate">{p.category} · order {p.order}</p>
            </div>
            <div className="flex gap-2 shrink-0">
              <Button size="sm" variant="secondary" onClick={() => edit(p)}>Edit</Button>
              <Button size="sm" variant="destructive" onClick={() => remove(p.id)}>Delete</Button>
            </div>
          </div>
        ))}
        {items.length === 0 && <p className="text-muted-foreground">No projects yet.</p>}
      </div>

      <style jsx>{`
        .input { width: 100%; border-radius: 0.5rem; border: 1px solid hsl(var(--border)); background: hsl(var(--background)); padding: 0.5rem 0.75rem; outline: none; }
        .input:focus { border-color: hsl(var(--primary)); }
      `}</style>
    </div>
  )
}
