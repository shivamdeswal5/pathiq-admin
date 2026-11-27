import type { ReactNode } from 'react';
import { CheckCircle2, ShieldAlert } from 'lucide-react';

interface AuthCardShellProps {
  badge?: string;
  title: string;
  description: string;
  icon?: ReactNode;
  children: ReactNode;
}

export function AuthCardShell({
  badge = 'Protected Super Admin Console',
  title,
  description,
  icon,
  children,
}: AuthCardShellProps) {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 selection:bg-teal-600 selection:text-white relative">
      <div className="absolute inset-0 bg-[radial-gradient(#0d9488_1px,transparent_1px)] [background-size:24px_24px] opacity-[0.07] pointer-events-none" />
      <div className="relative z-10 w-full flex justify-center">
        <div className="w-full max-w-md bg-white border border-slate-200/80 rounded-2xl sm:rounded-3xl p-6 sm:p-10 shadow-xl shadow-slate-200/50 relative">
          <div className="flex flex-col items-center text-center mb-8">
            <div className="h-14 w-14 rounded-2xl bg-teal-50 border border-teal-200 flex items-center justify-center text-teal-700 shadow-sm mb-4">
              {icon ?? <ShieldAlert className="h-7 w-7" />}
            </div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-xs font-semibold mb-2">
              <span>{badge}</span>
            </div>
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">{title}</h1>
            <p className="text-xs text-slate-500 mt-1 max-w-xs">{description}</p>
          </div>

          {children}

          <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-center gap-2 text-[11px] text-slate-400">
            <CheckCircle2 className="h-3.5 w-3.5 text-teal-600" />
            <span>End-to-end encrypted Supabase JWT RBAC</span>
          </div>
        </div>
      </div>
    </div>
  );
}
