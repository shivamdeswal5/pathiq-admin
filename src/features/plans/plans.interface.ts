export type PlanSlug = 'STARTER' | 'GROWTH' | 'SCALE';
export type BillingCycle = 'MONTHLY' | 'YEARLY';

/** What a plan includes. The keys are the ones stored with the plan (labOS-service, seed-default-platform-plans). */
export interface PlanEntitlements {
  max_staff_members?: number;
  max_samples_per_month?: number;
  barcode_generation?: boolean;
  custom_letterhead_calibration?: boolean;
  whatsapp_sharing?: boolean;
  doctor_referral_ledger?: boolean;
  sendout_reference_labs?: boolean;
  pnl_analytics?: boolean;
  home_collection_dispatch?: boolean;
  priority_support?: boolean;
}

export interface PlatformPlan {
  id: string;
  slug: PlanSlug;
  name: string;
  description: string | null;
  monthlyPriceInr: number;
  yearlyPriceInr: number;
  featureEntitlements: PlanEntitlements;
  isActive: boolean;
  isPublic: boolean;
  createdAt: string;
}
