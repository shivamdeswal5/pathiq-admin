'use client';

import Link from 'next/link';
import { AlertCircle, ArrowRight, CheckCircle2, Loader2, ShieldAlert } from 'lucide-react';
import { AUTH_ROUTES } from '../../../constants/auth.constants';

interface RecoveryStatusCardProps {
  variant: 'verifying' | 'invalid' | 'success';
  message?: string;
}

export function RecoveryStatusCard({ variant, message }: RecoveryStatusCardProps) {
  if (variant === 'verifying') {
    return (
      <div className="py-8 flex flex-col items-center text-center gap-3">
        <Loader2 className="h-8 w-8 text-teal-600 animate-spin" />
        <div className="space-y-1">
          <p className="text-sm font-semibold text-slate-900">Verifying recovery token...</p>
          <p className="text-xs text-slate-500">
            Validating your Supabase password recovery session.
          </p>
        </div>
      </div>
    );
  }

  if (variant === 'invalid') {
    return (
      <div className="space-y-5">
        <div
          role="alert"
          className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-start gap-2.5"
        >
          <AlertCircle className="h-4 w-4 text-rose-600 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="font-semibold">Recovery Verification Failed</p>
            <p className="leading-relaxed">{message}</p>
          </div>
        </div>

        <Link
          href={`${AUTH_ROUTES.LOGIN}?forgot=1`}
          className="w-full min-h-[44px] py-3 px-4 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-xl text-sm shadow-md shadow-teal-600/20 transition flex items-center justify-center gap-2"
        >
          <span>Request New Recovery Link</span>
          <ArrowRight className="h-4 w-4" />
        </Link>

        <Link
          href={AUTH_ROUTES.LOGIN}
          className="w-full min-h-[44px] py-2.5 px-4 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl text-xs transition flex items-center justify-center gap-1.5"
        >
          <ShieldAlert className="h-3.5 w-3.5" />
          <span>Back to Admin Sign In</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div
        role="status"
        className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs flex items-start gap-2.5"
      >
        <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <p className="font-semibold">Password Updated Successfully</p>
          <p className="text-emerald-800/90 leading-relaxed">
            Your Super Admin password has been changed and your session is active.
          </p>
        </div>
      </div>

      <Link
        href={AUTH_ROUTES.HOME}
        className="w-full min-h-[44px] py-3 px-4 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-xl text-sm shadow-md shadow-teal-600/20 transition flex items-center justify-center gap-2"
      >
        <span>Continue to Admin Console</span>
        <ArrowRight className="h-4 w-4" />
      </Link>
    </div>
  );
}
