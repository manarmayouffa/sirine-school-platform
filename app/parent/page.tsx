'use client';

import { ChangeEvent, FormEvent, useState } from 'react';
import SectionHeader from '@/components/SectionHeader';
import { ProtectedPage } from '@/components/ProtectedPage';
import { classes as classList, payments as initialPayments, progressHistory, remarks as initialRemarks, students } from '@/lib/data';

const child = students[0];

export default function ParentPage() {
  const [payments, setPayments] = useState(initialPayments);
  const [method, setMethod] = useState('En ligne');
  const [amount, setAmount] = useState(320);
  const [receiptUrl, setReceiptUrl] = useState<string | null>(null);

  const addPayment = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const paymentId = 'P' + (payments.length + 4).toString().padStart(3, '0');
    const date = new Date().toLocaleDateString('fr-FR');
    const newPayment = {
      id: paymentId,
      student: child.name,
      amount,
      status: 'Payé',
      method,
      date,
    };

    setPayments((current) => [
      ...current,
      newPayment,
    ]);

    if (method === 'En ligne') {
      const receiptText = `Reçu de paiement\nID: ${paymentId}\nParent: ${child.name}\nMontant: ${amount} DT\nMode: ${method}\nDate: ${date}`;
      const receiptBlob = new Blob([receiptText], { type: 'text/plain' });
      setReceiptUrl(URL.createObjectURL(receiptBlob));
    }
  };

  return (
    <ProtectedPage roles={['parent']}>
      <main>
        <section className="container py-12">
          <div className="mb-10 rounded-[2rem] bg-white p-10 shadow-card">
          <SectionHeader
            title="Suivi de votre enfant"
            subtitle="Espace parent"
            actionLabel="Payer maintenant"
            actionHref="/parent"
          />
          <p className="mt-4 text-slate-600">Consultez les cours, les absences, les paiements et le progrès scolaire de votre enfant.</p>
        </div>

        <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-6">
            <div className="rounded-[2rem] bg-white p-8 shadow-card">
              <h2 className="text-xl font-semibold text-slate-900">Profil de l enfant</h2>
              <div className="mt-6 flex flex-col gap-4 rounded-3xl bg-slate-50 p-6 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-lg font-semibold text-slate-900">{child.name}</p>
                  <p className="text-sm text-slate-500">Classe {child.grade}</p>
                </div>
                <div className="space-y-1 text-right">
                  <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Progrès</p>
                  <p className="text-3xl font-semibold text-school">{child.progress}%</p>
                </div>
              </div>
            </div>

            <div className="rounded-[2rem] bg-white p-8 shadow-card">
              <h2 className="text-xl font-semibold text-slate-900">Suivi des absences</h2>
              <p className="mt-2 text-slate-600">Voir les dernières présences et absences de la classe.</p>
              <div className="mt-6 rounded-3xl bg-slate-50 p-6">
                <p className="font-semibold text-slate-900">Dernière session</p>
                <p className="mt-2 text-slate-600">Présents: 23 • Absents: 2</p>
              </div>
            </div>

            <div className="rounded-[2rem] bg-white p-8 shadow-card">
              <h2 className="text-xl font-semibold text-slate-900">Cours et devoirs</h2>
              <p className="mt-2 text-slate-600">Les dernières activités et exercices pour votre enfant.</p>
              <div className="mt-6 space-y-4">
                {classList.map((item) => (
                  <div key={item.id} className="rounded-3xl bg-slate-50 p-5">
                    <p className="font-semibold text-slate-900">{item.title}</p>
                    <p className="text-sm text-slate-500">{item.type} • {item.teacher}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-[2rem] bg-white p-8 shadow-card">
              <h2 className="text-xl font-semibold text-slate-900">Remarques de l enseignant</h2>
              <div className="mt-6 space-y-4">
                {initialRemarks.map((item, index) => (
                  <div key={index} className="rounded-3xl bg-slate-50 p-5">
                    <p className="font-semibold text-slate-900">{item.student}</p>
                    <p className="mt-2 text-slate-600">{item.note}</p>
                    <p className="mt-3 text-sm text-slate-500">{item.author}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[2rem] bg-white p-8 shadow-card">
              <h2 className="text-xl font-semibold text-slate-900">Historique des paiements</h2>
              <p className="mt-2 text-slate-600">Payer en ligne ou au bureau et suivre l état des frais.</p>
              <form onSubmit={addPayment} className="mt-6 space-y-4 rounded-3xl bg-slate-50 p-6">
                <label className="block">
                  <span className="text-sm text-slate-600">Montant</span>
                  <input
                    type="number"
                    value={amount}
                    onChange={(event: ChangeEvent<HTMLInputElement>) => setAmount(Number(event.target.value))}
                    className="mt-2 w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-school"
                  />
                </label>
                <label className="block">
                  <span className="text-sm text-slate-600">Méthode</span>
                  <select
                    value={method}
                    onChange={(event: ChangeEvent<HTMLSelectElement>) => setMethod(event.target.value)}
                    className="mt-2 w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-school"
                  >
                    <option>En ligne</option>
                    <option>Au bureau</option>
                  </select>
                </label>
                <button className="rounded-3xl bg-school px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#162f60]">
                  Enregistrer le paiement
                </button>
              </form>
              {receiptUrl ? (
                <div className="mt-4 rounded-3xl bg-slate-50 p-4 text-sm text-slate-700">
                  <p className="font-semibold text-slate-900">Reçu en ligne disponible</p>
                  <a
                    href={receiptUrl}
                    download={`recu-${new Date().toISOString().slice(0, 10)}.txt`}
                    className="mt-3 inline-flex rounded-full bg-school px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#162f60]"
                  >
                    Télécharger le reçu
                  </a>
                </div>
              ) : null}
              <div className="mt-6 space-y-3">
                {payments.slice(-3).reverse().map((payment) => (
                  <div key={payment.id} className="rounded-3xl bg-white p-5 shadow-sm">
                    <p className="font-semibold text-slate-900">{payment.student}</p>
                    <p className="text-sm text-slate-500">{payment.amount} DT • {payment.method}</p>
                    <p className="mt-2 text-sm font-semibold text-school">{payment.status}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[2rem] bg-white p-8 shadow-card">
              <h2 className="text-xl font-semibold text-slate-900">Progrès de l enfant</h2>
              <p className="mt-2 text-slate-600">Visualisez l évolution du progès scolaire.</p>
              <div className="mt-6 space-y-4">
                {progressHistory.map((item) => (
                  <div key={item.month} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <p className="text-sm text-slate-500">{item.month}</p>
                      <p className="text-sm font-semibold text-slate-900">{item.value}%</p>
                    </div>
                    <div className="h-3 overflow-hidden rounded-full bg-slate-200">
                      <div className="h-full rounded-full bg-school" style={{ width: `${item.value}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
    </ProtectedPage>
  );
}
