import type { BillingCycle, PlanSlug } from '@/features/plans/plans.interface';

export type PaymentStatus = 'PENDING' | 'SUCCESS' | 'FAILED' | 'EXPIRED' | 'REFUNDED';

/** What was stored with the payment: the order, the lab's transfer details, and who approved it. */
export interface PaymentDetails {
  planSlug?: PlanSlug;
  billingCycle?: BillingCycle;
  utrNumber?: string;
  bankName?: string;
  notes?: string;
  submittedAt?: string;
  approvedBy?: string;
  approvedAt?: string;
  approvalNotes?: string | null;
}

export interface PlatformPayment {
  id: string;
  labId: string;
  provider: string;
  method: string | null;
  amountInr: number;
  currency: string;
  status: PaymentStatus;
  providerPaymentId: string | null;
  providerOrderId: string | null;
  /** The plan the lab is on today, which may differ from the one this payment was for (see details.planSlug). */
  planName: string | null;
  billingCycle: BillingCycle | null;
  createdAt: string;
  details: PaymentDetails;
}
