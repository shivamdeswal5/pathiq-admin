'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { faultsQueryKeys } from '../faults.query-keys';
import { resolveFault } from './resolve-fault.service';

export function useResolveFault() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: resolveFault,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: faultsQueryKeys.all }),
  });
}
