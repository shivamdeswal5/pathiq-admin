'use client';

import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { AlertCircle, ArrowRight, KeyRound, Loader2, Mail, ShieldAlert } from 'lucide-react';
import { useLoginMutation } from '../../api/auth.mutations';
import { AUTH_ROUTES } from '../../constants/auth.constants';
import { loginSchema, type LoginFormValues } from '../../schemas/auth.schema';
import { AuthCardShell } from '../auth-card-shell';
import { PasswordField } from '../password-field';
import { ForgotPasswordPanel } from './_components/forgot-password-panel';

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const loginMutation = useLoginMutation();

  const initialForgotMode = searchParams.get('forgot') === '1';
  const callbackError = searchParams.get('error');

  const [isForgotMode, setIsForgotMode] = useState(initialForgotMode);
  const [serverError, setServerError] = useState<string | null>(callbackError);

  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  });

  const onSubmit = async (values: LoginFormValues) => {
    setServerError(null);

    try {
      await loginMutation.mutateAsync(values);
      router.push(AUTH_ROUTES.HOME);
      router.refresh();
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'Invalid administrator credentials.';
      setServerError(message);
    }
  };

  if (isForgotMode) {
    return (
      <AuthCardShell
        badge="Super Admin Account Recovery"
        title="Reset Admin Password"
        description="Enter your allowlisted Super Admin email to receive a one-time Supabase recovery link."
        icon={<KeyRound className="h-7 w-7" />}
      >
        <ForgotPasswordPanel
          initialEmail={getValues('email')}
          onBackToLogin={() => {
            setServerError(null);
            setIsForgotMode(false);
          }}
        />
      </AuthCardShell>
    );
  }

  return (
    <AuthCardShell
      badge="Protected Super Admin Console"
      title="Pathiq Operations"
      description="Multi-tenant diagnostics platform governance, billing reconciliation & lab provisioning."
      icon={<ShieldAlert className="h-7 w-7" />}
    >
      {serverError && (
        <div
          role="alert"
          className="mb-6 p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-start gap-2.5"
        >
          <AlertCircle className="h-4 w-4 text-rose-600 shrink-0 mt-0.5" />
          <span>{serverError}</span>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
        <div>
          <label
            htmlFor="admin-login-email"
            className="block text-xs font-semibold text-slate-700 mb-1.5"
          >
            Admin Email Address
          </label>
          <div className="relative">
            <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none" />
            <input
              id="admin-login-email"
              type="email"
              autoComplete="email"
              inputMode="email"
              placeholder="admin@pathiq.in"
              aria-invalid={Boolean(errors.email)}
              {...register('email')}
              className={`w-full min-h-[44px] pl-10 pr-4 py-2.5 bg-slate-50 border rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 transition ${
                errors.email
                  ? 'border-rose-400 focus:ring-rose-500/20 focus:border-rose-500'
                  : 'border-slate-300 focus:ring-teal-600/20 focus:border-teal-600'
              }`}
            />
          </div>
          {errors.email && (
            <p className="text-xs text-rose-600 mt-1 font-medium">{errors.email.message}</p>
          )}
        </div>

        <PasswordField
          id="admin-login-password"
          label="Secure Password"
          autoComplete="current-password"
          registration={register('password')}
          error={errors.password?.message}
          labelAction={
            <button
              type="button"
              onClick={() => {
                setServerError(null);
                setIsForgotMode(true);
              }}
              className="text-xs font-semibold text-teal-700 hover:text-teal-800 hover:underline cursor-pointer"
            >
              Forgot password?
            </button>
          }
        />

        <button
          type="submit"
          disabled={loginMutation.isPending}
          className="w-full min-h-[44px] py-3 px-4 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-xl text-sm shadow-md shadow-teal-600/20 transition flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
        >
          {loginMutation.isPending ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Authenticating Session...</span>
            </>
          ) : (
            <>
              <span>Access Admin Console</span>
              <ArrowRight className="h-4 w-4" />
            </>
          )}
        </button>
      </form>
    </AuthCardShell>
  );
}
