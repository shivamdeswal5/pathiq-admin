import { Suspense } from 'react';
import { Loader2 } from 'lucide-react';
import { LoginForm } from '@/features/auth/components/login-form';

export const metadata = {
  title: 'Super Admin Login — Pathiq Diagnostics',
  description: 'Authorized platform administrator access.',
};

function LoginFallback() {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <Loader2 className="h-8 w-8 text-teal-600 animate-spin" />
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<LoginFallback />}>
      <LoginForm />
    </Suspense>
  );
}
