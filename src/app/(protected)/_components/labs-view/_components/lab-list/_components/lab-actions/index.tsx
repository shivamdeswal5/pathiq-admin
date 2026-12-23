'use client';

import { useState } from 'react';
import { ActivatePlanModal } from '@/components/shared/activate-plan-modal';
import type { NoticeMessage } from '@/components/shared/notice';
import { Button } from '@/components/ui/button';
import { useImpersonateTenant } from '@/features/tenants/impersonate-tenant/use-impersonate-tenant';
import type { Tenant } from '@/features/tenants/tenants.interface';
import { ExtendTrialModal } from './_components/extend-trial-modal';
import { OwnerLinkModal } from './_components/owner-link-modal';
import { PauseLabModal } from './_components/pause-lab-modal';
import { PurgeDataModal } from './_components/purge-data-modal';

type LabWindow = 'plan' | 'trial' | 'pause' | 'link' | 'purge';

interface LabActionsProps {
  lab: Tenant;
  onNotice: (notice: NoticeMessage) => void;
}

export function LabActions({ lab, onNotice }: LabActionsProps) {
  const [openWindow, setOpenWindow] = useState<LabWindow | null>(null);
  const impersonation = useImpersonateTenant();
  const isPaused = lab.status === 'SUSPENDED';

  const close = () => setOpenWindow(null);
  const finish = (text: string) => {
    close();
    onNotice({ tone: 'success', text });
  };
  const windowProps = { lab, onClose: close, onDone: finish };

  const openAsOwner = () => {
    // The tab is opened by the click itself: browsers block one opened after waiting for the server.
    const tab = window.open('', '_blank');
    if (!tab) {
      onNotice({ tone: 'error', text: 'Your browser blocked the new tab. Allow pop-ups for this site and try again.' });
      return;
    }
    tab.opener = null;
    impersonation.mutate(lab.labId, {
      onSuccess: ({ magicLink }) => {
        tab.location.href = magicLink;
      },
      onError: (error) => {
        tab.close();
        onNotice({ tone: 'error', text: `${lab.labName} was not opened: ${error.message}` });
      },
    });
  };

  return (
    <div className="flex flex-wrap gap-1.5 min-w-56">
      <Button type="button" size="sm" variant="outline" onClick={openAsOwner} disabled={impersonation.isPending}>
        {impersonation.isPending ? 'Opening…' : 'Open as owner'}
      </Button>
      <Button type="button" size="sm" variant="outline" onClick={() => setOpenWindow('plan')}>
        Record payment
      </Button>
      {lab.status !== 'ACTIVE' && !isPaused && (
        <Button type="button" size="sm" variant="outline" onClick={() => setOpenWindow('trial')}>
          Extend trial
        </Button>
      )}
      <Button type="button" size="sm" variant="outline" onClick={() => setOpenWindow('pause')}>
        {isPaused ? 'Resume' : 'Pause'}
      </Button>
      {lab.ownerEmail && (
        <Button type="button" size="sm" variant="outline" onClick={() => setOpenWindow('link')}>
          Sign-in link
        </Button>
      )}
      <Button type="button" size="sm" variant="ghost" onClick={() => setOpenWindow('purge')} className="text-destructive">
        Delete test data
      </Button>

      {openWindow === 'plan' && (
        <ActivatePlanModal
          labId={lab.labId}
          labName={lab.labName}
          planSlug={lab.planSlug}
          billingCycle={lab.billingCycle}
          onClose={close}
          onDone={finish}
        />
      )}
      {openWindow === 'trial' && <ExtendTrialModal {...windowProps} />}
      {openWindow === 'pause' && <PauseLabModal {...windowProps} />}
      {openWindow === 'link' && <OwnerLinkModal lab={lab} onClose={close} />}
      {openWindow === 'purge' && <PurgeDataModal {...windowProps} />}
    </div>
  );
}
