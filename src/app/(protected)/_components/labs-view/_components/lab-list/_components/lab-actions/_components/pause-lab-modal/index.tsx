'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { FormError } from '@/components/form/form-error';
import { TextField } from '@/components/form/text-field';
import { Button } from '@/components/ui/button';
import { Modal } from '@/components/ui/modal';
import { useToggleTenantStatus } from '@/features/tenants/toggle-tenant-status/use-toggle-tenant-status';
import type { LabWindowProps } from '../../lab-actions.interface';
import { pauseLabSchema, type PauseLabValues } from './pause-lab-modal.schema';

/** Pauses a lab, or lets a paused one work again. */
export function PauseLabModal({ lab, onClose, onDone }: LabWindowProps) {
  const toggleStatus = useToggleTenantStatus();
  const { control, handleSubmit } = useForm<PauseLabValues>({
    resolver: zodResolver(pauseLabSchema),
    defaultValues: { reason: '' },
  });
  const isPaused = lab.status === 'SUSPENDED';

  const submit = handleSubmit(({ reason }) =>
    toggleStatus.mutate(
      { labId: lab.labId, status: isPaused ? 'ACTIVE' : 'SUSPENDED', reason: reason || undefined },
      { onSuccess: () => onDone(isPaused ? `${lab.labName} can register samples again.` : `${lab.labName} is paused.`) },
    ),
  );

  return (
    <Modal isOpen onClose={onClose} title={isPaused ? 'Resume this lab' : 'Pause this lab'} description={lab.labName}>
      <form onSubmit={submit} noValidate className="space-y-4">
        <FormError title="Nothing was changed" error={toggleStatus.error} />
        <p className="text-sm">
          {isPaused
            ? 'The lab can register new samples again, on the plan or trial it had.'
            : 'The lab can no longer register new samples. Its staff can still sign in, finish, print and send existing reports.'}
        </p>
        <TextField name="reason" control={control} label="Reason" hint="Kept in the server log only." />
        <div className="flex justify-end gap-2 pt-3 border-t border-border">
          <Button type="button" variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant={isPaused ? 'default' : 'destructive'} disabled={toggleStatus.isPending}>
            {toggleStatus.isPending ? 'Saving…' : isPaused ? 'Resume lab' : 'Pause lab'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
