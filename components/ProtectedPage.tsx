'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth, type UserRole } from '@/components/AuthProvider';

export function ProtectedPage({
  children,
  roles,
}: {
  children: React.ReactNode;
  roles: UserRole[];
}) {
  const { user, isAuthenticated } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isAuthenticated) {
      router.replace('/login');
      return;
    }

    if (user && !roles.includes(user.role)) {
      router.replace('/');
    }
  }, [isAuthenticated, router, roles, user]);

  if (!isAuthenticated || !user) {
    return (
      <div className="min-h-screen bg-slate-50 px-6 py-16 text-center">
        <div className="mx-auto max-w-xl rounded-[2rem] bg-white p-10 shadow-card">
          <h1 className="text-2xl font-semibold text-slate-900">Accès sécurisé</h1>
          <p className="mt-4 text-slate-600">Vous devez vous connecter pour accéder à cette page.</p>
        </div>
      </div>
    );
  }

  if (!roles.includes(user.role)) {
    return (
      <div className="min-h-screen bg-slate-50 px-6 py-16 text-center">
        <div className="mx-auto max-w-xl rounded-[2rem] bg-white p-10 shadow-card">
          <h1 className="text-2xl font-semibold text-slate-900">Accès refusé</h1>
          <p className="mt-4 text-slate-600">Vous n'avez pas le rôle nécessaire pour voir cette page.</p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
