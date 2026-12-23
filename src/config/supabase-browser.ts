import { createBrowserClient } from '@supabase/ssr';
import { ADMIN_AUTH_COOKIE_NAME } from './auth-cookie';

/** The one Supabase client in the browser. The session is kept in cookies and shared between tabs. */
export const supabaseBrowser = createBrowserClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
  { cookieOptions: { name: ADMIN_AUTH_COOKIE_NAME } },
);
