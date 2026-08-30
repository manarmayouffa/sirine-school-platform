'use client';

import { ChangeEvent, FormEvent, useEffect, useState } from 'react';
import MetricCard from '@/components/MetricCard';
import SectionHeader from '@/components/SectionHeader';
import { ProtectedPage } from '@/components/ProtectedPage';
import type { SchoolClass } from '@/lib/types';
import { adminStats, assistants as initialAssistants, classes as initialCourses, payments as initialPayments, staff as initialStaff, students as initialStudents, teachers as initialTeachers } from '@/lib/data';

export default function AdminPage() {
  const [teachers, setTeachers] = useState(initialTeachers);
  const [students, setStudents] = useState(initialStudents);
  const [courses, setCourses] = useState<SchoolClass[]>(initialCourses);
  const [showTeacherForm, setShowTeacherForm] = useState(false);
  const [showStudentForm, setShowStudentForm] = useState(false);
  const [showCourseForm, setShowCourseForm] = useState(false);
  const [teacherName, setTeacherName] = useState('');
  const [teacherSubject, setTeacherSubject] = useState('');
  const [studentName, setStudentName] = useState('');
  const [studentGrade, setStudentGrade] = useState('CP');
  const [courseTitle, setCourseTitle] = useState('');
  const [courseType, setCourseType] = useState('Cours');
  const [courseTeacherId, setCourseTeacherId] = useState(initialTeachers[0]?.id ?? 1);
  const [courseFile, setCourseFile] = useState<File | null>(null);
  const [courseFileName, setCourseFileName] = useState('');

  const [payments, setPayments] = useState(initialPayments);
  const [staff, setStaff] = useState(initialStaff);
  const [assistants, setAssistants] = useState(initialAssistants);

  useEffect(() => {
    fetch('/api/teachers')
      .then((response) => response.json())
      .then(setTeachers)
      .catch(() => setTeachers(initialTeachers));

    fetch('/api/students')
      .then((response) => response.json())
      .then(setStudents)
      .catch(() => setStudents(initialStudents));

    fetch('/api/staff')
      .then((response) => response.json())
      .then(setStaff)
      .catch(() => setStaff(initialStaff));

    fetch('/api/assistants')
      .then((response) => response.json())
      .then(setAssistants)
      .catch(() => setAssistants(initialAssistants));

    fetch('/api/courses-db')
      .then((response) => response.json())
      .then(setCourses)
      .catch(() => setCourses(initialCourses));

    fetch('/api/payments-db')
      .then((response) => response.json())
      .then(setPayments)
      .catch(() => setPayments(initialPayments));
  }, []);

  const addTeacher = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!teacherName || !teacherSubject) return;
    setTeachers((current) => [
      ...current,
      { id: Date.now(), name: teacherName, subject: teacherSubject, status: 'Actif' },
    ]);
    setTeacherName('');
    setTeacherSubject('');
    setShowTeacherForm(false);
  };

  const addStudent = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!studentName) return;
    setStudents((current) => [
      ...current,
      { id: Date.now(), name: studentName, grade: studentGrade, progress: 0 },
    ]);
    setStudentName('');
    setStudentGrade('CP');
    setShowStudentForm(false);
  };

  const addCourse = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!courseTitle) return;
    const teacher = teachers.find((item) => item.id === Number(courseTeacherId));
    setCourses((current) => [
      ...current,
      {
        id: Date.now(),
        title: courseTitle,
        type: courseType,
        teacher: teacher?.name ?? 'Non assigné',
        attachmentName: courseFile?.name,
        attachmentType: courseFile?.type,
        attachmentUrl: courseFile ? URL.createObjectURL(courseFile) : undefined,
      },
    ]);
    setCourseTitle('');
    setCourseType('Cours');
    setCourseTeacherId(initialTeachers[0]?.id ?? 1);
    setCourseFile(null);
    setCourseFileName('');
    setShowCourseForm(false);
  };

  return (
    <ProtectedPage roles={['admin']}>
      <main>
        <section className="container py-12">
        <div className="mb-10 rounded-[2rem] bg-white p-10 shadow-card">
          <SectionHeader
            title="Tableau de bord administrative"
            subtitle="Gestion globale de l établissement"
            actionLabel="Créer un utilisateur"
            actionHref="/admin"
          />
          <p className="mt-4 max-w-2xl text-slate-600">
            Suivez les enseignants, élèves, assistantes, personnels et paiements avec une vue d ensemble claire.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {adminStats.map((item) => (
            <MetricCard
              key={item.label}
              label={item.label}
              value={item.value}
              description={`Total ${item.label.toLowerCase()}`}
            />
          ))}
        </div>

        <div className="mt-8 grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-6">
            <div className="rounded-[2rem] bg-white p-8 shadow-card">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl font-semibold text-slate-900">Enseignants</h2>
                  <p className="mt-2 text-slate-600">Ajouter et suivre les enseignants de Sirine School.</p>
                </div>
                <button
                  onClick={() => setShowTeacherForm((value) => !value)}
                  className="rounded-full bg-school px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#162f60]"
                >
                  {showTeacherForm ? 'Fermer' : 'Ajouter'}
                </button>
              </div>

              {showTeacherForm ? (
                <form onSubmit={addTeacher} className="mt-6 space-y-4 rounded-3xl bg-slate-50 p-6">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="block">
                      <span className="text-sm text-slate-600">Nom</span>
                      <input
                        value={teacherName}
                        onChange={(event: ChangeEvent<HTMLInputElement>) => setTeacherName(event.target.value)}
                        className="mt-2 w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-school"
                        placeholder="Mme. Samira"
                      />
                    </label>
                    <label className="block">
                      <span className="text-sm text-slate-600">Matière</span>
                      <input
                        value={teacherSubject}
                        onChange={(event: ChangeEvent<HTMLInputElement>) => setTeacherSubject(event.target.value)}
                        className="mt-2 w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-school"
                        placeholder="Anglais"
                      />
                    </label>
                  </div>
                  <button className="rounded-3xl bg-school px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#162f60]">
                    Enregistrer
                  </button>
                </form>
              ) : null}

              <div className="mt-6 space-y-4">
                {teachers.map((teacher) => (
                  <div key={teacher.id} className="flex items-center justify-between rounded-3xl bg-slate-50 p-5">
                    <div>
                      <p className="font-semibold text-slate-900">{teacher.name}</p>
                      <p className="text-sm text-slate-500">{teacher.subject}</p>
                    </div>
                    <span className="rounded-full bg-white px-4 py-2 text-sm text-slate-600 shadow-sm">{teacher.status}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[2rem] bg-white p-8 shadow-card">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl font-semibold text-slate-900">Élèves</h2>
                  <p className="mt-2 text-slate-600">Données chargées depuis la base de données.</p>
                </div>
                <span className="rounded-full bg-slate-50 px-4 py-2 text-sm text-slate-600">{students.length} élèves</span>
              </div>
              <div className="mt-6 space-y-4">
                {students.map((student) => (
                  <div key={student.id} className="flex items-center justify-between rounded-3xl bg-slate-50 p-5">
                    <div>
                      <p className="font-semibold text-slate-900">{student.name}</p>
                      <p className="text-sm text-slate-500">Classe {student.grade}</p>
                    </div>
                    <span className="text-sm font-semibold text-school">{student.progress}%</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[2rem] bg-white p-8 shadow-card">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl font-semibold text-slate-900">Personnels</h2>
                  <p className="mt-2 text-slate-600">Données chargées depuis la base de données.</p>
                </div>
                <span className="rounded-full bg-slate-50 px-4 py-2 text-sm text-slate-600">{staff.length} personnels</span>
              </div>
              <div className="mt-6 space-y-4">
                {staff.map((member) => (
                  <div key={member.id} className="flex items-center justify-between rounded-3xl bg-slate-50 p-5">
                    <div>
                      <p className="font-semibold text-slate-900">{member.name}</p>
                      <p className="text-sm text-slate-500">{member.position}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[2rem] bg-white p-8 shadow-card">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl font-semibold text-slate-900">Cours</h2>
                  <p className="mt-2 text-slate-600">Gérez le catalogue de cours de l établissement.</p>
                </div>
                <button
                  onClick={() => setShowCourseForm((value) => !value)}
                  className="rounded-full bg-school px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#162f60]"
                >
                  {showCourseForm ? 'Fermer' : 'Ajouter'}
                </button>
              </div>

              {showCourseForm ? (
                <form onSubmit={addCourse} className="mt-6 space-y-4 rounded-3xl bg-slate-50 p-6">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="block">
                      <span className="text-sm text-slate-600">Titre du cours</span>
                      <input
                        value={courseTitle}
                        onChange={(event: ChangeEvent<HTMLInputElement>) => setCourseTitle(event.target.value)}
                        className="mt-2 w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-school"
                        placeholder="Programmation"
                      />
                    </label>
                    <label className="block">
                      <span className="text-sm text-slate-600">Type</span>
                      <select
                        value={courseType}
                        onChange={(event: ChangeEvent<HTMLSelectElement>) => setCourseType(event.target.value)}
                        className="mt-2 w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-school"
                      >
                        <option>Cours</option>
                        <option>Exercice</option>
                        <option>Atelier</option>
                      </select>
                    </label>
                  </div>
                  <label className="block">
                    <span className="text-sm text-slate-600">Enseignant</span>
                    <select
                      value={courseTeacherId}
                      onChange={(event: ChangeEvent<HTMLSelectElement>) => setCourseTeacherId(Number(event.target.value))}
                      className="mt-2 w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-school"
                    >
                      {teachers.map((teacher) => (
                        <option key={teacher.id} value={teacher.id}>
                          {teacher.name}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="block">
                    <span className="text-sm text-slate-600">Pièce jointe</span>
                    <input
                      type="file"
                      accept=".pdf,image/png,image/jpeg"
                      onChange={(event: ChangeEvent<HTMLInputElement>) => {
                        const file = event.target.files?.[0] ?? null;
                        setCourseFile(file);
                        setCourseFileName(file?.name ?? '');
                      }}
                      className="mt-2 w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-school"
                    />
                    {courseFileName ? (
                      <p className="mt-2 text-sm text-slate-500">Fichier choisi : {courseFileName}</p>
                    ) : null}
                  </label>
                  <button className="rounded-3xl bg-school px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#162f60]">
                    Enregistrer le cours
                  </button>
                </form>
              ) : null}

              <div className="mt-6 space-y-4">
                {courses.map((course) => (
                  <div key={course.id} className="rounded-3xl bg-slate-50 p-5">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <p className="font-semibold text-slate-900">{course.title}</p>
                        <p className="text-sm text-slate-500">{course.type} • {course.teacher}</p>
                      </div>
                      {course.attachmentName ? (
                        <a
                          href={course.attachmentUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="rounded-full bg-school px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#162f60]"
                        >
                          Voir {course.attachmentName}
                        </a>
                      ) : null}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-[2rem] bg-white p-8 shadow-card">
              <h2 className="text-xl font-semibold text-slate-900">Paiements récents</h2>
              <p className="mt-2 text-slate-600">Suivi des transactions pour l école.</p>
              <div className="mt-6 space-y-3">
                {payments.slice(0, 4).map((payment) => (
                  <div key={payment.id} className="rounded-3xl bg-slate-50 p-5">
                    <p className="font-semibold text-slate-900">{payment.student}</p>
                    <p className="mt-1 text-sm text-slate-500">{payment.amount} DT • {payment.method}</p>
                    <p className="mt-2 text-sm font-semibold text-school">{payment.status}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[2rem] bg-white p-8 shadow-card">
              <h2 className="text-xl font-semibold text-slate-900">Assistantes et personnels</h2>
              <p className="mt-2 text-slate-600">Equipe de support et administration.</p>
              <div className="mt-6 space-y-4">
                {assistants.map((assistant) => (
                  <div key={assistant.id} className="rounded-3xl bg-slate-50 p-5">
                    <p className="font-semibold text-slate-900">{assistant.name}</p>
                    <p className="text-sm text-slate-500">{assistant.role}</p>
                  </div>
                ))}
                {staff.map((member) => (
                  <div key={member.id} className="rounded-3xl bg-slate-50 p-5">
                    <p className="font-semibold text-slate-900">{member.name}</p>
                    <p className="text-sm text-slate-500">{member.position}</p>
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
