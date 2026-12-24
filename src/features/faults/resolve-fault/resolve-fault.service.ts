import { api } from '@/config/api-client';

export const resolveFault = (faultId: string): Promise<void> => api.post<void>(`/monitoring/admin/faults/${faultId}/resolve`);
