import { z } from 'zod';

const nullableText = z.string().trim().optional().nullable();
const stringArray = z.array(z.string().trim().min(1)).default([]);

export const projectStatsSchema = z.array(
  z.object({
    label: z.string().trim().min(1),
    value: z.string().trim().min(1),
  }),
);

export const createProjectSchema = z.object({
  title: z.string().trim().min(1).max(200),
  slug: z.string().trim().min(1).max(200),
  category: z.string().trim().min(1).max(200),
  overview: z.string().trim().min(1),
  description: nullableText,
  imageUrl: z.string().trim().min(1),
  liveUrl: nullableText,
  githubUrl: nullableText,
  githubFront: nullableText,
  githubBack: nullableText,
  features: stringArray,
  technologies: stringArray,
  challenges: nullableText,
  solution: nullableText,
  stats: projectStatsSchema.optional().nullable(),
  featured: z.boolean().optional(),
  status: z.enum(['DRAFT', 'PUBLISHED', 'ARCHIVED']).optional(),
  order: z.coerce.number().int().optional(),
});

export type CreateProjectInput = z.infer<typeof createProjectSchema>;
export const updateProjectSchema = createProjectSchema.partial();
export type UpdateProjectInput = z.infer<typeof updateProjectSchema>;
