import { api } from '@/config/api-client';
import type { Fault } from '../faults.interface';

/** Open faults first, then the newest. */
export const listFaults = (): Promise<Fault[]> => api.get<Fault[]>('/monitoring/admin/faults');
