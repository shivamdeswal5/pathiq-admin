'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, useWatch } from 'react-hook-form';
import { CheckboxField } from '@/components/form/checkbox-field';
import { FormError } from '@/components/form/form-error';
import { SelectField } from '@/components/form/select-field';
import { TextareaField } from '@/components/form/textarea-field';
import { TextField } from '@/components/form/text-field';
import { QueryErrorState } from '@/components/shared/query-error-state';
import { Button } from '@/components/ui/button';
import { Modal } from '@/components/ui/modal';
import { useManualActivation } from '@/features/payments/manual-activation/use-manual-activation';
import { useGetPlans } from '@/features/plans/get-plans/use-get-plans';
import { formatDate, formatRupees } from '@/lib/formatters';
import { BILLING_CYCLE_OPTIONS, priceOf, toPlanOptions } from '@/lib/plan-options';
import type { ActivatePlanModalProps } from './activate-plan-modal.interface';
import { activatePlanSchema, type ActivatePlanValues } from './activate-plan-modal.schema';

/** Starts a plan the lab paid for by bank transfer, after someone has seen the money on the bank statement. */
export function ActivatePlanModal({
  labId,
  labName,
  planSlug,
  billingCycle,
  submittedTransfer,
  onClose,
  onDone,
}: ActivatePlanModalProps) {
  const plans = useGetPlans();
  const activation = useManualActivation();
  const { control, handleSubmit } = useForm<ActivatePlanValues>({
    resolver: zodResolver(activatePlanSchema),
    defaultValues: {
      planSlug: submittedTransfer?.planSlug ?? planSlug,
      billingCycle: submittedTransfer?.billingCycle ?? billingCycle,
      utrNumber: submittedTransfer?.utrNumber ?? '',
      notes: '',
      isMoneyReceived: undefined,
    },
  });
  const [chosenSlug, chosenCycle] = useWatch({ control, name: ['planSlug', 'billingCycle'] });

  const chosenPlan = plans.data?.find((plan) => plan.slug === chosenSlug);
  const isAsOrdered = submittedTransfer?.planSlug === chosenSlug && submittedTransfer.billingCycle === chosenCycle;
  const amount = isAsOrdered ? submittedTransfer.amountInr : chosenPlan && priceOf(chosenPlan, chosenCycle);

  const submit = handleSubmit((values) =>
    activation.mutate(
      {
        labId,
        planSlug: values.planSlug,
        billingCycle: values.billingCycle,
        utrNumber: values.utrNumber.trim(),
        notes: values.notes.trim() || undefined,
      },
      {
        onSuccess: ({ planName, periodEnd, invoiceNumber }) =>
          onDone(`${labName} is on ${planName}, paid until ${formatDate(periodEnd)}. Invoice ${invoiceNumber}.`),
      },
    ),
  );

  return (
    <Modal isOpen onClose={onClose} size="lg" title="Start a plan paid by bank transfer" description={labName}>
      {plans.error ? (
        <QueryErrorState title="Plans could not be loaded" error={plans.error} onRetry={plans.refetch} isRetrying={plans.isFetching} />
      ) : (
        <form onSubmit={submit} noValidate className="space-y-4">
          <FormError title="The plan was not started" error={activation.error} />
          <div className="grid sm:grid-cols-2 gap-4">
            <SelectField name="planSlug" control={control} label="Plan" options={toPlanOptions(plans.data ?? [], chosenCycle)} />
            <SelectField name="billingCycle" control={control} label="Paid for" options={BILLING_CYCLE_OPTIONS} />
          </div>
          <TextField
            name="utrNumber"
            control={control}
            label="Bank reference (UTR)"
            readOnly={Boolean(submittedTransfer)}
            hint={submittedTransfer ? 'Sent by the lab.' : 'Each reference can be used once.'}
            inputClassName="font-mono"
            required
          />
          <TextareaField name="notes" control={control} label="Note for yourself" rows={2} />
          <CheckboxField
            name="isMoneyReceived"
            control={control}
            label={amount === undefined ? 'The money is in our account' : `${formatRupees(amount)} is in our account`}
            description="Look for this reference and amount on the bank statement. An invoice is created right away."
          />
          <div className="flex justify-end gap-2 pt-3 border-t border-border">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" disabled={activation.isPending || amount === undefined}>
              {activation.isPending ? 'Starting…' : 'Start plan'}
            </Button>
          </div>
        </form>
      )}
    </Modal>
  );
}
