'use client';

import { useMutation } from '@tanstack/react-query';
import { createOwnerLink } from './create-owner-link.service';

export const useCreateOwnerLink = () => useMutation({ mutationFn: createOwnerLink });
