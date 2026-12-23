'use client';

import { useState } from 'react';
import { ActivatePlanModal } from '@/components/shared/activate-plan-modal';
import type { NoticeMessage } from '@/components/shared/notice';
import { Badge, type BadgeProps } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import type { PaymentStatus, PlatformPayment } from '@/features/payments/payments.interface';
import type { Tenant } from '@/features/tenants/tenants.interface';
import { formatDateTime, formatRupees } from '@/lib/formatters';
import { isTransferToCheck } from '@/lib/payment-checks';

const STATUSES: Record<PaymentStatus, { label: string; variant: BadgeProps['variant'] }> = {
  PENDING: { label: 'Not finished', variant: 'secondary' },
  SUCCESS: { label: 'Received', variant: 'success' },
  FAILED: { label: 'Failed', variant: 'destructive' },
  EXPIRED: { label: 'Expired', variant: 'outline' },
  REFUNDED: { label: 'Refunded', variant: 'warning' },
};

interface PaymentRowProps {
  payment: PlatformPayment;
  /** Missing while labs load, or when the lab no longer exists. */
  lab: Tenant | undefined;
  onNotice: (notice: NoticeMessage) => void;
}

export function PaymentRow({ payment, lab, onNotice }: PaymentRowProps) {
  const [isCheckOpen, setIsCheckOpen] = useState(false);
  const { details } = payment;
  const { planSlug, billingCycle, utrNumber } = details;
  const needsCheck = isTransferToCheck(payment);
  const { label, variant } = needsCheck ? { label: 'To check', variant: 'warning' as const } : STATUSES[payment.status];
  const isTransfer = payment.provider === 'MANUAL' || payment.method === 'MANUAL_UTR';

  return (
    <tr className="align-top">
      <td className="px-4 py-3 whitespace-nowrap text-xs text-muted-foreground">{formatDateTime(payment.createdAt)}</td>
      <td className="px-4 py-3">
        <p className="font-medium">{lab?.labName ?? <span className="font-mono text-xs">{payment.labId}</span>}</p>
        {planSlug && billingCycle && (
          <p className="text-xs text-muted-foreground">
            {planSlug}, {billingCycle === 'YEARLY' ? 'one year' : 'one month'}
          </p>
        )}
      </td>
      <td className="px-4 py-3">
        <p className="font-mono text-xs select-all">{payment.providerPaymentId ?? payment.providerOrderId ?? '—'}</p>
        <p className="text-xs text-muted-foreground">
          {isTransfer ? 'Bank transfer' : 'Online'}
          {details.bankName && `, ${details.bankName}`}
        </p>
        {details.notes && <p className="text-xs text-muted-foreground max-w-xs">Lab: {details.notes}</p>}
      </td>
      <td className="px-4 py-3 text-right font-semibold tabular-nums">{formatRupees(payment.amountInr)}</td>
      <td className="px-4 py-3 space-y-1.5">
        <Badge variant={variant}>{label}</Badge>
        {details.approvedBy && <p className="text-xs text-muted-foreground">Checked by {details.approvedBy}</p>}
        {details.approvalNotes && <p className="text-xs text-muted-foreground max-w-xs">{details.approvalNotes}</p>}
        {needsCheck && lab && (
          <div>
            <Button type="button" size="sm" onClick={() => setIsCheckOpen(true)}>
              Check and start plan
            </Button>
          </div>
        )}
        {isCheckOpen && lab && utrNumber && (
          <ActivatePlanModal
            labId={lab.labId}
            labName={lab.labName}
            planSlug={lab.planSlug}
            billingCycle={lab.billingCycle}
            submittedTransfer={{
              utrNumber,
              planSlug: planSlug ?? lab.planSlug,
              billingCycle: billingCycle ?? lab.billingCycle,
              amountInr: payment.amountInr,
            }}
            onClose={() => setIsCheckOpen(false)}
            onDone={(text) => {
              setIsCheckOpen(false);
              onNotice({ tone: 'success', text });
            }}
          />
        )}
      </td>
    </tr>
  );
}
