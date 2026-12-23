import type { SubscriptionStatus } from '../tenants.interface';

export interface ToggleTenantStatusRequest {
  labId: string;
  status: 'ACTIVE' | 'SUSPENDED';
  reason?: string;
}

export interface ToggleTenantStatusResponse {
  success: boolean;
  labId: string;
  previousStatus: SubscriptionStatus;
  /** A lab that never paid resumes as TRIALING, not ACTIVE. */
  newStatus: SubscriptionStatus;
  updatedAt: string;
}
