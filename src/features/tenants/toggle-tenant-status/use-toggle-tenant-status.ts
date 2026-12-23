'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { tenantsQueryKeys } from '../tenants.query-keys';
import { toggleTenantStatus } from './toggle-tenant-status.service';

export function useToggleTenantStatus() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: toggleTenantStatus,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: tenantsQueryKeys.all }),
  });
}
