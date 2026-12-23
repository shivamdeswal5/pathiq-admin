import type { BillingCycle, PlanSlug } from '@/features/plans/plans.interface';
import type { SubscriptionStatus } from '../tenants.interface';

export interface CreateTenantRequest {
  labName: string;
  city: string;
  phoneNumber: string;
  ownerFullName: string;
  ownerEmail: string;
  planSlug: PlanSlug;
  billingCycle: BillingCycle;
  paymentStatus: 'TRIAL' | 'PAID';
  utrNumber?: string;
  notes?: string;
}

export interface CreateTenantResponse {
  success: boolean;
  labId: string;
  labName: string;
  ownerEmail: string;
  /** Single-use link with which the owner chooses their own password. */
  inviteLink: string;
  planSlug: PlanSlug;
  status: SubscriptionStatus;
  invoiceNumber?: string;
}
