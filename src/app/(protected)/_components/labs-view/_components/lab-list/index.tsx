'use client';

import { useState } from 'react';
import { Building2 } from 'lucide-react';
import { EmptyState } from '@/components/shared/empty-state';
import { Notice, type NoticeMessage } from '@/components/shared/notice';
import { TablePagination } from '@/components/shared/table-pagination';
import { SearchInput } from '@/components/ui/search-input';
import { SegmentedTabs } from '@/components/ui/segmented-tabs';
import type { Tenant } from '@/features/tenants/tenants.interface';
import { useSearchParam } from '@/hooks/use-search-param';
import { useTablePage } from '@/hooks/use-table-page';
import { useURLState } from '@/hooks/use-url-state';
import { LabRow } from './_components/lab-row';
import { matchesSearch, matchesStatus, STATUS_FILTERS, toStatusFilter } from './lab-list.formatter';

interface LabListProps {
  labs: Tenant[];
}

export function LabList({ labs }: LabListProps) {
  const { getParam, setParams } = useURLState();
  const [search, setSearch] = useSearchParam();
  const [notice, setNotice] = useState<NoticeMessage | null>(null);

  const statusFilter = toStatusFilter(getParam('status'));
  const foundLabs = labs.filter((lab) => matchesSearch(lab, search));
  const shownLabs = foundLabs.filter((lab) => matchesStatus(lab, statusFilter));
  const pageLabs = useTablePage(shownLabs);

  return (
    <section className="space-y-3">
      <Notice notice={notice} onDismiss={() => setNotice(null)} />
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <SegmentedTabs
          label="Plan status"
          value={statusFilter}
          onChange={(status) => setParams({ status: status === 'all' ? null : status, page: null })}
          tabs={STATUS_FILTERS.map((filter) => ({
            ...filter,
            count: foundLabs.filter((lab) => matchesStatus(lab, filter.value)).length,
          }))}
        />
        <SearchInput
          value={search}
          onChange={setSearch}
          label="Search labs"
          placeholder="Lab, owner, phone, email or place"
          className="w-full lg:w-80"
        />
      </div>
      {shownLabs.length === 0 ? (
        <EmptyState
          icon={Building2}
          title={labs.length === 0 ? 'No labs yet' : 'No lab matches'}
          description={labs.length === 0 ? 'Use “Add lab” to set up the first one.' : 'Try another word or status.'}
        />
      ) : (
        <div className="bg-card rounded-xl border border-border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-muted/50 text-xs text-muted-foreground">
                <tr>
                  <th className="px-4 py-3 font-semibold">Lab</th>
                  <th className="px-4 py-3 font-semibold">Owner</th>
                  <th className="px-4 py-3 font-semibold">Plan</th>
                  <th className="px-4 py-3 font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {pageLabs.map((lab) => (
                  <LabRow key={lab.labId} lab={lab} onNotice={setNotice} />
                ))}
              </tbody>
            </table>
          </div>
          <TablePagination totalCount={shownLabs.length} />
        </div>
      )}
    </section>
  );
}
