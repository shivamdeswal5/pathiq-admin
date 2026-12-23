import { api } from '@/config/api-client';
import type { ManualActivationRequest, ManualActivationResponse } from './manual-activation.interface';

/** Starts a plan paid by bank transfer. When the lab submitted this reference itself, that payment is settled. */
export const activateManually = (request: ManualActivationRequest): Promise<ManualActivationResponse> =>
  api.post<ManualActivationResponse>('/billing/admin/manual-activation', request);
