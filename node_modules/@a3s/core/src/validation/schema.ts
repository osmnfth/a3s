import { z } from 'zod';

export const signTypeSchema = z.enum(['room_sign', 'directional', 'corridor', 'multi_language']);

export const signageInputSchema = z.object({
  id: z.string().min(1),
  type: signTypeSchema,
  label: z.string().min(1),
  language: z.string().min(2),
  braille: z.boolean(),
  location: z.object({
    building: z.string().min(1),
    floor: z.number().int()
  }),
  style: z
    .object({
      importance: z.enum(['low', 'medium', 'high']).optional()
    })
    .optional(),
  secondaryLabels: z
    .array(
      z.object({
        language: z.string().min(2),
        label: z.string().min(1)
      })
    )
    .optional(),
  destinations: z
    .array(
      z.object({
        label: z.string().min(1),
        direction: z.string().min(1)
      })
    )
    .optional(),
  viewingDistanceMeters: z.number().positive().optional()
});

export type SignageInputSchema = z.infer<typeof signageInputSchema>;
