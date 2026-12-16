import { api, type ApiResponse } from "./client"

export type AdminUser = { id: string; name: string; email: string; role: string }

export const authApi = {
  login: async (body: { email: string; password: string }) =>
    api<ApiResponse<AdminUser>>("/auth/login", { method: "POST", body }),
  logout: async () => api<ApiResponse<null>>("/auth/logout", { method: "POST" }),
  me: async () => (await api<ApiResponse<AdminUser>>("/auth/me")).data,
  changePassword: async (body: { currentPassword: string; newPassword: string }) =>
    api<ApiResponse<null>>("/auth/change-password", { method: "POST", body }),
}
