'use client';

import { FormError } from '@/components/form/form-error';
import { Button } from '@/components/ui/button';
import { Modal } from '@/components/ui/modal';
import { useCreateOwnerLink } from '@/features/tenants/create-owner-link/use-create-owner-link';
import { OwnerLinkPanel } from '../../../../../owner-link-panel';
import type { LabWindowProps } from '../../lab-actions.interface';

/** Makes a new link for an owner whose first one expired or who cannot sign in. */
export function OwnerLinkModal({ lab, onClose }: Omit<LabWindowProps, 'onDone'>) {
  const createLink = useCreateOwnerLink();

  return (
    <Modal isOpen onClose={onClose} size="lg" title="Sign-in link for the owner" description={lab.labName}>
      {createLink.data ? (
        <OwnerLinkPanel ownerName={lab.ownerName} labName={lab.labName} phone={lab.phone} inviteLink={createLink.data.inviteLink} />
      ) : (
        <div className="space-y-4">
          <FormError title="No link was made" error={createLink.error} />
          <p className="text-sm">
            The link signs the owner ({lab.ownerEmail}) in once and lets them choose a new password. Send it only to the owner:
            whoever opens it first gets into the lab.
          </p>
          <div className="flex justify-end">
            <Button type="button" onClick={() => createLink.mutate(lab.labId)} disabled={createLink.isPending}>
              {createLink.isPending ? 'Making the link…' : 'Make a link'}
            </Button>
          </div>
        </div>
      )}
    </Modal>
  );
}
