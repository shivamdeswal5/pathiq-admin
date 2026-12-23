'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { plansQueryKeys } from '../plans.query-keys';
import { updatePlan } from './update-plan.service';

export function useUpdatePlan() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: updatePlan,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: plansQueryKeys.all }),
  });
}
