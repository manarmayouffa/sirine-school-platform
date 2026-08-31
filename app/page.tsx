import Link from 'next/link';
import Image from 'next/image';
import { siteInfo } from '@/lib/data';

export default function HomePage() {
  return (
    <main>
      <section className="bg-soft py-20">
        <div className="container grid gap-10 xl:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-6">
            <span className="inline-flex rounded-full bg-school/10 px-4 py-2 text-sm font-semibold text-school">
              Bienvenue à Sirine School
            </span>
            <h1 className="text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
              Une plateforme complète pour les parents, les enseignants, et l administration.
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-slate-700">
              Gestion des enseignants, des élèves, des paiements, du suivi des absences, et du progrès scolaire, avec un design moderne et adapté à l école.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/admin" className="rounded-full bg-school px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#162f60]">
                Accéder à l admin
              </Link>
              <Link href="/teacher" className="rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-50">
                Accéder aux enseignants
              </Link>
              <Link href="/parent" className="rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-50">
                Accéder aux parents
              </Link>
            </div>
          </div>

          <div className="rounded-[2rem] bg-white p-8 shadow-card">
            <div className="flex justify-center mb-6">
              <div className="relative w-24 h-24">
                <Image
                  src="/logo.svg"
                  alt="Sirine School Logo"
                  width={96}
                  height={96}
                  className="w-full h-full"
                />
              </div>
            </div>
            <h2 className="text-2xl font-semibold text-slate-900 text-center">Sirine School</h2>
            <p className="mt-4 text-slate-600 text-center">{siteInfo.description}</p>
            <div className="mt-8 space-y-4">
              <div className="rounded-3xl bg-slate-50 p-6">
                <h3 className="text-base font-semibold text-slate-900">Statut actuel</h3>
                <p className="mt-2 text-slate-600">Espace de pilotage pour l école primaire avec suivi des notes, absences et paiements.</p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl bg-slate-50 p-6">
                  <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Version</p>
                  <p className="mt-3 text-2xl font-semibold text-slate-900">1.0</p>
                </div>
                <div className="rounded-3xl bg-slate-50 p-6">
                  <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Utilisateurs</p>
                  <p className="mt-3 text-2xl font-semibold text-slate-900">+260</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
