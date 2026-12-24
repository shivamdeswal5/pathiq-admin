'use client';

import { useQuery } from '@tanstack/react-query';
import { faultsQueryKeys } from '../faults.query-keys';
import { listFaults } from './list-faults.service';

export const useListFaults = () => useQuery({ queryKey: faultsQueryKeys.all, queryFn: listFaults });
