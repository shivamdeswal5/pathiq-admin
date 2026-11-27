import { useMutation } from '@tanstack/react-query';
import { authService } from './auth.service';
import type { LoginFormValues } from '../schemas/auth.schema';

export function useLoginMutation() {
  return useMutation({
    mutationFn: ({ email, password }: LoginFormValues) =>
      authService.loginWithEmail(email, password),
  });
}

export function useForgotPasswordMutation() {
  return useMutation({
    mutationFn: (email: string) => authService.sendPasswordResetEmail(email),
  });
}

export function useUpdatePasswordMutation() {
  return useMutation({
    mutationFn: (newPassword: string) => authService.updatePassword(newPassword),
  });
}

export function useLogoutMutation() {
  return useMutation({
    mutationFn: () => authService.logout(),
  });
}
