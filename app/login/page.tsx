'use client';

import { FormEvent, useEffect, useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/components/AuthProvider';

export default function LoginPage() {
  const { user, login } = useAuth();
  const router = useRouter();
  const [name, setName] = useState('');
  const [role, setRole] = useState<'admin' | 'teacher' | 'parent'>('parent');

  useEffect(() => {
    if (user) {
      const redirect = user.role === 'admin' ? '/admin' : user.role === 'teacher' ? '/teacher' : '/parent';
      router.replace(redirect);
    }
  }, [router, user]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim()) return;
    login({ name: name.trim(), role });
    const redirect = role === 'admin' ? '/admin' : role === 'teacher' ? '/teacher' : '/parent';
    router.push(redirect);
  };

  return (
    <main className="min-h-screen bg-soft py-16">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-lg rounded-[2rem] bg-white p-10 shadow-card">
          <div className="flex justify-center mb-6">
            <div className="relative w-20 h-20">
              <Image
                src="/logo.svg"
                alt="Sirine School Logo"
                width={80}
                height={80}
                className="w-full h-full"
              />
            </div>
          </div>
          <h1 className="text-3xl font-semibold text-slate-900 text-center">Connexion</h1>
          <p className="mt-3 text-slate-600 text-center">Connectez-vous comme administrateur, enseignant ou parent.</p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <label className="block">
              <span className="text-sm text-slate-600">Nom</span>
              <input
                value={name}
                onChange={(event) => setName(event.target.value)}
                className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-school"
                placeholder="Ex : Mme. Amina"
              />
            </label>

            <label className="block">
              <span className="text-sm text-slate-600">Rôle</span>
              <select
                value={role}
                onChange={(event) => setRole(event.target.value as 'admin' | 'teacher' | 'parent')}
                className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-school"
              >
                <option value="admin">Administrateur</option>
                <option value="teacher">Enseignant</option>
                <option value="parent">Parent</option>
              </select>
            </label>

            <button className="w-full rounded-3xl bg-school px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#162f60]">
              Se connecter
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}
