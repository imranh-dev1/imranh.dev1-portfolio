"use client"

import { useEffect, useState } from "react"
import { experiencesApi, type Experience } from "@/lib/api/experiences"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"

const empty = { company: "", role: "", employmentType: "", location: "", description: "", achievements: "", technologies: "", startDate: "", endDate: "", isCurrent: false, order: 0 }

export default function DashboardExperiencesPage() {
  const [items, setItems] = useState<Experience[]>([])
  const [form, setForm] = useState<any>(empty)
  const [editing, setEditing] = useState<string | null>(null)

  const load = () => experiencesApi.list().then(setItems).catch(() => toast.error("Failed to load experiences"))
  useEffect(() => { load() }, [])

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    const payload: any = {
      ...form,
      achievements: form.achievements.split("\n").map((s: string) => s.trim()).filter(Boolean),
      technologies: form.technologies.split(",").map((s: string) => s.trim()).filter(Boolean),
      order: Number(form.order) || 0,
      startDate: form.startDate ? new Date(form.startDate).toISOString() : undefined,
      endDate: form.endDate ? new Date(form.endDate).toISOString() : null,
    }
    try {
      if (editing) { await experiencesApi.update(editing, payload); toast.success("Experience updated") }
      else { await experiencesApi.create(payload); toast.success("Experience created") }
      setForm(empty); setEditing(null); load()
    } catch (err: any) { toast.error(err?.data?.message || "Save failed") }
  }

  const edit = (x: Experience) => {
    setEditing(x.id)
    setForm({ ...x, achievements: (x.achievements||[]).join("\n"), technologies: (x.technologies||[]).join(", "), startDate: x.startDate?.slice(0,10)||"", endDate: x.endDate?.slice(0,10)||"" })
  }
  const remove = async (id: string) => { if (!confirm("Delete this experience?")) return; await experiencesApi.remove(id); toast.success("Deleted"); load() }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Experience</h1>
      <form onSubmit={submit} className="rounded-2xl border border-primary/15 bg-card p-6 mb-8 space-y-3">
        <h2 className="font-semibold text-lg">{editing ? "Edit experience" : "Add experience"}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <input className="input" placeholder="Company" value={form.company} onChange={e=>setForm({...form,company:e.target.value})} required />
          <input className="input" placeholder="Role" value={form.role} onChange={e=>setForm({...form,role:e.target.value})} required />
          <input className="input" placeholder="Employment type" value={form.employmentType||""} onChange={e=>setForm({...form,employmentType:e.target.value})} />
          <input className="input" placeholder="Location" value={form.location||""} onChange={e=>setForm({...form,location:e.target.value})} />
          <input className="input" type="date" value={form.startDate||""} onChange={e=>setForm({...form,startDate:e.target.value})} required />
          <input className="input" type="date" value={form.endDate||""} onChange={e=>setForm({...form,endDate:e.target.value})} />
          <input className="input" type="number" placeholder="Order" value={form.order} onChange={e=>setForm({...form,order:e.target.value})} />
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={!!form.isCurrent} onChange={e=>setForm({...form,isCurrent:e.target.checked})} /> Current role</label>
        </div>
        <textarea className="input min-h-24" placeholder="Description" value={form.description} onChange={e=>setForm({...form,description:e.target.value})} required />
        <textarea className="input min-h-24" placeholder="Achievements (one per line)" value={form.achievements} onChange={e=>setForm({...form,achievements:e.target.value})} />
        <input className="input" placeholder="Technologies (comma separated)" value={form.technologies} onChange={e=>setForm({...form,technologies:e.target.value})} />
        <div className="flex gap-2"><Button type="submit">{editing ? "Update" : "Create"}</Button>{editing && <Button type="button" variant="secondary" onClick={()=>{setEditing(null);setForm(empty)}}>Cancel</Button>}</div>
      </form>
      <div className="space-y-2">
        {items.map((x) => (
          <div key={x.id} className="rounded-xl border border-border bg-card p-4 flex items-center justify-between gap-4">
            <div><p className="font-semibold">{x.role} @ {x.company}</p><p className="text-xs text-muted-foreground">{x.location} · {x.isCurrent ? "Current" : ""}</p></div>
            <div className="flex gap-2"><Button size="sm" variant="secondary" onClick={() => edit(x)}>Edit</Button><Button size="sm" variant="destructive" onClick={() => remove(x.id)}>Delete</Button></div>
          </div>
        ))}
      </div>
      <style jsx>{`.input{width:100%;border-radius:0.5rem;border:1px solid hsl(var(--border));background:hsl(var(--background));padding:0.5rem 0.75rem;outline:none}.input:focus{border-color:hsl(var(--primary));}`}</style>
    </div>
  )
}
