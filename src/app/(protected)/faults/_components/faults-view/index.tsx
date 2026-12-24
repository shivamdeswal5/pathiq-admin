'use client';

import { CircleCheck } from 'lucide-react';
import { PageHeading } from '@/components/layout/page-heading';
import { EmptyState } from '@/components/shared/empty-state';
import { QueryErrorState } from '@/components/shared/query-error-state';
import { TableSkeleton } from '@/components/shared/table-skeleton';
import { useListFaults } from '@/features/faults/list-faults/use-list-faults';
import { FaultRow } from './_components/fault-row';

/** What broke in the lab app or the backend, so we know before a lab calls. */
export function FaultsView() {
  const { data: faults, error, isPending, isFetching, refetch } = useListFaults();

  return (
    <>
      <PageHeading title="Faults" onRefresh={refetch} isRefreshing={isFetching} />
      {error && <QueryErrorState title="Faults could not be loaded" error={error} onRetry={refetch} isRetrying={isFetching} />}
      {isPending && <TableSkeleton />}
      {faults?.length === 0 && (
        <EmptyState icon={CircleCheck} title="No faults" description="When the lab app or the backend breaks, it is listed here." />
      )}
      {faults && faults.length > 0 && (
        <ul className="divide-y divide-border overflow-hidden rounded-xl border border-border bg-card">
          {faults.map((fault) => (
            <FaultRow key={fault.id} fault={fault} />
          ))}
        </ul>
      )}
    </>
  );
}
