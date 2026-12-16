import { api, type ApiResponse } from "./client"

export type SiteStat = { value: string; label: string }

export const contentApi = {
  stats: async () => (await api<ApiResponse<SiteStat[]>>("/content/stats")).data,
}
