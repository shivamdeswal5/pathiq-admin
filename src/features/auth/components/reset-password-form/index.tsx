'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { AlertCircle, CheckCircle2, KeyRound, Loader2, ShieldCheck } from 'lucide-react';
import { useToast } from '@/components/ui/toast';
import { useUpdatePasswordMutation } from '../../api/auth.mutations';
import { resolveRecoverySession } from '../../api/recovery-session';
import { AUTH_ROUTES, PASSWORD_MIN_LENGTH } from '../../constants/auth.constants';
import {
  resetPasswordSchema,
  type ResetPasswordFormValues,
} from '../../schemas/auth.schema';
import { AuthCardShell } from '../auth-card-shell';
import { PasswordField } from '../password-field';
import { RecoveryStatusCard } from './_components/recovery-status-card';

type RecoveryState =
  | { status: 'verifying' }
  | { status: 'invalid'; message: string }
  | { status: 'ready'; email: string }
  | { status: 'success'; email: string };

export function ResetPasswordForm() {
  const router = useRouter();
  const { toast } = useToast();
  const updatePasswordMutation = useUpdatePasswordMutation();

  const [recoveryState, setRecoveryState] = useState<RecoveryState>({ status: 'verifying' });
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ResetPasswordFormValues>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { password: '', confirmPassword: '' },
  });

  useEffect(() => {
    let active = true;

    resolveRecoverySession(window.location.search, window.location.hash).then((result) => {
      if (!active) return;
      if (result.status === 'ready') {
        setRecoveryState({ status: 'ready', email: result.email });
      } else {
        setRecoveryState({ status: 'invalid', message: result.message });
      }
    });

    return () => {
      active = false;
    };
  }, []);

  const onSubmit = async (values: ResetPasswordFormValues) => {
    if (recoveryState.status !== 'ready') return;
    setSubmitError(null);

    try {
      await updatePasswordMutation.mutateAsync(values.password);
      toast.success('Password Updated', 'Your Super Admin password has been reset.');
      setRecoveryState({ status: 'success', email: recoveryState.email });
      router.refresh();
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'Unable to update your password. Please try again.';
      setSubmitError(message);
    }
  };

  return (
    <AuthCardShell
      badge="Super Admin Password Recovery"
      title="Set New Password"
      description="Create a strong new password for your Pathiq Super Admin account."
      icon={<KeyRound className="h-7 w-7" />}
    >
      {recoveryState.status === 'verifying' && <RecoveryStatusCard variant="verifying" />}

      {recoveryState.status === 'invalid' && (
        <RecoveryStatusCard variant="invalid" message={recoveryState.message} />
      )}

      {recoveryState.status === 'success' && <RecoveryStatusCard variant="success" />}

      {recoveryState.status === 'ready' && (
        <div className="space-y-5">
          <div className="px-3.5 py-2.5 rounded-xl bg-teal-50/80 border border-teal-200 flex items-center gap-2.5 text-xs text-teal-900">
            <ShieldCheck className="h-4 w-4 text-teal-700 shrink-0" />
            <span className="truncate">
              Verified account: <strong className="font-semibold">{recoveryState.email}</strong>
            </span>
          </div>

          {submitError && (
            <div
              role="alert"
              className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-start gap-2.5"
            >
              <AlertCircle className="h-4 w-4 text-rose-600 shrink-0 mt-0.5" />
              <span>{submitError}</span>
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
            <PasswordField
              id="reset-new-password"
              label="New Password"
              autoComplete="new-password"
              hint={`Minimum ${PASSWORD_MIN_LENGTH} characters recommended with letters and numbers.`}
              registration={register('password')}
              error={errors.password?.message}
            />

            <PasswordField
              id="reset-confirm-password"
              label="Confirm New Password"
              autoComplete="new-password"
              registration={register('confirmPassword')}
              error={errors.confirmPassword?.message}
            />

            <button
              type="submit"
              disabled={updatePasswordMutation.isPending}
              className="w-full min-h-[44px] py-3 px-4 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-xl text-sm shadow-md shadow-teal-600/20 transition flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
            >
              {updatePasswordMutation.isPending ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Updating Password...</span>
                </>
              ) : (
                <>
                  <CheckCircle2 className="h-4 w-4" />
                  <span>Update Admin Password</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => router.push(AUTH_ROUTES.LOGIN)}
              className="w-full text-center text-xs font-medium text-slate-500 hover:text-slate-800 transition cursor-pointer"
            >
              Cancel and return to sign in
            </button>
          </form>
        </div>
      )}
    </AuthCardShell>
  );
}
