import { Badge, type BadgeProps } from '@/components/ui/badge';
import type { SubscriptionStatus, Tenant } from '@/features/tenants/tenants.interface';
import { formatDate } from '@/lib/formatters';

const STATUSES: Record<SubscriptionStatus, { label: string; variant: BadgeProps['variant'] }> = {
  TRIALING: { label: 'Trial', variant: 'secondary' },
  ACTIVE: { label: 'Paying', variant: 'success' },
  GRACE_PERIOD: { label: 'Payment due', variant: 'warning' },
  LOCKED: { label: 'Locked', variant: 'destructive' },
  SUSPENDED: { label: 'Paused', variant: 'destructive' },
  CANCELED: { label: 'Cancelled', variant: 'outline' },
};

function describeEnd({ status, trialEnd, currentPeriodEnd, daysRemaining }: Tenant): string {
  const daysLeft = daysRemaining === 1 ? '1 day left' : `${daysRemaining} days left`;
  if (status === 'TRIALING') return `Until ${formatDate(trialEnd)} (${daysLeft})`;
  if (status === 'ACTIVE' && currentPeriodEnd) return `Paid until ${formatDate(currentPeriodEnd)} (${daysLeft})`;
  return `Ended ${formatDate(currentPeriodEnd ?? trialEnd)}`;
}

export function LabPlan({ lab }: { lab: Tenant }) {
  const { label, variant } = STATUSES[lab.status];

  return (
    <div className="space-y-1 whitespace-nowrap">
      <p className="flex items-center gap-2">
        <span className="font-medium">{lab.planName || lab.planSlug}</span>
        <Badge variant={variant}>{label}</Badge>
      </p>
      {lab.status !== 'SUSPENDED' && <p className="text-xs text-muted-foreground">{describeEnd(lab)}</p>}
      {lab.status === 'ACTIVE' && (
        <p className="text-xs text-muted-foreground">Pays {lab.billingCycle === 'YEARLY' ? 'every year' : 'every month'}</p>
      )}
    </div>
  );
}
