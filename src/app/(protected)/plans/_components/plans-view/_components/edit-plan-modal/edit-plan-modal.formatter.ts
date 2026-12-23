import type { DefaultValues } from 'react-hook-form';
import type { PlatformPlan } from '@/features/plans/plans.interface';
import type { UpdatePlanRequest } from '@/features/plans/update-plan/update-plan.interface';
import type { EditPlanValues } from './edit-plan-modal.schema';

export function toFormValues(plan: PlatformPlan): DefaultValues<EditPlanValues> {
  const { featureEntitlements: included } = plan;
  return {
    name: plan.name,
    description: plan.description ?? '',
    monthlyPriceInr: plan.monthlyPriceInr,
    yearlyPriceInr: plan.yearlyPriceInr,
    maxStaff: included.max_staff_members,
    maxSamples: included.max_samples_per_month,
    switches: {
      barcode_generation: Boolean(included.barcode_generation),
      custom_letterhead_calibration: Boolean(included.custom_letterhead_calibration),
      whatsapp_sharing: Boolean(included.whatsapp_sharing),
      doctor_referral_ledger: Boolean(included.doctor_referral_ledger),
      sendout_reference_labs: Boolean(included.sendout_reference_labs),
      pnl_analytics: Boolean(included.pnl_analytics),
      home_collection_dispatch: Boolean(included.home_collection_dispatch),
      priority_support: Boolean(included.priority_support),
    },
    isActive: plan.isActive,
    isPublic: plan.isPublic,
  };
}

export const toUpdatePlanRequest = (
  plan: PlatformPlan,
  { maxStaff, maxSamples, switches, ...values }: EditPlanValues,
): UpdatePlanRequest => ({
  planId: plan.id,
  ...values,
  // The backend replaces the whole set, so anything this form does not know is passed on unchanged.
  featureEntitlements: {
    ...plan.featureEntitlements,
    ...switches,
    max_staff_members: maxStaff,
    max_samples_per_month: maxSamples,
  },
});
