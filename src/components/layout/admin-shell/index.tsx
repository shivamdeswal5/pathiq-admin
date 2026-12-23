'use client';

import { useEffect, type ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { AdminHeader } from '@/components/layout/admin-header';
import { useAuthContext } from '@/providers/auth-provider';

/** Header and content for a signed-in admin; everyone else goes to the sign-in page. */
export function AdminShell({ children }: { children: ReactNode }) {
  const router = useRouter();
  const { adminEmail, isLoading } = useAuthContext();

  useEffect(() => {
    if (!isLoading && !adminEmail) router.replace('/login');
  }, [isLoading, adminEmail, router]);

  if (!adminEmail) {
    return <p className="min-h-screen flex items-center justify-center text-sm text-muted-foreground">Checking your account…</p>;
  }

  return (
    <div className="min-h-screen flex flex-col bg-muted/30">
      <AdminHeader adminEmail={adminEmail} />
      <main className="flex-1 w-full max-w-7xl mx-auto p-4 sm:p-6 space-y-5">{children}</main>
    </div>
  );
}
