'use client';

import { useQuery } from '@tanstack/react-query';
import { paymentsQueryKeys } from '../payments.query-keys';
import { getPayments } from './get-payments.service';

export const useGetPayments = () => useQuery({ queryKey: paymentsQueryKeys.all, queryFn: getPayments });
