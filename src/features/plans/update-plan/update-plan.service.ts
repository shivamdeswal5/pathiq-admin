import { api } from '@/config/api-client';
import type { PlatformPlan } from '../plans.interface';
import type { UpdatePlanRequest } from './update-plan.interface';

export const updatePlan = ({ planId, ...changes }: UpdatePlanRequest): Promise<PlatformPlan> =>
  api.patch<PlatformPlan>(`/billing/admin/plans/${planId}`, changes);
