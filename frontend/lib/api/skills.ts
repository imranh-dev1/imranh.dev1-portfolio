import { api, type ApiResponse } from "./client"

export type SkillCategory =
  | "FRONTEND"
  | "BACKEND"
  | "DATABASE"
  | "DEVOPS"
  | "TOOLS"
  | "SOFT_SKILLS"
  | "OTHER"

export type Skill = {
  id: string
  name: string
  category: SkillCategory
  icon?: string | null
  proficiency?: number | null
  description?: string | null
  order: number
  featured: boolean
  createdAt: string
  updatedAt: string
}

export const skillsApi = {
  list: async () => (await api<ApiResponse<Skill[]>>("/skills")).data,
  create: async (body: Partial<Skill>) =>
    (await api<ApiResponse<Skill>>("/skills", { method: "POST", body })).data,
  update: async (id: string, body: Partial<Skill>) =>
    (await api<ApiResponse<Skill>>(`/skills/${id}`, { method: "PATCH", body })).data,
  remove: async (id: string) => api<ApiResponse<null>>(`/skills/${id}`, { method: "DELETE" }),
}
