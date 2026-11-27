import { supabaseBrowser } from '@/lib/supabase-browser';
import {
  AUTH_ERRORS,
  AUTH_ROUTES,
  DEFAULT_ADMIN_ORIGIN,
} from '../constants/auth.constants';

const ALLOWED_ADMINS = (process.env.NEXT_PUBLIC_SUPER_ADMIN_EMAILS || '')
  .split(',')
  .map((email) => email.trim().toLowerCase())
  .filter((email) => email.length > 0);

/**
 * Validates whether an email belongs to the configured Super Admin allowlist.
 */
export function isSuperAdminEmail(email: string | null | undefined): boolean {
  if (!email || ALLOWED_ADMINS.length === 0) return false;
  return ALLOWED_ADMINS.includes(email.trim().toLowerCase());
}

/**
 * Builds an absolute redirect URL pinned to the active admin app origin (port 3001 in local dev).
 * Matches PKCE origin requirements so code_verifier cookies stay aligned with the callback origin.
 */
export function getAdminAuthRedirectUrl(path: string): string {
  const origin =
    globalThis.location?.origin ||
    (process.env.NEXT_PUBLIC_ADMIN_URL || DEFAULT_ADMIN_ORIGIN).replace(/\/$/, '');

  return `${origin}${path}`;
}

export const authService = {
  loginWithEmail: async (email: string, password: string) => {
    const cleanEmail = email.trim().toLowerCase();

    if (!isSuperAdminEmail(cleanEmail)) {
      throw new Error(AUTH_ERRORS.UNAUTHORIZED_ADMIN);
    }

    const { data, error } = await supabaseBrowser.auth.signInWithPassword({
      email: cleanEmail,
      password,
    });
    if (error) {
      throw new Error(error.message);
    }

    if (!isSuperAdminEmail(data.user?.email)) {
      await supabaseBrowser.auth.signOut();
      throw new Error(AUTH_ERRORS.UNAUTHORIZED_ADMIN);
    }

    return data;
  },

  sendPasswordResetEmail: async (email: string) => {
    const cleanEmail = email.trim().toLowerCase();

    if (!isSuperAdminEmail(cleanEmail)) {
      throw new Error(AUTH_ERRORS.UNAUTHORIZED_ADMIN);
    }

    const { error } = await supabaseBrowser.auth.resetPasswordForEmail(cleanEmail, {
      redirectTo: getAdminAuthRedirectUrl(AUTH_ROUTES.RESET_PASSWORD),
    });

    if (error) {
      throw new Error(error.message);
    }

    return cleanEmail;
  },

  updatePassword: async (newPassword: string) => {
    const { data: userData, error: userError } = await supabaseBrowser.auth.getUser();
    if (userError || !userData.user) {
      throw new Error(AUTH_ERRORS.SESSION_EXPIRED);
    }

    if (!isSuperAdminEmail(userData.user.email)) {
      await supabaseBrowser.auth.signOut();
      throw new Error(AUTH_ERRORS.UNAUTHORIZED_ADMIN);
    }

    const { data, error } = await supabaseBrowser.auth.updateUser({
      password: newPassword,
    });

    if (error) {
      throw new Error(error.message);
    }

    return data.user;
  },

  logout: async () => {
    const { error } = await supabaseBrowser.auth.signOut();
    if (error) {
      throw new Error(error.message);
    }
  },

  getSession: async () => {
    const { data, error } = await supabaseBrowser.auth.getSession();
    if (error) {
      throw new Error(error.message);
    }
    return data.session;
  },

  getUser: async () => {
    const { data, error } = await supabaseBrowser.auth.getUser();
    if (error) {
      throw new Error(error.message);
    }
    return data.user;
  },
};
