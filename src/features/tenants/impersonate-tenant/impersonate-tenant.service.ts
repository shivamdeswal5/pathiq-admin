import { api } from '@/config/api-client';
import type { ImpersonateTenantResponse } from './impersonate-tenant.interface';

/** A single-use link that signs support in as the lab's owner. The lab app shows a banner while it is used. */
export const impersonateTenant = (labId: string): Promise<ImpersonateTenantResponse> =>
  api.post<ImpersonateTenantResponse>(`/billing/admin/tenants/${labId}/impersonate`);
