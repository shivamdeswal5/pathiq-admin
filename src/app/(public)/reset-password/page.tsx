import { ResetPasswordForm } from './_components/reset-password-form';

export const metadata = { title: 'New password: Pathiq Admin' };

export default function ResetPasswordPage() {
  return (
    <>
      <h1 className="text-center text-xl font-bold">Choose a new password</h1>
      <ResetPasswordForm />
    </>
  );
}
