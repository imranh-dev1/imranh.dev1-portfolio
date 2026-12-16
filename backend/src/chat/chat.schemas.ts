import { z } from "zod";

export const chatMessageSchema = z.object({
  sessionId: z.string().trim().min(1).max(200),
  message: z.string().trim().min(1).max(2000),
  visitorName: z.string().trim().optional().nullable(),
  visitorEmail: z.string().trim().email().optional().nullable(),
});
export type ChatMessageInput = z.infer<typeof chatMessageSchema>;

export const chatHistoryQuerySchema = z.object({
  sessionId: z.string().trim().min(1).max(200),
});
export type ChatHistoryQuery = z.infer<typeof chatHistoryQuerySchema>;
