import { z } from 'zod';

const wholeNumber = (message: string) =>
  z.number({ required_error: message, invalid_type_error: message }).int('Use a whole number').min(0, 'Cannot be below 0');

export const editPlanSchema = z.object({
  name: z.string().trim().min(1, 'Enter a name').max(50, 'Use at most 50 characters'),
  description: z.string().trim().max(250, 'Use at most 250 characters'),
  monthlyPriceInr: wholeNumber('Enter the monthly price'),
  yearlyPriceInr: wholeNumber('Enter the yearly price'),
  maxStaff: wholeNumber('Enter a number').min(1, 'At least 1'),
  maxSamples: wholeNumber('Enter a number').min(1, 'At least 1'),
  switches: z.object({
    barcode_generation: z.boolean(),
    custom_letterhead_calibration: z.boolean(),
    whatsapp_sharing: z.boolean(),
    doctor_referral_ledger: z.boolean(),
    sendout_reference_labs: z.boolean(),
    pnl_analytics: z.boolean(),
    home_collection_dispatch: z.boolean(),
    priority_support: z.boolean(),
  }),
  isActive: z.boolean(),
  isPublic: z.boolean(),
});

export type EditPlanValues = z.infer<typeof editPlanSchema>;
