'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { AlertCircle, ArrowLeft, CheckCircle2, Loader2, Mail, Send } from 'lucide-react';
import { useToast } from '@/components/ui/toast';
import { useForgotPasswordMutation } from '../../../api/auth.mutations';
import {
  forgotPasswordSchema,
  type ForgotPasswordFormValues,
} from '../../../schemas/auth.schema';

interface ForgotPasswordPanelProps {
  initialEmail?: string;
  onBackToLogin: () => void;
}

export function ForgotPasswordPanel({
  initialEmail = '',
  onBackToLogin,
}: ForgotPasswordPanelProps) {
  const { toast } = useToast();
  const forgotMutation = useForgotPasswordMutation();
  const [sentToEmail, setSentToEmail] = useState<string | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordFormValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: initialEmail },
  });

  const onSubmit = async (values: ForgotPasswordFormValues) => {
    setServerError(null);
    setSentToEmail(null);

    try {
      const normalizedEmail = await forgotMutation.mutateAsync(values.email);
      setSentToEmail(normalizedEmail);
      toast.success(
        'Recovery Link Sent',
        `Check ${normalizedEmail} to reset your admin password.`,
      );
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'Unable to send password recovery email.';
      setServerError(message);
    }
  };

  return (
    <div className="space-y-5">
      {serverError && (
        <div
          role="alert"
          className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-start gap-2.5"
        >
          <AlertCircle className="h-4 w-4 text-rose-600 shrink-0 mt-0.5" />
          <span>{serverError}</span>
        </div>
      )}

      {sentToEmail && (
        <div
          role="status"
          className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs flex items-start gap-2.5"
        >
          <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="font-semibold">Password reset link dispatched</p>
            <p className="text-emerald-800/90 leading-relaxed">
              We sent a recovery link to <span className="font-semibold">{sentToEmail}</span>.
              Open the link in this browser to set a new password.
            </p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
        <div>
          <label
            htmlFor="forgot-email"
            className="block text-xs font-semibold text-slate-700 mb-1.5"
          >
            Authorized Admin Email
          </label>
          <div className="relative">
            <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none" />
            <input
              id="forgot-email"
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

        <button
          type="submit"
          disabled={forgotMutation.isPending}
          className="w-full min-h-[44px] py-3 px-4 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-xl text-sm shadow-md shadow-teal-600/20 transition flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
        >
          {forgotMutation.isPending ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Sending Recovery Email...</span>
            </>
          ) : (
            <>
              <Send className="h-4 w-4" />
              <span>Send Recovery Link</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={onBackToLogin}
          className="w-full min-h-[44px] py-2.5 px-4 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl text-xs transition flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Sign In</span>
        </button>
      </form>
    </div>
  );
}
