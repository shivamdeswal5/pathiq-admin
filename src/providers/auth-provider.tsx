'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { supabaseBrowser } from '@/config/supabase-browser';
import { isAdminEmail } from '@/lib/admin-access';

interface AuthContextValue {
  /** The signed-in admin's email; null when nobody is signed in or the account is not an admin. */
  adminEmail: string | null;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextValue>({ adminEmail: null, isLoading: true });

export function AuthProvider({ children }: { children: ReactNode }) {
  const [auth, setAuth] = useState<AuthContextValue>({ adminEmail: null, isLoading: true });

  // Supabase calls this at once with the stored session, then on every sign-in and sign-out.
  useEffect(() => {
    const { data } = supabaseBrowser.auth.onAuthStateChange((_event, session) => {
      const email = session?.user.email ?? null;
      setAuth({ adminEmail: isAdminEmail(email) ? email : null, isLoading: false });
    });
    return () => data.subscription.unsubscribe();
  }, []);

  return <AuthContext.Provider value={auth}>{children}</AuthContext.Provider>;
}

export const useAuthContext = (): AuthContextValue => useContext(AuthContext);
