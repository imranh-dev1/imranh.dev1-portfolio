"use client"

import { useEffect, useState } from "react"
import { skillsApi, type Skill } from "@/lib/api/skills"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"

const empty = { name: "", category: "FRONTEND" as const, proficiency: 80, order: 0, featured: false, description: "" }

export default function DashboardSkillsPage() {
  const [items, setItems] = useState<Skill[]>([])
  const [form, setForm] = useState<any>(empty)
  const [editing, setEditing] = useState<string | null>(null)

  const load = () => skillsApi.list().then(setItems).catch(() => toast.error("Failed to load skills"))
  useEffect(() => { load() }, [])

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    const payload = { ...form, proficiency: Number(form.proficiency), order: Number(form.order) }
    try {
      if (editing) { await skillsApi.update(editing, payload); toast.success("Skill updated") }
      else { await skillsApi.create(payload); toast.success("Skill created") }
      setForm(empty); setEditing(null); load()
    } catch (err: any) { toast.error(err?.data?.message || "Save failed") }
  }

  const edit = (s: Skill) => { setEditing(s.id); setForm({ name: s.name, category: s.category, proficiency: s.proficiency ?? 80, order: s.order, featured: s.featured, description: s.description ?? "" }) }
  const remove = async (id: string) => { if (!confirm("Delete this skill?")) return; await skillsApi.remove(id); toast.success("Deleted"); load() }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Skills</h1>
      <form onSubmit={submit} className="rounded-2xl border border-primary/15 bg-card p-6 mb-8 space-y-3">
        <h2 className="font-semibold text-lg">{editing ? "Edit skill" : "Add new skill"}</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <input className="input" placeholder="Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
          <select className="input" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>
            {["FRONTEND","BACKEND","DATABASE","DEVOPS","TOOLS","SOFT_SKILLS","OTHER"].map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          <input className="input" type="number" min={0} max={100} placeholder="Proficiency" value={form.proficiency} onChange={e => setForm({ ...form, proficiency: e.target.value })} />
          <input className="input" type="number" placeholder="Order" value={form.order} onChange={e => setForm({ ...form, order: e.target.value })} />
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={!!form.featured} onChange={e => setForm({ ...form, featured: e.target.checked })} /> Featured</label>
        </div>
        <textarea className="input min-h-24" placeholder="Description (shown in marquee slider cards), e.g. Writing maintainable, type-safe, and scalable applications using modern TypeScript." value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
        <div className="flex gap-2">
          <Button type="submit">{editing ? "Update" : "Create"} skill</Button>
          {editing && <Button type="button" variant="secondary" onClick={() => { setEditing(null); setForm(empty) }}>Cancel</Button>}
        </div>
      </form>
      <div className="space-y-2">
        {items.map((s) => (
          <div key={s.id} className="rounded-xl border border-border bg-card p-4 flex items-center justify-between gap-4">
            <div><p className="font-semibold">{s.name} <span className="text-xs text-muted-foreground">({s.category})</span></p><p className="text-xs text-muted-foreground">{s.proficiency}% · order {s.order}</p></div>
            <div className="flex gap-2"><Button size="sm" variant="secondary" onClick={() => edit(s)}>Edit</Button><Button size="sm" variant="destructive" onClick={() => remove(s.id)}>Delete</Button></div>
          </div>
        ))}
      </div>
      <style jsx>{`.input{width:100%;border-radius:0.5rem;border:1px solid hsl(var(--border));background:hsl(var(--background));padding:0.5rem 0.75rem;outline:none}.input:focus{border-color:hsl(var(--primary));}`}</style>
    </div>
  )
}
