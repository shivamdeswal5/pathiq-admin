import { api } from '@/config/api-client';
import type { ToggleTenantStatusRequest, ToggleTenantStatusResponse } from './toggle-tenant-status.interface';

export const toggleTenantStatus = ({ labId, ...body }: ToggleTenantStatusRequest): Promise<ToggleTenantStatusResponse> =>
  api.patch<ToggleTenantStatusResponse>(`/billing/admin/tenants/${labId}/status`, body);
