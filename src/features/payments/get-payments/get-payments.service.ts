import { api } from '@/config/api-client';
import type { GetPaymentsResponse } from './get-payments.interface';

/** The newest payments; `total` says how many there are, so a screen can tell when older ones are missing. */
const PAYMENTS_LIMIT = 500;

export const getPayments = (): Promise<GetPaymentsResponse> =>
  api.get<GetPaymentsResponse>('/billing/admin/payments', { params: { limit: PAYMENTS_LIMIT, offset: 0 } });
