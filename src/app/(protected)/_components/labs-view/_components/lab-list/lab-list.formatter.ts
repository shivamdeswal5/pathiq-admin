import type { SubscriptionStatus, Tenant } from '@/features/tenants/tenants.interface';

export const STATUS_FILTERS = [
  { value: 'all', label: 'All' },
  { value: 'paying', label: 'Paying' },
  { value: 'trial', label: 'Trial' },
  { value: 'due', label: 'Payment due' },
  { value: 'stopped', label: 'Stopped' },
] as const;

export type StatusFilter = (typeof STATUS_FILTERS)[number]['value'];

const STATUSES_OF: Record<Exclude<StatusFilter, 'all'>, SubscriptionStatus[]> = {
  paying: ['ACTIVE'],
  trial: ['TRIALING'],
  due: ['GRACE_PERIOD'],
  stopped: ['LOCKED', 'SUSPENDED', 'CANCELED'],
};

export const toStatusFilter = (param: string): StatusFilter =>
  STATUS_FILTERS.find((filter) => filter.value === param)?.value ?? 'all';

export const matchesStatus = (lab: Tenant, filter: StatusFilter): boolean =>
  filter === 'all' || STATUSES_OF[filter].includes(lab.status);

export function matchesSearch(lab: Tenant, search: string): boolean {
  const text = search.trim().toLowerCase();
  const digits = text.replace(/\D/g, '');
  return (
    [lab.labName, lab.ownerName, lab.ownerEmail, lab.city].some((value) => value?.toLowerCase().includes(text)) ||
    (digits.length >= 3 && lab.phone.replace(/\D/g, '').includes(digits))
  );
}
