'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Building2, CreditCard, LogOut, Tag, TriangleAlert } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useSignOut } from '@/features/auth/sign-out/use-sign-out';
import { cn } from '@/lib/utils';

const NAV_LINKS = [
  { href: '/', label: 'Labs', icon: Building2 },
  { href: '/payments', label: 'Payments', icon: CreditCard },
  { href: '/plans', label: 'Plans', icon: Tag },
  { href: '/faults', label: 'Faults', icon: TriangleAlert },
];

interface AdminHeaderProps {
  adminEmail: string;
}

export function AdminHeader({ adminEmail }: AdminHeaderProps) {
  const pathname = usePathname();
  const signOut = useSignOut();

  return (
    <header className="sticky top-0 z-30 bg-card border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 flex flex-wrap items-center gap-x-6 gap-y-2">
        <span className="font-bold">Pathiq Admin</span>
        <nav aria-label="Main" className="flex gap-1">
          {NAV_LINKS.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              aria-current={pathname === href ? 'page' : undefined}
              className={cn(
                'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium',
                pathname === href ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:text-foreground',
              )}
            >
              <Icon className="w-4 h-4" />
              {label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-3">
          <span className="hidden md:inline text-xs text-muted-foreground">{adminEmail}</span>
          <Button type="button" variant="outline" size="sm" onClick={() => signOut.mutate()} disabled={signOut.isPending} className="gap-1.5">
            <LogOut className="w-3.5 h-3.5" />
            {signOut.isPending ? 'Signing out…' : 'Sign out'}
          </Button>
        </div>
      </div>
      {signOut.error && (
        <p role="alert" className="px-4 sm:px-6 py-2 bg-destructive/10 text-sm text-destructive">
          You are still signed in: {signOut.error.message}
        </p>
      )}
    </header>
  );
}
