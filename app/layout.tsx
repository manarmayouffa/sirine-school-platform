import type { Metadata } from 'next';
import './globals.css';
import NavBar from '@/components/NavBar';
import { AuthProvider } from '@/components/AuthProvider';

export const metadata: Metadata = {
  title: 'Sirine School - Plateforme',
  description: 'Gestion complète pour l école primaire Sirine School',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>
        <AuthProvider>
          <NavBar />
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
