import { LoginForm } from './_components/login-form';

export const metadata = { title: 'Sign in: Pathiq Admin' };

interface LoginPageProps {
  searchParams: Promise<{ error?: string }>;
}

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const { error } = await searchParams; // set by /auth/callback when a reset link could not be used

  return (
    <>
      <div className="text-center space-y-1">
        <h1 className="text-xl font-bold">Pathiq Admin</h1>
        <p className="text-sm text-muted-foreground">For Pathiq staff only</p>
      </div>
      <LoginForm linkProblem={error === 'not-admin' ? 'not-admin' : error ? 'invalid-link' : null} />
    </>
  );
}
