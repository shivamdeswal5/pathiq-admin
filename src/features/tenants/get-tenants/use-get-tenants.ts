'use client';

import { useQuery } from '@tanstack/react-query';
import { tenantsQueryKeys } from '../tenants.query-keys';
import { getTenants } from './get-tenants.service';

export const useGetTenants = () => useQuery({ queryKey: tenantsQueryKeys.all, queryFn: getTenants });
