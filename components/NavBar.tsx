'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/components/AuthProvider';

export default function NavBar() {
  const { user, logout, isAuthenticated } = useAuth();
  const router = useRouter();

  const nav = [
    { href: '/', label: 'Accueil' },
    { href: '/admin', label: 'Admin' },
    { href: '/teacher', label: 'Enseignant' },
    { href: '/parent', label: 'Parents' },
  ];

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  return (
    <header className="bg-school text-white shadow-lg">
      <div className="container flex flex-wrap items-center justify-between gap-4 py-4">
        <Link href="/" className="flex items-center gap-3">
          <div className="relative w-12 h-12">
            <Image
              src="/logo.svg"
              alt="Sirine School Logo"
              width={50}
              height={50}
              className="w-full h-full"
            />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight">Sirine School</h1>
            <p className="text-xs text-sky-100">Plateforme de gestion</p>
          </div>
        </Link>

        <div className="flex flex-wrap items-center gap-3">
          <nav className="flex flex-wrap gap-3">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-full border border-white/20 px-4 py-2 text-sm transition hover:bg-white/10"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          {isAuthenticated ? (
            <div className="flex items-center gap-3 rounded-full bg-white/10 px-4 py-2 text-sm">
              <span>Bonjour, {user?.name}</span>
              <button
                type="button"
                onClick={handleLogout}
                className="rounded-full border border-white/30 bg-white/10 px-4 py-2 text-sm transition hover:bg-white/20"
              >
                Déconnexion
              </button>
            </div>
          ) : (
            <Link
              href="/login"
              className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm transition hover:bg-white/10"
            >
              Connexion
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
