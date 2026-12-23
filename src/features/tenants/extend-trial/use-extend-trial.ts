'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { tenantsQueryKeys } from '../tenants.query-keys';
import { extendTrial } from './extend-trial.service';

export function useExtendTrial() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: extendTrial,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: tenantsQueryKeys.all }),
  });
}
