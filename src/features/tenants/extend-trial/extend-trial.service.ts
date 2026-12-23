import { api } from '@/config/api-client';
import type { ExtendTrialRequest, ExtendTrialResponse } from './extend-trial.interface';

export const extendTrial = ({ labId, ...body }: ExtendTrialRequest): Promise<ExtendTrialResponse> =>
  api.post<ExtendTrialResponse>(`/billing/admin/tenants/${labId}/extend-trial`, body);
