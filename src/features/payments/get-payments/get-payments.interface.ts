import type { PlatformPayment } from '../payments.interface';

export interface GetPaymentsResponse {
  items: PlatformPayment[];
  total: number;
}
