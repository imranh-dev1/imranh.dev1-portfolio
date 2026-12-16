import { ofetch } from "ofetch"

const baseURL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api"

export const api = ofetch.create({
  baseURL,
  credentials: "include",
  headers: {
    "Content-Type": "application/json",
  },
})

export type ApiResponse<T> = {
  success: boolean
  data: T
  message?: string
  statusCode?: number
}
