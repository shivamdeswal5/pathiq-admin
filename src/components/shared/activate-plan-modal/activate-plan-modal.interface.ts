import type { BillingCycle, PlanSlug } from '@/features/plans/plans.interface';

/** A transfer the lab reported itself, waiting to be checked against the bank statement. */
export interface SubmittedTransfer {
  utrNumber: string;
  planSlug: PlanSlug;
  billingCycle: BillingCycle;
  amountInr: number;
}

export interface ActivatePlanModalProps {
  labId: string;
  labName: string;
  /** Chosen at first when there is no submitted transfer. */
  planSlug: PlanSlug;
  billingCycle: BillingCycle;
  submittedTransfer?: SubmittedTransfer;
  onClose: () => void;
  onDone: (message: string) => void;
}
