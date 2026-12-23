'use client';

import { useState } from 'react';
import { CreditCard } from 'lucide-react';
import { PageHeading } from '@/components/layout/page-heading';
import { EmptyState } from '@/components/shared/empty-state';
import { Notice, type NoticeMessage } from '@/components/shared/notice';
import { QueryErrorState } from '@/components/shared/query-error-state';
import { TablePagination } from '@/components/shared/table-pagination';
import { TableSkeleton } from '@/components/shared/table-skeleton';
import { SegmentedTabs } from '@/components/ui/segmented-tabs';
import { useGetPayments } from '@/features/payments/get-payments/use-get-payments';
import type { PlatformPayment } from '@/features/payments/payments.interface';
import { useGetTenants } from '@/features/tenants/get-tenants/use-get-tenants';
import { useTablePage } from '@/hooks/use-table-page';
import { useURLState } from '@/hooks/use-url-state';
import { formatRupees } from '@/lib/formatters';
import { isTransferToCheck } from '@/lib/payment-checks';
import { PaymentRow } from './_components/payment-row';

const NO_PAYMENTS: PlatformPayment[] = [];

export function PaymentsView() {
  const { getParam, setParams } = useURLState();
  const payments = useGetPayments();
  const tenants = useGetTenants();
  const [notice, setNotice] = useState<NoticeMessage | null>(null);

  const allPayments = payments.data?.items ?? NO_PAYMENTS;
  const toCheck = allPayments.filter(isTransferToCheck);
  const view = getParam('view') === 'check' ? 'check' : 'all';
  const shownPayments = view === 'check' ? toCheck : allPayments;
  const pagePayments = useTablePage(shownPayments);

  const received = allPayments.filter((payment) => payment.status === 'SUCCESS').reduce((sum, payment) => sum + payment.amountInr, 0);
  const isPartial = payments.data && payments.data.total > allPayments.length;

  return (
    <>
      <PageHeading title="Payments" onRefresh={payments.refetch} isRefreshing={payments.isFetching} />
      <Notice notice={notice} onDismiss={() => setNotice(null)} />
      {payments.error && (
        <QueryErrorState
          title="Payments could not be loaded"
          error={payments.error}
          onRetry={payments.refetch}
          isRetrying={payments.isFetching}
        />
      )}
      {tenants.error && (
        <QueryErrorState title="Lab names could not be loaded" error={tenants.error} onRetry={tenants.refetch} isRetrying={tenants.isFetching} />
      )}
      {payments.isPending && <TableSkeleton />}
      {payments.data && (
        <>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <SegmentedTabs
              label="Payments shown"
              value={view}
              onChange={(next) => setParams({ view: next === 'all' ? null : next, page: null })}
              tabs={[
                { value: 'all', label: 'All', count: allPayments.length },
                { value: 'check', label: 'Transfers to check', count: toCheck.length },
              ]}
            />
            <p className="text-sm text-muted-foreground">
              Received: <strong className="text-foreground">{formatRupees(received)}</strong>
              {isPartial && ` in the newest ${allPayments.length} of ${payments.data.total} payments`}
            </p>
          </div>
          {shownPayments.length === 0 ? (
            <EmptyState
              icon={CreditCard}
              title={view === 'check' ? 'Nothing to check' : 'No payments yet'}
              description={view === 'check' ? 'Transfers that labs report appear here.' : undefined}
            />
          ) : (
            <div className="bg-card rounded-xl border border-border overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-muted/50 text-xs text-muted-foreground">
                    <tr>
                      <th className="px-4 py-3 font-semibold">Date</th>
                      <th className="px-4 py-3 font-semibold">Lab</th>
                      <th className="px-4 py-3 font-semibold">Reference</th>
                      <th className="px-4 py-3 font-semibold text-right">Amount</th>
                      <th className="px-4 py-3 font-semibold">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {pagePayments.map((payment) => (
                      <PaymentRow
                        key={payment.id}
                        payment={payment}
                        lab={tenants.data?.find((tenant) => tenant.labId === payment.labId)}
                        onNotice={setNotice}
                      />
                    ))}
                  </tbody>
                </table>
              </div>
              <TablePagination totalCount={shownPayments.length} />
            </div>
          )}
        </>
      )}
    </>
  );
}
