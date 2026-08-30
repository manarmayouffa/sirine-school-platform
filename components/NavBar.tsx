'use client';

import Link from 'next/link';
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
    <header className="bg-school text-white">
      <div className="container flex flex-wrap items-center justify-between gap-4 py-5">
        <div>
          <Link href="/" className="text-xl font-semibold tracking-tight">
            Sirine School
          </Link>
          <p className="text-sm text-sky-100">Plateforme de gestion scolaire</p>
        </div>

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
