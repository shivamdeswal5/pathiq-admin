import { z } from 'zod';

/** The reference a bank gives a transfer: 12 digits for UPI and IMPS, 16 or 22 characters for NEFT and RTGS. */
export const bankReferenceSchema = z
  .string()
  .trim()
  .regex(/^[a-zA-Z0-9_-]{6,35}$/, 'Enter the bank reference (UTR): 6 to 35 letters and digits, no spaces');
