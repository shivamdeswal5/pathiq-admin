import type { PlanEntitlements } from '../plans.interface';

export interface UpdatePlanRequest {
  planId: string;
  name: string;
  description: string;
  monthlyPriceInr: number;
  yearlyPriceInr: number;
  featureEntitlements: PlanEntitlements;
  isActive: boolean;
  isPublic: boolean;
}
