import { supabaseBrowser } from '@/config/supabase-browser';
import { isAdminEmail, NOT_AN_ADMIN_MESSAGE } from '@/lib/admin-access';

/** Emails a link that signs the admin in through /auth/callback and opens the page where they choose a new password. */
export async function sendPasswordReset(email: string): Promise<void> {
  if (!isAdminEmail(email)) throw new Error(NOT_AN_ADMIN_MESSAGE);
  const { error } = await supabaseBrowser.auth.resetPasswordForEmail(email, {
    redirectTo: `${window.location.origin}/auth/callback?next=/reset-password`,
  });
  if (error) throw new Error(error.message);
}
