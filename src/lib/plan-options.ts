import type { SelectOption } from '@/components/form/select-field/select-field.interface';
import type { BillingCycle, PlatformPlan } from '@/features/plans/plans.interface';
import { formatRupees } from './formatters';

export const BILLING_CYCLE_OPTIONS: readonly SelectOption[] = [
  { value: 'MONTHLY', label: 'Every month' },
  { value: 'YEARLY', label: 'Every year' },
];

export const priceOf = (plan: PlatformPlan, cycle: BillingCycle): number =>
  cycle === 'YEARLY' ? plan.yearlyPriceInr : plan.monthlyPriceInr;

/** Plans that can be bought, with the price they really have now. */
export const toPlanOptions = (plans: PlatformPlan[], cycle: BillingCycle): SelectOption[] =>
  plans.filter((plan) => plan.isActive).map((plan) => ({ value: plan.slug, label: `${plan.name} (${formatRupees(priceOf(plan, cycle))})` }));
