import { z } from 'zod';

export const createExperienceSchema = z.object({
  company: z.string().trim().min(1),
  role: z.string().trim().min(1),
  employmentType: z.string().trim().optional().nullable(),
  location: z.string().trim().optional().nullable(),
  companyLogo: z.string().trim().optional().nullable(),
  description: z.string().trim().min(1),
  achievements: z.array(z.string().trim().min(1)).default([]),
  technologies: z.array(z.string().trim().min(1)).default([]),
  startDate: z.coerce.date(),
  endDate: z.coerce.date().optional().nullable(),
  isCurrent: z.boolean().optional().default(false),
  order: z.coerce.number().int().optional().default(0),
});
export type CreateExperienceInput = z.infer<typeof createExperienceSchema>;
export const updateExperienceSchema = createExperienceSchema.partial();
export type UpdateExperienceInput = z.infer<typeof updateExperienceSchema>;
