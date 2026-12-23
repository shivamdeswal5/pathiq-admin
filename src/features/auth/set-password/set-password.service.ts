import { supabaseBrowser } from '@/config/supabase-browser';

/** Sets the password of the account signed in through the reset link. */
export async function setPassword(password: string): Promise<void> {
  const { error } = await supabaseBrowser.auth.updateUser({ password });
  if (error) throw new Error(error.message);
}
