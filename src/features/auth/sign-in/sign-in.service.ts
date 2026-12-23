import { supabaseBrowser } from '@/config/supabase-browser';
import { isAdminEmail, NOT_AN_ADMIN_MESSAGE } from '@/lib/admin-access';
import type { SignInCredentials } from './sign-in.interface';

export async function signIn(credentials: SignInCredentials): Promise<void> {
  if (!isAdminEmail(credentials.email)) throw new Error(NOT_AN_ADMIN_MESSAGE);
  const { error } = await supabaseBrowser.auth.signInWithPassword(credentials);
  if (error) throw new Error(error.message);
}
