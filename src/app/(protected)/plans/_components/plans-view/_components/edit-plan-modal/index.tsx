'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { CheckboxField } from '@/components/form/checkbox-field';
import { FormError } from '@/components/form/form-error';
import { NumberField } from '@/components/form/number-field';
import { TextareaField } from '@/components/form/textarea-field';
import { TextField } from '@/components/form/text-field';
import { Button } from '@/components/ui/button';
import { Modal } from '@/components/ui/modal';
import type { PlatformPlan } from '@/features/plans/plans.interface';
import { useUpdatePlan } from '@/features/plans/update-plan/use-update-plan';
import { ENTITLEMENT_SWITCHES } from '@/lib/plan-entitlements';
import { toFormValues, toUpdatePlanRequest } from './edit-plan-modal.formatter';
import { editPlanSchema, type EditPlanValues } from './edit-plan-modal.schema';

interface EditPlanModalProps {
  plan: PlatformPlan;
  onClose: () => void;
  onDone: (message: string) => void;
}

export function EditPlanModal({ plan, onClose, onDone }: EditPlanModalProps) {
  const updatePlan = useUpdatePlan();
  const { control, handleSubmit } = useForm<EditPlanValues>({
    resolver: zodResolver(editPlanSchema),
    defaultValues: toFormValues(plan),
  });

  const submit = handleSubmit((values) =>
    updatePlan.mutate(toUpdatePlanRequest(plan, values), { onSuccess: (saved) => onDone(`${saved.name} is saved.`) }),
  );

  return (
    <Modal isOpen onClose={onClose} size="xl" title={`Edit ${plan.name}`}>
      <form onSubmit={submit} noValidate className="space-y-4">
        <FormError title="The plan was not saved" error={updatePlan.error} />
        <TextField name="name" control={control} label="Name" required />
        <TextareaField name="description" control={control} label="Description" rows={2} />
        <div className="grid sm:grid-cols-2 gap-4">
          <NumberField name="monthlyPriceInr" control={control} label="Price for a month (₹)" inputMode="numeric" required />
          <NumberField name="yearlyPriceInr" control={control} label="Price for a year (₹)" inputMode="numeric" required />
          <NumberField name="maxStaff" control={control} label="Staff" inputMode="numeric" required />
          <NumberField name="maxSamples" control={control} label="Samples a month" inputMode="numeric" required />
        </div>
        <p className="text-xs text-muted-foreground">
          A new price applies to the next payment. Features and limits change at once for labs already on this plan.
        </p>
        <fieldset className="grid sm:grid-cols-2 gap-3 pt-3 border-t border-border">
          <legend className="sr-only">What the plan includes</legend>
          {ENTITLEMENT_SWITCHES.map(({ key, label }) => (
            <CheckboxField key={key} name={`switches.${key}`} control={control} label={label} />
          ))}
        </fieldset>
        <div className="grid sm:grid-cols-2 gap-3 pt-3 border-t border-border">
          <CheckboxField name="isActive" control={control} label="Can be bought" />
          <CheckboxField name="isPublic" control={control} label="Shown to labs" />
        </div>
        <div className="flex justify-end gap-2 pt-3 border-t border-border">
          <Button type="button" variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" disabled={updatePlan.isPending}>
            {updatePlan.isPending ? 'Saving…' : 'Save plan'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
