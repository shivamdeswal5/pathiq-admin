import type { EmailOtpType, User } from '@supabase/supabase-js';
import { supabaseBrowser } from '@/lib/supabase-browser';
import { AUTH_ERRORS } from '../constants/auth.constants';
import { isSuperAdminEmail } from './auth.service';

export type RecoverySessionResult =
  | { status: 'ready'; email: string }
  | { status: 'invalid'; message: string };

interface RecoveryUrlContext {
  searchParams: URLSearchParams;
  hashParams: URLSearchParams;
}

interface RecoveryTokenStrategy {
  name: string;
  canHandle: (ctx: RecoveryUrlContext) => boolean;
  execute: (ctx: RecoveryUrlContext) => Promise<User | null>;
}

function buildUrlContext(search: string, hash: string): RecoveryUrlContext {
  return {
    searchParams: new URLSearchParams(search),
    hashParams: new URLSearchParams(hash.replace(/^#/, '')),
  };
}

/**
 * Checks whether the current URL carries Supabase recovery credentials or errors.
 * Shared by the dashboard gatekeeper to prevent premature redirects to /login.
 */
export function hasRecoveryUrlPayload(search: string, hash: string): boolean {
  const ctx = buildUrlContext(search, hash);
  const type = ctx.searchParams.get('type') ?? ctx.hashParams.get('type');
  return Boolean(
    type === 'recovery' ||
      ctx.searchParams.get('token_hash') ||
      ctx.hashParams.get('access_token'),
  );
}

function extractUrlError(ctx: RecoveryUrlContext): string | null {
  return (
    ctx.searchParams.get('error_description') ||
    ctx.hashParams.get('error_description') ||
    ctx.searchParams.get('error') ||
    ctx.hashParams.get('error')
  );
}

const pkceCodeStrategy: RecoveryTokenStrategy = {
  name: 'pkce-code',
  canHandle: ({ searchParams }) => Boolean(searchParams.get('code')),
  execute: async ({ searchParams }) => {
    const code = searchParams.get('code')!;
    const { data, error } = await supabaseBrowser.auth.exchangeCodeForSession(code);
    if (!error && data.user) {
      return data.user;
    }

    // @supabase/ssr browser client may have auto-consumed ?code= during initialization.
    const { data: userData } = await supabaseBrowser.auth.getUser();
    if (userData.user) {
      return userData.user;
    }

    throw new Error(error?.message || AUTH_ERRORS.INVALID_RECOVERY_LINK);
  },
};

const otpTokenHashStrategy: RecoveryTokenStrategy = {
  name: 'otp-token-hash',
  canHandle: ({ searchParams }) => Boolean(searchParams.get('token_hash')),
  execute: async ({ searchParams }) => {
    const tokenHash = searchParams.get('token_hash')!;
    const type = (searchParams.get('type') as EmailOtpType | null) ?? 'recovery';
    const { data, error } = await supabaseBrowser.auth.verifyOtp({
      token_hash: tokenHash,
      type,
    });
    if (error || !data.user) {
      throw new Error(error?.message || AUTH_ERRORS.INVALID_RECOVERY_LINK);
    }
    return data.user;
  },
};

const implicitHashStrategy: RecoveryTokenStrategy = {
  name: 'implicit-hash',
  canHandle: ({ hashParams }) =>
    Boolean(hashParams.get('access_token') && hashParams.get('refresh_token')),
  execute: async ({ hashParams }) => {
    const accessToken = hashParams.get('access_token')!;
    const refreshToken = hashParams.get('refresh_token')!;
    const { data, error } = await supabaseBrowser.auth.setSession({
      access_token: accessToken,
      refresh_token: refreshToken,
    });
    if (error || !data.user) {
      throw new Error(error?.message || AUTH_ERRORS.INVALID_RECOVERY_LINK);
    }
    return data.user;
  },
};

const existingSessionStrategy: RecoveryTokenStrategy = {
  name: 'existing-session',
  canHandle: () => true,
  execute: async () => {
    const { data, error } = await supabaseBrowser.auth.getUser();
    if (error || !data.user) {
      return null;
    }
    return data.user;
  },
};

const RECOVERY_STRATEGIES: readonly RecoveryTokenStrategy[] = [
  pkceCodeStrategy,
  otpTokenHashStrategy,
  implicitHashStrategy,
  existingSessionStrategy,
];

function stripSensitiveUrlParams(): void {
  if (typeof window !== 'undefined' && (window.location.search || window.location.hash)) {
    window.history.replaceState(null, '', window.location.pathname);
  }
}

/**
 * Resolves and validates a Supabase password-recovery session across PKCE,
 * OTP token_hash, implicit hash fragment, and existing cookie-backed sessions.
 */
export async function resolveRecoverySession(
  search: string,
  hash: string,
): Promise<RecoverySessionResult> {
  const ctx = buildUrlContext(search, hash);
  const urlError = extractUrlError(ctx);
  if (urlError) {
    stripSensitiveUrlParams();
    return { status: 'invalid', message: urlError };
  }

  for (const strategy of RECOVERY_STRATEGIES) {
    if (!strategy.canHandle(ctx)) continue;

    try {
      const user = await strategy.execute(ctx);
      stripSensitiveUrlParams();

      if (!user || !user.email) {
        return { status: 'invalid', message: AUTH_ERRORS.INVALID_RECOVERY_LINK };
      }

      if (!isSuperAdminEmail(user.email)) {
        await supabaseBrowser.auth.signOut();
        return { status: 'invalid', message: AUTH_ERRORS.UNAUTHORIZED_ADMIN };
      }

      return { status: 'ready', email: user.email };
    } catch (err: unknown) {
      stripSensitiveUrlParams();
      const message =
        err instanceof Error ? err.message : AUTH_ERRORS.INVALID_RECOVERY_LINK;
      return { status: 'invalid', message };
    }
  }

  return { status: 'invalid', message: AUTH_ERRORS.INVALID_RECOVERY_LINK };
}
