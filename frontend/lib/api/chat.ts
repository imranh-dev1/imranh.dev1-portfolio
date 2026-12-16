import { api, type ApiResponse } from "./client"

export type ChatMsg = { role: "user" | "assistant"; content: string; at: string }

export const chatApi = {
  send: async (body: { sessionId: string; message: string; visitorName?: string; visitorEmail?: string }) =>
    (await api<ApiResponse<{ reply: string; messages: ChatMsg[] }>>("/chat", { method: "POST", body })).data,
  history: async (sessionId: string) =>
    (await api<ApiResponse<ChatMsg[]>>(`/chat/history?sessionId=${encodeURIComponent(sessionId)}`)).data,
}
