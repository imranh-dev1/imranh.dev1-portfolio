import { useMutation } from "@tanstack/react-query"
import { messagesApi, type ContactPayload } from "@/lib/api/messages"

export function useSendContactMessage() {
  return useMutation({
    mutationFn: (body: ContactPayload) => messagesApi.sendContact(body),
  })
}
