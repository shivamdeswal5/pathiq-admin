'use client';

import { AlertTriangle, Building2, Clock, IndianRupee } from 'lucide-react';
import { StatCard } from '@/components/shared/stat-card';
import { useGetPayments } from '@/features/payments/get-payments/use-get-payments';
import type { Tenant } from '@/features/tenants/tenants.interface';
import { isTransferToCheck } from '@/lib/payment-checks';

const ENDING_SOON_DAYS = 3;

interface OverviewFiguresProps {
  labs: Tenant[];
}

export function OverviewFigures({ labs }: OverviewFiguresProps) {
  const payments = useGetPayments();
  const countOf = (matches: (lab: Tenant) => boolean) => labs.filter(matches).length;

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
      <StatCard label="Paying labs" value={countOf((lab) => lab.status === 'ACTIVE')} detail={`of ${labs.length}`} icon={Building2} />
      <StatCard label="On trial" value={countOf((lab) => lab.status === 'TRIALING')} icon={Clock} />
      <StatCard
        label="Need a call"
        value={countOf(
          (lab) => lab.status === 'GRACE_PERIOD' || (lab.status === 'TRIALING' && lab.daysRemaining <= ENDING_SOON_DAYS),
        )}
        detail="ending or payment due"
        icon={AlertTriangle}
      />
      <StatCard
        label="Transfers to check"
        value={payments.data ? payments.data.items.filter(isTransferToCheck).length : '—'}
        detail={payments.error ? 'could not be loaded' : undefined}
        icon={IndianRupee}
        href="/payments"
      />
    </div>
  );
}
