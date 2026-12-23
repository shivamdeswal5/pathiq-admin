import type { BillingCycle, PlanSlug } from '@/features/plans/plans.interface';

export interface ManualActivationRequest {
  labId: string;
  planSlug: PlanSlug;
  billingCycle: BillingCycle;
  utrNumber: string;
  notes?: string;
}

export interface ManualActivationResponse {
  success: boolean;
  paymentId: string;
  subscriptionId: string;
  invoiceNumber: string;
  planName: string;
  periodEnd: string;
}
