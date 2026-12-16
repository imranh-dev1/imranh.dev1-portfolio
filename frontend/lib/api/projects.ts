import { api, type ApiResponse } from "./client"

export type ProjectStat = { label: string; value: string }
export type ProjectStatus = "DRAFT" | "PUBLISHED" | "ARCHIVED"

export type Project = {
  id: string
  title: string
  slug: string
  category?: string | null
  subtitle?: string | null
  overview?: string | null
  description?: string | null
  imageUrl: string
  liveUrl?: string | null
  githubUrl?: string | null
  githubFront?: string | null
  githubBack?: string | null
  features: string[]
  technologies: string[]
  techStack?: string[]
  challenges?: string | null
  solution?: string | null
  stats?: ProjectStat[] | null
  featured: boolean
  status: ProjectStatus
  order: number
  createdAt: string
  updatedAt: string
}

export type CreateProjectPayload = Omit<Project, "id" | "createdAt" | "updatedAt"> & {
  techStack?: string[]
}

export const projectsApi = {
  listPublic: async () => (await api<ApiResponse<Project[]>>("/projects")).data,
  listAll: async () => (await api<ApiResponse<Project[]>>("/projects/admin")).data,
  get: async (id: string) => (await api<ApiResponse<Project>>(`/projects/${id}`)).data,
  create: async (body: Partial<CreateProjectPayload>) =>
    (await api<ApiResponse<Project>>("/projects", { method: "POST", body })).data,
  update: async (id: string, body: Partial<CreateProjectPayload>) =>
    (await api<ApiResponse<Project>>(`/projects/${id}`, { method: "PATCH", body })).data,
  remove: async (id: string) => api<ApiResponse<null>>(`/projects/${id}`, { method: "DELETE" }),
}
