import { z } from 'zod';

export const extendTrialSchema = z.object({
  days: z
    .number({ required_error: 'Enter the number of days', invalid_type_error: 'Enter the number of days' })
    .int('Use whole days')
    .min(1, 'At least 1 day')
    .max(365, 'At most 365 days'),
  reason: z.string().trim().max(250, 'Use at most 250 characters'),
});

export type ExtendTrialValues = z.infer<typeof extendTrialSchema>;
