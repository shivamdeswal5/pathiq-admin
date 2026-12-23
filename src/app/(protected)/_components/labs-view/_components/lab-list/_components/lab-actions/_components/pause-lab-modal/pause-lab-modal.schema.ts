import { z } from 'zod';

export const pauseLabSchema = z.object({
  reason: z.string().trim().max(250, 'Use at most 250 characters'),
});

export type PauseLabValues = z.infer<typeof pauseLabSchema>;
