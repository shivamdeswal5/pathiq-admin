import { api } from '@/config/api-client';
import type { PurgeTestDataResponse } from './purge-test-data.interface';

/** Deletes every patient, report, bill and home collection of the lab. The backend wants the word as a safeguard. */
export const purgeTestData = (labId: string): Promise<PurgeTestDataResponse> =>
  api.post<PurgeTestDataResponse>(`/billing/admin/tenants/${labId}/purge-test-data`, { confirmation: 'PURGE' });
