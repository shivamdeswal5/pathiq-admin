import { z } from 'zod';

export const purgeDataSchema = (labName: string) =>
  z.object({
    typedName: z.string().refine((name) => name.trim() === labName.trim(), 'Type the name exactly as shown'),
  });

export interface PurgeDataValues {
  typedName: string;
}
