import type { PlatformPayment } from '@/features/payments/payments.interface';

/** A bank transfer the lab reported, not yet checked. Other pending payments are online orders nobody finished. */
export const isTransferToCheck = ({ status, details }: PlatformPayment): boolean =>
  status === 'PENDING' && Boolean(details.utrNumber);
