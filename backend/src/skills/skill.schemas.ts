import { z } from 'zod';

export const skillCategorySchema = z.enum([
  'FRONTEND',
  'BACKEND',
  'DATABASE',
  'DEVOPS',
  'TOOLS',
  'SOFT_SKILLS',
  'OTHER',
]);

export const createSkillSchema = z.object({
  name: z.string().trim().min(1),
  category: skillCategorySchema,
  icon: z.string().trim().optional().nullable(),
  proficiency: z.coerce.number().int().min(0).max(100).optional().nullable(),
  order: z.coerce.number().int().optional().default(0),
  featured: z.boolean().optional().default(false),
  description: z.string().trim().optional().nullable(),
});
export type CreateSkillInput = z.infer<typeof createSkillSchema>;
export const updateSkillSchema = createSkillSchema.partial();
export type UpdateSkillInput = z.infer<typeof updateSkillSchema>;
