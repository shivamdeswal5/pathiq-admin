'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, useWatch } from 'react-hook-form';
import { FormError } from '@/components/form/form-error';
import { RadioCardField } from '@/components/form/radio-card-field';
import { SelectField } from '@/components/form/select-field';
import { TextField } from '@/components/form/text-field';
import { QueryErrorState } from '@/components/shared/query-error-state';
import { Button } from '@/components/ui/button';
import { Modal } from '@/components/ui/modal';
import { useGetPlans } from '@/features/plans/get-plans/use-get-plans';
import { useCreateTenant } from '@/features/tenants/create-tenant/use-create-tenant';
import { BILLING_CYCLE_OPTIONS, toPlanOptions } from '@/lib/plan-options';
import { OwnerLinkPanel } from '../owner-link-panel';
import { toCreateTenantRequest } from './add-lab-modal.formatter';
import { addLabSchema, type AddLabValues } from './add-lab-modal.schema';

const PAYMENT_OPTIONS = [
  { value: 'TRIAL', label: 'Free trial', description: '14 days, nothing to pay now' },
  { value: 'PAID', label: 'Already paid', description: 'The transfer is on our bank statement; an invoice is created' },
];

interface AddLabModalProps {
  onClose: () => void;
}

/** Sets up a lab for its owner, then shows the link with which the owner chooses their password. */
export function AddLabModal({ onClose }: AddLabModalProps) {
  const plans = useGetPlans();
  const createTenant = useCreateTenant();
  const { control, handleSubmit } = useForm<AddLabValues>({
    resolver: zodResolver(addLabSchema),
    defaultValues: {
      labName: '',
      address: '',
      phoneNumber: '',
      ownerFullName: '',
      ownerEmail: '',
      planSlug: 'STARTER',
      billingCycle: 'MONTHLY',
      paymentStatus: 'TRIAL',
      utrNumber: '',
    },
  });
  const [billingCycle, paymentStatus] = useWatch({ control, name: ['billingCycle', 'paymentStatus'] });

  if (createTenant.data) {
    const { labName, inviteLink, invoiceNumber } = createTenant.data;
    const { ownerFullName, phoneNumber } = createTenant.variables;
    return (
      <Modal isOpen onClose={onClose} size="lg" title={`${labName} is ready`} description={invoiceNumber && `Invoice ${invoiceNumber}`}>
        <OwnerLinkPanel ownerName={ownerFullName} labName={labName} phone={phoneNumber} inviteLink={inviteLink} />
        <div className="flex justify-end mt-4">
          <Button type="button" variant="outline" onClick={onClose}>
            Done
          </Button>
        </div>
      </Modal>
    );
  }

  return (
    <Modal isOpen onClose={onClose} size="xl" title="Add a lab">
      {plans.error ? (
        <QueryErrorState title="Plans could not be loaded" error={plans.error} onRetry={plans.refetch} isRetrying={plans.isFetching} />
      ) : (
        <form onSubmit={handleSubmit((values) => createTenant.mutate(toCreateTenantRequest(values)))} noValidate className="space-y-4">
          <FormError title="The lab was not added" error={createTenant.error} />
          <TextField name="labName" control={control} label="Lab name" autoFocus required />
          <TextField name="address" control={control} label="Address" hint="Printed on reports; the lab can change it." required />
          <div className="grid sm:grid-cols-2 gap-4">
            <TextField name="ownerFullName" control={control} label="Owner's name" required />
            <TextField name="phoneNumber" control={control} label="Mobile (WhatsApp)" type="tel" inputMode="tel" required />
          </div>
          <TextField name="ownerEmail" control={control} label="Owner's email" type="email" hint="They sign in with it." required />
          <div className="grid sm:grid-cols-2 gap-4">
            <SelectField name="planSlug" control={control} label="Plan" options={toPlanOptions(plans.data ?? [], billingCycle)} />
            <SelectField name="billingCycle" control={control} label="Pays" options={BILLING_CYCLE_OPTIONS} />
          </div>
          <RadioCardField name="paymentStatus" control={control} label="Payment" options={PAYMENT_OPTIONS} />
          {paymentStatus === 'PAID' && (
            <TextField name="utrNumber" control={control} label="Bank reference (UTR)" inputClassName="font-mono" required />
          )}
          <div className="flex justify-end gap-2 pt-3 border-t border-border">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" disabled={createTenant.isPending || !plans.data}>
              {createTenant.isPending ? 'Adding…' : 'Add lab'}
            </Button>
          </div>
        </form>
      )}
    </Modal>
  );
}
