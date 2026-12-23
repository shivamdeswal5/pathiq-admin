'use client';

import { useMutation } from '@tanstack/react-query';
import { impersonateTenant } from './impersonate-tenant.service';

export const useImpersonateTenant = () => useMutation({ mutationFn: impersonateTenant });
