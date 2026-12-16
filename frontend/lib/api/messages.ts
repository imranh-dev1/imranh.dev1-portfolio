import { api, type ApiResponse } from "./client"

export type ContactPayload = {
  name: string
  email: string
  subject?: string
  message: string
}

export type Message = ContactPayload & {
  id: string
  status: "UNREAD" | "READ" | "REPLIED" | "ARCHIVED"
  repliedAt?: string | null
  createdAt: string
  updatedAt: string
}

export const messagesApi = {
  sendContact: async (body: ContactPayload) =>
    api<ApiResponse<Message>>("/contact", { method: "POST", body }),
  list: async () => (await api<ApiResponse<Message[]>>("/messages")).data,
  remove: async (id: string) => api<ApiResponse<null>>(`/messages/${id}`, { method: "DELETE" }),
}
