import type { ReactNode } from 'react';

/** The centred card around sign-in and the new-password page. */
export default function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <main className="min-h-screen flex items-center justify-center p-4 bg-muted/50">
      <div className="w-full max-w-sm p-6 sm:p-8 space-y-6 bg-card rounded-xl border border-border shadow-xs">{children}</div>
    </main>
  );
}
