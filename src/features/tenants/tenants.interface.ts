import type { BillingCycle, PlanSlug } from '@/features/plans/plans.interface';

export type SubscriptionStatus = 'TRIALING' | 'ACTIVE' | 'GRACE_PERIOD' | 'LOCKED' | 'SUSPENDED' | 'CANCELED';

/** A lab and its plan. */
export interface Tenant {
  labId: string;
  labName: string;
  /** The whole address as the lab entered it; the backend field is called city. */
  city: string;
  phone: string;
  /** Null when the lab has no owner: a data problem to fix, not a name to invent. */
  ownerName: string | null;
  ownerEmail: string | null;
  planSlug: PlanSlug;
  planName: string;
  status: SubscriptionStatus;
  billingCycle: BillingCycle;
  trialStart: string;
  trialEnd: string;
  currentPeriodEnd: string | null;
  daysRemaining: number;
  createdAt: string;
}
