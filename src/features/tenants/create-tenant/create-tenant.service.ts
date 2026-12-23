import { api } from '@/config/api-client';
import type { CreateTenantRequest, CreateTenantResponse } from './create-tenant.interface';

export const createTenant = (request: CreateTenantRequest): Promise<CreateTenantResponse> =>
  api.post<CreateTenantResponse>('/billing/admin/tenants', request);
