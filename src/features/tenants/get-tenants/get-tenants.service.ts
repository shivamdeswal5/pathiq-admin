import { api } from '@/config/api-client';
import type { Tenant } from '../tenants.interface';

export const getTenants = (): Promise<Tenant[]> => api.get<Tenant[]>('/billing/admin/tenants');
