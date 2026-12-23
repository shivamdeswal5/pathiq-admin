'use client';

import { useMutation } from '@tanstack/react-query';
import { purgeTestData } from './purge-test-data.service';

export const usePurgeTestData = () => useMutation({ mutationFn: purgeTestData });
