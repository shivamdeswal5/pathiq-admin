import { api } from '@/config/api-client';
import type { PlatformPlan } from '../plans.interface';

export const getPlans = (): Promise<PlatformPlan[]> => api.get<PlatformPlan[]>('/billing/admin/plans');
