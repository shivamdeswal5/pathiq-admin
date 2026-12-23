'use client';

import { useState } from 'react';
import { Plus } from 'lucide-react';
import { PageHeading } from '@/components/layout/page-heading';
import { QueryErrorState } from '@/components/shared/query-error-state';
import { TableSkeleton } from '@/components/shared/table-skeleton';
import { Button } from '@/components/ui/button';
import { useGetTenants } from '@/features/tenants/get-tenants/use-get-tenants';
import { AddLabModal } from './_components/add-lab-modal';
import { LabList } from './_components/lab-list';
import { OverviewFigures } from './_components/overview-figures';

export function LabsView() {
  const { data: labs, error, refetch, isFetching } = useGetTenants();
  const [isAddOpen, setIsAddOpen] = useState(false);

  return (
    <>
      <PageHeading title="Labs" onRefresh={refetch} isRefreshing={isFetching}>
        <Button type="button" onClick={() => setIsAddOpen(true)} className="gap-1.5">
          <Plus className="w-4 h-4" />
          Add lab
        </Button>
      </PageHeading>
      {error && <QueryErrorState title="Labs could not be loaded" error={error} onRetry={refetch} isRetrying={isFetching} />}
      {!labs && !error && <TableSkeleton />}
      {labs && (
        <>
          <OverviewFigures labs={labs} />
          <LabList labs={labs} />
        </>
      )}
      {isAddOpen && <AddLabModal onClose={() => setIsAddOpen(false)} />}
    </>
  );
}
