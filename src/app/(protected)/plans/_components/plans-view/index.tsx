'use client';

import { useState } from 'react';
import { PageHeading } from '@/components/layout/page-heading';
import { Notice, type NoticeMessage } from '@/components/shared/notice';
import { QueryErrorState } from '@/components/shared/query-error-state';
import { TableSkeleton } from '@/components/shared/table-skeleton';
import { useGetPlans } from '@/features/plans/get-plans/use-get-plans';
import type { PlatformPlan } from '@/features/plans/plans.interface';
import { EditPlanModal } from './_components/edit-plan-modal';
import { PlanCard } from './_components/plan-card';

export function PlansView() {
  const { data: plans, error, refetch, isFetching } = useGetPlans();
  const [editedPlan, setEditedPlan] = useState<PlatformPlan | null>(null);
  const [notice, setNotice] = useState<NoticeMessage | null>(null);

  return (
    <>
      <PageHeading title="Plans" onRefresh={refetch} isRefreshing={isFetching} />
      <Notice notice={notice} onDismiss={() => setNotice(null)} />
      <p className="text-sm text-muted-foreground">
        Labs see these names, prices and features in their app. The limits on staff and samples are shown to labs, but the
        software does not yet stop a lab that goes over them.
      </p>
      {error && <QueryErrorState title="Plans could not be loaded" error={error} onRetry={refetch} isRetrying={isFetching} />}
      {!plans && !error && <TableSkeleton rows={3} />}
      {plans && (
        <div className="grid md:grid-cols-3 gap-4">
          {plans.map((plan) => (
            <PlanCard key={plan.id} plan={plan} onEdit={() => setEditedPlan(plan)} />
          ))}
        </div>
      )}
      {editedPlan && (
        <EditPlanModal
          plan={editedPlan}
          onClose={() => setEditedPlan(null)}
          onDone={(text) => {
            setEditedPlan(null);
            setNotice({ tone: 'success', text });
          }}
        />
      )}
    </>
  );
}
