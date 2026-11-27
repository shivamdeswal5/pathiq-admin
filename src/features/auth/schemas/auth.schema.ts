import { z } from 'zod';
import { PASSWORD_MIN_LENGTH } from '../constants/auth.constants';

export const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, 'Please provide your administrative email address.')
    .email('Enter a valid email address.'),
  password: z.string().min(1, 'Please provide your password.'),
});

export const forgotPasswordSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, 'Please provide your administrative email address.')
    .email('Enter a valid email address.'),
});

export const resetPasswordSchema = z
  .object({
    password: z
      .string()
      .min(
        PASSWORD_MIN_LENGTH,
        `New password must be at least ${PASSWORD_MIN_LENGTH} characters.`,
      ),
    confirmPassword: z.string().min(1, 'Please confirm your new password.'),
  })
  .refine((values) => values.password === values.confirmPassword, {
    message: 'Passwords do not match.',
    path: ['confirmPassword'],
  });

export type LoginFormValues = z.infer<typeof loginSchema>;
export type ForgotPasswordFormValues = z.infer<typeof forgotPasswordSchema>;
export type ResetPasswordFormValues = z.infer<typeof resetPasswordSchema>;
