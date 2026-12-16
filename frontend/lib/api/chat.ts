import { api, type ApiResponse } from "./client"

export type ChatRole = "user" | "assistant"
export type ChatMode = "ai" | "database"

export type ChatLink = {
  label: string
  href: string
  external?: boolean
}

export type ChatMsg = {
  role: ChatRole
  content: string
  at: string
  links?: ChatLink[]
  mode?: ChatMode
  notice?: string
  error?: boolean
}

export type ChatSendResponse = {
  reply: string
  messages: ChatMsg[]
  mode: ChatMode
  links: ChatLink[]
  notice?: string
}

export type ChatSendBody = {
  sessionId: string
  message: string
  visitorName?: string
  visitorEmail?: string
}

export const chatApi = {
  send: async (body: ChatSendBody) =>
    (await api<ApiResponse<ChatSendResponse>>("/chat", { method: "POST", body })).data,
  history: async (sessionId: string) =>
    (await api<ApiResponse<ChatMsg[]>>(`/chat/history?sessionId=${encodeURIComponent(sessionId)}`)).data,
}
