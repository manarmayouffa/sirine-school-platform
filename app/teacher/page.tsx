'use client';

import { ChangeEvent, FormEvent, useState } from 'react';
import SectionHeader from '@/components/SectionHeader';
import { ProtectedPage } from '@/components/ProtectedPage';
import { attendances as attendanceList, classes as initialClasses, remarks as initialRemarks } from '@/lib/data';

export default function TeacherPage() {
  const [attendances, setAttendances] = useState(attendanceList);
  const [date, setDate] = useState('2026-07-03');
  const [present, setPresent] = useState(24);
  const [absent, setAbsent] = useState(2);
  const [classes, setClasses] = useState(initialClasses);
  const [remarks, setRemarks] = useState(initialRemarks);
  const [lessonTitle, setLessonTitle] = useState('');
  const [lessonType, setLessonType] = useState('Cours');
  const [remarkStudent, setRemarkStudent] = useState('Salma');
  const [remarkText, setRemarkText] = useState('');

  const addAttendance = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setAttendances((current) => [...current, { date, present, absent }]);
  };

  const addLesson = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!lessonTitle) return;
    setClasses((current) => [
      ...current,
      { id: Date.now(), title: lessonTitle, type: lessonType, teacher: 'Vous' },
    ]);
    setLessonTitle('');
  };

  const addRemark = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!remarkText) return;
    setRemarks((current) => [
      ...current,
      { student: remarkStudent, note: remarkText, author: 'Vous' },
    ]);
    setRemarkText('');
  };

  return (
    <ProtectedPage roles={['teacher']}>
      <main>
        <section className="container py-12">
          <div className="mb-10 rounded-[2rem] bg-white p-10 shadow-card">
          <SectionHeader
            title="Suivi des classes et présence"
            subtitle="Espace enseignant"
            actionLabel="Enregistrer présence"
            actionHref="/teacher"
          />
          <p className="mt-4 text-slate-600">Enregistrez les présences, partagez des cours et laissez des remarques pour les élèves.</p>
        </div>

        <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-6">
            <div className="rounded-[2rem] bg-white p-8 shadow-card">
              <h2 className="text-xl font-semibold text-slate-900">Présence des élèves</h2>
              <p className="mt-2 text-slate-600">Ajouter un point de présence pour la journée.</p>
              <form onSubmit={addAttendance} className="mt-6 space-y-4 rounded-3xl bg-slate-50 p-6">
                <div className="grid gap-4 sm:grid-cols-3">
                  <label className="block">
                    <span className="text-sm text-slate-600">Date</span>
                    <input
                      type="date"
                      value={date}
                      onChange={(event: ChangeEvent<HTMLInputElement>) => setDate(event.target.value)}
                      className="mt-2 w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-school"
                    />
                  </label>
                  <label className="block">
                    <span className="text-sm text-slate-600">Présents</span>
                    <input
                      type="number"
                      min={0}
                      value={present}
                      onChange={(event: ChangeEvent<HTMLInputElement>) => setPresent(Number(event.target.value))}
                      className="mt-2 w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-school"
                    />
                  </label>
                  <label className="block">
                    <span className="text-sm text-slate-600">Absents</span>
                    <input
                      type="number"
                      min={0}
                      value={absent}
                      onChange={(event: ChangeEvent<HTMLInputElement>) => setAbsent(Number(event.target.value))}
                      className="mt-2 w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-school"
                    />
                  </label>
                </div>
                <button className="rounded-3xl bg-school px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#162f60]">
                  Ajouter la présence
                </button>
              </form>

              <div className="mt-6 space-y-4">
                {attendances.slice(-3).reverse().map((item) => (
                  <div key={item.date} className="rounded-3xl bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="font-semibold text-slate-900">{item.date}</p>
                        <p className="text-sm text-slate-500">Présents: {item.present} • Absents: {item.absent}</p>
                      </div>
                      <span className="rounded-full bg-school/10 px-4 py-2 text-sm font-semibold text-school">{item.present + item.absent} élèves</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[2rem] bg-white p-8 shadow-card">
              <h2 className="text-xl font-semibold text-slate-900">Cours & exercices</h2>
              <p className="mt-2 text-slate-600">Ajoutez du contenu pédagogique accessible aux parents et élèves.</p>
              <form onSubmit={addLesson} className="mt-6 space-y-4 rounded-3xl bg-slate-50 p-6">
                <label className="block">
                  <span className="text-sm text-slate-600">Titre du cours</span>
                  <input
                    value={lessonTitle}
                    onChange={(event: ChangeEvent<HTMLInputElement>) => setLessonTitle(event.target.value)}
                    className="mt-2 w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-school"
                    placeholder="Nouvelle leçon..."
                  />
                </label>
                <label className="block">
                  <span className="text-sm text-slate-600">Type</span>
                  <select
                    value={lessonType}
                    onChange={(event: ChangeEvent<HTMLSelectElement>) => setLessonType(event.target.value)}
                    className="mt-2 w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-school"
                  >
                    <option>Cours</option>
                    <option>Exercice</option>
                    <option>Devoir</option>
                  </select>
                </label>
                <button className="rounded-3xl bg-school px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#162f60]">
                  Publier
                </button>
              </form>

              <div className="mt-6 space-y-4">
                {classes.map((lesson) => (
                  <div key={lesson.id} className="rounded-3xl bg-slate-50 p-5">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="font-semibold text-slate-900">{lesson.title}</p>
                        <p className="text-sm text-slate-500">{lesson.type} • {lesson.teacher}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-[2rem] bg-white p-8 shadow-card">
              <h2 className="text-xl font-semibold text-slate-900">Remarques</h2>
              <p className="mt-2 text-slate-600">Partagez des retours personnalisés pour chaque élève.</p>
              <form onSubmit={addRemark} className="mt-6 space-y-4 rounded-3xl bg-slate-50 p-6">
                <label className="block">
                  <span className="text-sm text-slate-600">Élève</span>
                  <input
                    value={remarkStudent}
                    onChange={(event: ChangeEvent<HTMLInputElement>) => setRemarkStudent(event.target.value)}
                    className="mt-2 w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-school"
                    placeholder="Nom de l'élève"
                  />
                </label>
                <label className="block">
                  <span className="text-sm text-slate-600">Remarque</span>
                  <textarea
                    value={remarkText}
                    onChange={(event: ChangeEvent<HTMLTextAreaElement>) => setRemarkText(event.target.value)}
                    className="mt-2 w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-school"
                    rows={4}
                    placeholder="Commentaires sur le comportement ou le travail..."
                  />
                </label>
                <button className="rounded-3xl bg-school px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#162f60]">
                  Enregistrer la remarque
                </button>
              </form>

              <div className="mt-6 space-y-4">
                {remarks.slice(-4).reverse().map((item, index) => (
                  <div key={index} className="rounded-3xl bg-slate-50 p-5">
                    <p className="font-semibold text-slate-900">{item.student}</p>
                    <p className="mt-2 text-slate-600">{item.note}</p>
                    <p className="mt-3 text-sm text-slate-500">{item.author}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[2rem] bg-white p-8 shadow-card">
              <h2 className="text-xl font-semibold text-slate-900">Action rapide</h2>
              <div className="mt-6 grid gap-4">
                <button className="rounded-3xl bg-slate-50 px-5 py-4 text-left font-semibold text-slate-900 transition hover:bg-slate-100">
                  Ouvrir la liste d absences
                </button>
                <button className="rounded-3xl bg-slate-50 px-5 py-4 text-left font-semibold text-slate-900 transition hover:bg-slate-100">
                  Publier une mise à jour de classe
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
    </ProtectedPage>
  );
}

