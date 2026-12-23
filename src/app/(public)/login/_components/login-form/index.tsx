'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { FormError } from '@/components/form/form-error';
import { PasswordField } from '@/components/form/password-field';
import { TextField } from '@/components/form/text-field';
import { Button } from '@/components/ui/button';
import { useSendPasswordReset } from '@/features/auth/send-password-reset/use-send-password-reset';
import { useSignIn } from '@/features/auth/sign-in/use-sign-in';
import { NOT_AN_ADMIN_MESSAGE } from '@/lib/admin-access';
import { loginSchema, type LoginValues } from './login-form.schema';

const LINK_PROBLEMS = {
  'invalid-link': 'That link has expired or was already used. Use “Forgot password?” to get a new one.',
  'not-admin': NOT_AN_ADMIN_MESSAGE,
};

interface LoginFormProps {
  linkProblem: keyof typeof LINK_PROBLEMS | null;
}

export function LoginForm({ linkProblem }: LoginFormProps) {
  const signIn = useSignIn();
  const sendPasswordReset = useSendPasswordReset();
  const { control, handleSubmit, getValues, trigger } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  });

  const submit = handleSubmit((values) => {
    sendPasswordReset.reset();
    signIn.mutate(values);
  });

  const requestReset = async () => {
    signIn.reset();
    if (!(await trigger('email'))) return; // the error shows under the field
    sendPasswordReset.mutate(getValues('email').trim().toLowerCase());
  };

  return (
    <form onSubmit={submit} noValidate className="space-y-4">
      {linkProblem && signIn.isIdle && sendPasswordReset.isIdle && (
        <p role="alert" className="p-3 rounded-lg bg-destructive/10 text-sm text-destructive">
          {LINK_PROBLEMS[linkProblem]}
        </p>
      )}
      <FormError title="You are not signed in" error={signIn.error} />
      <FormError title="The email was not sent" error={sendPasswordReset.error} />
      {sendPasswordReset.isSuccess && (
        <p role="status" className="p-3 rounded-lg bg-emerald-50 text-sm text-emerald-800">
          A link to choose a new password was sent to {sendPasswordReset.variables}. Open it in this browser.
        </p>
      )}
      <TextField name="email" control={control} label="Email" type="email" autoComplete="email" autoFocus />
      <PasswordField name="password" control={control} label="Password" autoComplete="current-password" />
      <Button type="submit" size="lg" disabled={signIn.isPending} className="w-full">
        {signIn.isPending ? 'Signing in…' : 'Sign in'}
      </Button>
      <Button type="button" variant="link" size="sm" onClick={requestReset} disabled={sendPasswordReset.isPending} className="w-full">
        {sendPasswordReset.isPending ? 'Sending…' : 'Forgot password?'}
      </Button>
    </form>
  );
}
