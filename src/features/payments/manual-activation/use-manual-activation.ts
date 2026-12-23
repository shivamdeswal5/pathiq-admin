'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { tenantsQueryKeys } from '@/features/tenants/tenants.query-keys';
import { paymentsQueryKeys } from '../payments.query-keys';
import { activateManually } from './manual-activation.service';

export function useManualActivation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: activateManually,
    onSuccess: () =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: paymentsQueryKeys.all }),
        queryClient.invalidateQueries({ queryKey: tenantsQueryKeys.all }),
      ]),
  });
}
