import { z } from 'zod';

export const createMessageSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters.'),
  email: z.string().trim().email('Please enter a valid email address.'),
  subject: z.string().trim().optional().nullable(),
  message: z.string().trim().min(10, 'Message must be at least 10 characters.'),
});
export type CreateMessageInput = z.infer<typeof createMessageSchema>;

export const updateMessageStatusSchema = z.object({
  status: z.enum(['UNREAD', 'READ', 'REPLIED', 'ARCHIVED']),
});
