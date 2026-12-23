'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, useWatch } from 'react-hook-form';
import { FormError } from '@/components/form/form-error';
import { TextField } from '@/components/form/text-field';
import { Button } from '@/components/ui/button';
import { Modal } from '@/components/ui/modal';
import { usePurgeTestData } from '@/features/tenants/purge-test-data/use-purge-test-data';
import type { LabWindowProps } from '../../lab-actions.interface';
import { purgeDataSchema, type PurgeDataValues } from './purge-data-modal.schema';

/** Empties a lab before it starts real work. The server cannot tell test records from real ones, so all of them go. */
export function PurgeDataModal({ lab, onClose, onDone }: LabWindowProps) {
  const purge = usePurgeTestData();
  const { control, handleSubmit } = useForm<PurgeDataValues>({
    resolver: zodResolver(purgeDataSchema(lab.labName)),
    defaultValues: { typedName: '' },
  });
  const typedName = useWatch({ control, name: 'typedName' });

  const submit = handleSubmit(() =>
    purge.mutate(lab.labId, {
      onSuccess: ({ deletedCounts: { patients, reports, invoices, collections } }) =>
        onDone(
          `Deleted from ${lab.labName}: ${patients} patients, ${reports} reports, ${invoices} bills and ${collections} home collections.`,
        ),
    }),
  );

  return (
    <Modal isOpen onClose={onClose} size="lg" title="Delete all patients and reports" description={lab.labName}>
      <form onSubmit={submit} noValidate className="space-y-4">
        <FormError title="Nothing was deleted" error={purge.error} />
        {lab.status === 'ACTIVE' && (
          <p role="alert" className="p-3 rounded-lg bg-destructive/10 text-sm font-semibold text-destructive">
            This lab is paying. Its records are most likely real patients.
          </p>
        )}
        <div className="space-y-2 text-sm">
          <p>
            <strong>Deleted for good:</strong> every patient, report, result, bill, home collection and sent message of this lab,
            real or test. This cannot be undone.
          </p>
          <p>
            <strong>Kept:</strong> tests and prices, staff accounts, lab details, referring doctors and expenses.
          </p>
        </div>
        <TextField name="typedName" control={control} label={`Type “${lab.labName}” to confirm`} autoComplete="off" />
        <div className="flex justify-end gap-2 pt-3 border-t border-border">
          <Button type="button" variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="destructive" disabled={purge.isPending || typedName.trim() !== lab.labName.trim()}>
            {purge.isPending ? 'Deleting…' : 'Delete for good'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
