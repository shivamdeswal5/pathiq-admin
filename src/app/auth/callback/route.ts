import { createServerClient } from '@supabase/ssr';
import type { EmailOtpType } from '@supabase/supabase-js';
import { NextResponse, type NextRequest } from 'next/server';
import {
  ADMIN_AUTH_COOKIE_NAME,
  AUTH_ERRORS,
  AUTH_ROUTES,
} from '@/features/auth/constants/auth.constants';
import { isSuperAdminEmail } from '@/features/auth/api/auth.service';

function sanitizeNextPath(rawNext: string | null, type: EmailOtpType | null): string {
  const fallback =
    type === 'recovery' ? AUTH_ROUTES.RESET_PASSWORD : AUTH_ROUTES.HOME;
  if (!rawNext || !rawNext.startsWith('/') || rawNext.startsWith('//')) {
    return fallback;
  }
  return rawNext;
}

/**
 * Server-side auth callback handler for PKCE (?code=) and OTP (?token_hash=) flows.
 * Persists the admin session onto sb-admin-auth-token cookies and guards non-admin accounts.
 */
export async function GET(request: NextRequest) {
  const { searchParams, origin } = request.nextUrl;
  const code = searchParams.get('code');
  const tokenHash = searchParams.get('token_hash');
  const type = (searchParams.get('type') as EmailOtpType | null) ?? null;
  const nextPath = sanitizeNextPath(searchParams.get('next'), type);

  const response = NextResponse.redirect(new URL(nextPath, origin));

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookieOptions: {
        name: ADMIN_AUTH_COOKIE_NAME,
      },
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) => {
            response.cookies.set(name, value, options);
          });
        },
      },
    },
  );

  if (code) {
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (error) {
      return NextResponse.redirect(
        new URL(`${AUTH_ROUTES.LOGIN}?error=${encodeURIComponent(error.message)}`, origin),
      );
    }
  } else if (tokenHash) {
    const { error } = await supabase.auth.verifyOtp({
      token_hash: tokenHash,
      type: type ?? 'recovery',
    });
    if (error) {
      return NextResponse.redirect(
        new URL(`${AUTH_ROUTES.LOGIN}?error=${encodeURIComponent(error.message)}`, origin),
      );
    }
  }

  const { data: userData } = await supabase.auth.getUser();
  if (userData.user && !isSuperAdminEmail(userData.user.email)) {
    await supabase.auth.signOut();
    return NextResponse.redirect(
      new URL(
        `${AUTH_ROUTES.LOGIN}?error=${encodeURIComponent(AUTH_ERRORS.UNAUTHORIZED_ADMIN)}`,
        origin,
      ),
    );
  }

  return response;
}
