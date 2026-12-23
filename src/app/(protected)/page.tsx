import { Suspense } from 'react';
import { TableSkeleton } from '@/components/shared/table-skeleton';
import { LabsView } from './_components/labs-view';

export const metadata = { title: 'Labs: Pathiq Admin' };

export default function LabsPage() {
  return (
    <Suspense fallback={<TableSkeleton />}>
      <LabsView />
    </Suspense>
  );
}
