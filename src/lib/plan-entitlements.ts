import type { PlanEntitlements } from '@/features/plans/plans.interface';

type SwitchKey = Exclude<keyof PlanEntitlements, 'max_staff_members' | 'max_samples_per_month'>;

/** The switches of a plan, in the words the labs read (labOS-app, lib/plan-features). */
export const ENTITLEMENT_SWITCHES: readonly { key: SwitchKey; label: string }[] = [
  { key: 'barcode_generation', label: 'Barcode stickers' },
  { key: 'custom_letterhead_calibration', label: 'Printing on your own letterhead' },
  { key: 'whatsapp_sharing', label: 'Reports on WhatsApp' },
  { key: 'doctor_referral_ledger', label: 'Referring doctors and their accounts' },
  { key: 'sendout_reference_labs', label: 'Tests sent to other laboratories' },
  { key: 'pnl_analytics', label: 'Expenses and profit' },
  { key: 'home_collection_dispatch', label: 'Home collections' },
  { key: 'priority_support', label: 'Priority support' },
];
