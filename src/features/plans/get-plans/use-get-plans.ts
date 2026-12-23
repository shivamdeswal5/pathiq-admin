'use client';

import { useQuery } from '@tanstack/react-query';
import { plansQueryKeys } from '../plans.query-keys';
import { getPlans } from './get-plans.service';

export const useGetPlans = () => useQuery({ queryKey: plansQueryKeys.all, queryFn: getPlans });
