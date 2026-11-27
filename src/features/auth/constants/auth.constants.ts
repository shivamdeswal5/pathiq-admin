export const ADMIN_AUTH_COOKIE_NAME = 'sb-admin-auth-token';

export const DEFAULT_ADMIN_ORIGIN = 'http://localhost:3001';

export const PASSWORD_MIN_LENGTH = 8;

export const AUTH_ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  RESET_PASSWORD: '/reset-password',
  CALLBACK: '/auth/callback',
} as const;

export const AUTH_ERRORS = {
  UNAUTHORIZED_ADMIN: 'Access Denied: This account is not authorized as a Super Admin.',
  INVALID_RECOVERY_LINK:
    'This password recovery link is missing, invalid, or has expired. Please request a new reset link.',
  SESSION_EXPIRED: 'Your recovery session expired. Please request a new password reset link.',
} as const;
