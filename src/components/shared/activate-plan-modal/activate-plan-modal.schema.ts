import { z } from 'zod';
import { bankReferenceSchema } from '@/lib/bank-reference';

export const activatePlanSchema = z.object({
  planSlug: z.enum(['STARTER', 'GROWTH', 'SCALE']),
  billingCycle: z.enum(['MONTHLY', 'YEARLY']),
  utrNumber: bankReferenceSchema,
  notes: z.string().trim().max(250, 'Use at most 250 characters'),
  isMoneyReceived: z.literal(true, { errorMap: () => ({ message: 'Check your bank statement first' }) }),
});

export type ActivatePlanValues = z.input<typeof activatePlanSchema>;
