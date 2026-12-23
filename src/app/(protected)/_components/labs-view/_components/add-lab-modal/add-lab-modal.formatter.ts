import type { CreateTenantRequest } from '@/features/tenants/create-tenant/create-tenant.interface';
import { toIndianMobile } from '@/lib/phone';
import type { AddLabValues } from './add-lab-modal.schema';

export const toCreateTenantRequest = ({ address, phoneNumber, utrNumber, ...values }: AddLabValues): CreateTenantRequest => ({
  ...values,
  city: address, // the backend keeps the whole address under this name
  phoneNumber: toIndianMobile(phoneNumber) ?? phoneNumber,
  utrNumber: values.paymentStatus === 'PAID' ? utrNumber : undefined,
});
