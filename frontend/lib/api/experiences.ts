import { api, type ApiResponse } from "./client"

export type Experience = {
  id: string
  company: string
  role: string
  employmentType?: string | null
  location?: string | null
  companyLogo?: string | null
  description: string
  achievements: string[]
  technologies: string[]
  startDate: string
  endDate?: string | null
  isCurrent: boolean
  order: number
  createdAt: string
  updatedAt: string
}

export const experiencesApi = {
  list: async () => (await api<ApiResponse<Experience[]>>("/experiences")).data,
  create: async (body: Partial<Experience>) =>
    (await api<ApiResponse<Experience>>("/experiences", { method: "POST", body })).data,
  update: async (id: string, body: Partial<Experience>) =>
    (await api<ApiResponse<Experience>>(`/experiences/${id}`, { method: "PATCH", body })).data,
  remove: async (id: string) => api<ApiResponse<null>>(`/experiences/${id}`, { method: "DELETE" }),
}
