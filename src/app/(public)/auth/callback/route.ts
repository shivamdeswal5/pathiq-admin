import { createServerClient } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';
import { ADMIN_AUTH_COOKIE_NAME } from '@/config/auth-cookie';
import { isAdminEmail } from '@/lib/admin-access';

/** Only these pages: any other `next` could send a freshly signed-in admin to someone else's site. */
const ALLOWED_NEXT_PATHS = ['/', '/reset-password'];

/** Finishes the password-reset link on the server, so no token stays in the address bar. */
export async function GET(request: NextRequest) {
  const { searchParams, origin } = request.nextUrl;
  const code = searchParams.get('code');
  const next = searchParams.get('next') ?? '/';
  const response = NextResponse.redirect(new URL(ALLOWED_NEXT_PATHS.includes(next) ? next : '/', origin));
  const refuse = (reason: 'invalid-link' | 'not-admin') => NextResponse.redirect(new URL(`/login?error=${reason}`, origin));

  if (!code) return refuse('invalid-link');

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookieOptions: { name: ADMIN_AUTH_COOKIE_NAME }, // the browser client reads the session from here
      cookies: {
        getAll: () => request.cookies.getAll(),
        setAll: (cookies) => cookies.forEach(({ name, value, options }) => response.cookies.set(name, value, options)),
      },
    },
  );

  const { data, error } = await supabase.auth.exchangeCodeForSession(code);
  if (error) {
    console.error('Reset link refused:', error.message);
    return refuse('invalid-link');
  }
  // The session cookies are only on `response`, so refusing here also leaves this account signed out.
  return isAdminEmail(data.user.email) ? response : refuse('not-admin');
}
