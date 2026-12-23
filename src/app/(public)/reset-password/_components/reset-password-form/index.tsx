'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { FormError } from '@/components/form/form-error';
import { PasswordField } from '@/components/form/password-field';
import { Button } from '@/components/ui/button';
import { useSetPassword } from '@/features/auth/set-password/use-set-password';
import { useAuthContext } from '@/providers/auth-provider';
import { resetPasswordSchema, type ResetPasswordValues } from './reset-password-form.schema';

/** Reached through the emailed link, which has already signed the admin in (/auth/callback). */
export function ResetPasswordForm() {
  const { adminEmail, isLoading } = useAuthContext();
  const setPassword = useSetPassword();
  const { control, handleSubmit } = useForm<ResetPasswordValues>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { password: '', confirmPassword: '' },
  });

  if (isLoading) return <p className="text-center text-sm text-muted-foreground">Checking your link…</p>;
  if (!adminEmail) {
    return (
      <div className="space-y-4 text-center">
        <p className="text-sm text-muted-foreground">Open this page from the link in your email. It works once and expires soon.</p>
        <Button asChild variant="outline">
          <Link href="/login">Back to sign in</Link>
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(({ password }) => setPassword.mutate(password))} noValidate className="space-y-4">
      <p className="text-center text-sm text-muted-foreground">For {adminEmail}</p>
      <FormError title="The password was not changed" error={setPassword.error} />
      <PasswordField name="password" control={control} label="New password" autoComplete="new-password" autoFocus />
      <PasswordField name="confirmPassword" control={control} label="Repeat the password" autoComplete="new-password" />
      <Button type="submit" size="lg" disabled={setPassword.isPending} className="w-full">
        {setPassword.isPending ? 'Saving…' : 'Save password'}
      </Button>
    </form>
  );
}
