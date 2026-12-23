import { z } from 'zod';
import { bankReferenceSchema } from '@/lib/bank-reference';
import { INDIAN_MOBILE_MESSAGE, toIndianMobile } from '@/lib/phone';

export const addLabSchema = z
  .object({
    labName: z.string().trim().min(2, 'Enter the name of the lab').max(120, 'Use at most 120 characters'),
    address: z.string().trim().min(2, 'Enter the address'),
    phoneNumber: z.string().refine((phone) => toIndianMobile(phone) !== null, INDIAN_MOBILE_MESSAGE),
    ownerFullName: z.string().trim().min(2, "Enter the owner's name"),
    ownerEmail: z.string().trim().toLowerCase().email('Enter a valid email address'),
    planSlug: z.enum(['STARTER', 'GROWTH', 'SCALE']),
    billingCycle: z.enum(['MONTHLY', 'YEARLY']),
    paymentStatus: z.enum(['TRIAL', 'PAID']),
    utrNumber: z.string().trim(),
  })
  .superRefine(({ paymentStatus, utrNumber }, context) => {
    if (paymentStatus !== 'PAID') return;
    const result = bankReferenceSchema.safeParse(utrNumber);
    if (!result.success) {
      context.addIssue({ code: 'custom', path: ['utrNumber'], message: result.error.issues[0].message });
    }
  });

export type AddLabValues = z.infer<typeof addLabSchema>;
