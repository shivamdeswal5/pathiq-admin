'use client';

import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, useWatch } from 'react-hook-form';
import { FormError } from '@/components/form/form-error';
import { NumberField } from '@/components/form/number-field';
import { TextField } from '@/components/form/text-field';
import { Button } from '@/components/ui/button';
import { Modal } from '@/components/ui/modal';
import { useExtendTrial } from '@/features/tenants/extend-trial/use-extend-trial';
import { formatDate } from '@/lib/formatters';
import type { LabWindowProps } from '../../lab-actions.interface';
import { extendTrialSchema, type ExtendTrialValues } from './extend-trial-modal.schema';

const DAY_MS = 24 * 60 * 60 * 1000;

export function ExtendTrialModal({ lab, onClose, onDone }: LabWindowProps) {
  const [openedAt] = useState(() => Date.now());
  const extendTrial = useExtendTrial();
  const { control, handleSubmit } = useForm<ExtendTrialValues>({
    resolver: zodResolver(extendTrialSchema),
    defaultValues: { days: 14, reason: '' },
  });
  const days = useWatch({ control, name: 'days' });

  // As the backend counts: from the end of the trial, or from now when it has already ended.
  const countedFrom = Math.max(new Date(lab.trialEnd).getTime(), openedAt);
  const newEnd = extendTrialSchema.shape.days.safeParse(days).success ? formatDate(new Date(countedFrom + days * DAY_MS)) : null;

  const submit = handleSubmit(({ days: addedDays, reason }) =>
    extendTrial.mutate(
      { labId: lab.labId, days: addedDays, reason: reason || undefined },
      { onSuccess: ({ newTrialEnd }) => onDone(`The trial of ${lab.labName} now ends on ${formatDate(newTrialEnd)}.`) },
    ),
  );

  return (
    <Modal isOpen onClose={onClose} title="Extend the trial" description={lab.labName}>
      <form onSubmit={submit} noValidate className="space-y-4">
        <FormError title="The trial was not extended" error={extendTrial.error} />
        <NumberField
          name="days"
          control={control}
          label="Days to add"
          inputMode="numeric"
          min={1}
          max={365}
          hint={newEnd && `The trial will end on ${newEnd}.`}
          required
        />
        <TextField name="reason" control={control} label="Reason" hint="Kept in the server log only." />
        <div className="flex justify-end gap-2 pt-3 border-t border-border">
          <Button type="button" variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" disabled={extendTrial.isPending}>
            {extendTrial.isPending ? 'Saving…' : 'Extend trial'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
