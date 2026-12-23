import type { SubscriptionStatus } from '../tenants.interface';

export interface ExtendTrialRequest {
  labId: string;
  days: number;
  reason?: string;
}

export interface ExtendTrialResponse {
  success: boolean;
  labId: string;
  previousTrialEnd: string;
  newTrialEnd: string;
  daysAdded: number;
  status: SubscriptionStatus;
}
