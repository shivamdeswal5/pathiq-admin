import { Suspense } from 'react';
import { TableSkeleton } from '@/components/shared/table-skeleton';
import { PaymentsView } from './_components/payments-view';

export const metadata = { title: 'Payments: Pathiq Admin' };

export default function PaymentsPage() {
  return (
    <Suspense fallback={<TableSkeleton />}>
      <PaymentsView />
    </Suspense>
  );
}
