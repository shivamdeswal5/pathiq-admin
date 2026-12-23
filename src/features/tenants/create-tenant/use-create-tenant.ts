'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { paymentsQueryKeys } from '@/features/payments/payments.query-keys';
import { tenantsQueryKeys } from '../tenants.query-keys';
import { createTenant } from './create-tenant.service';

export function useCreateTenant() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createTenant,
    onSuccess: () =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: tenantsQueryKeys.all }),
        queryClient.invalidateQueries({ queryKey: paymentsQueryKeys.all }),
      ]),
  });
}
