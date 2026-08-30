export const siteInfo = {
  name: 'Sirine School',
  description: 'Plateforme de gestion pour l école primaire Sirine School',
};

export const adminStats = [
  { label: 'Enseignants', value: 18 },
  { label: 'Élèves', value: 230 },
  { label: 'Assistantes', value: 5 },
  { label: 'Personnels', value: 8 },
];

export const teachers = [
  { id: 1, name: 'Mme. Amina', subject: 'Mathématiques', status: 'Actif' },
  { id: 2, name: 'M. Karim', subject: 'Français', status: 'Actif' },
  { id: 3, name: 'Mme. Leila', subject: 'Sciences', status: 'En congé' },
];

export const assistants = [
  { id: 1, name: 'Nadia', role: 'Assistante pédagogique' },
  { id: 2, name: 'Sana', role: 'Assistante administrative' },
];

export const staff = [
  { id: 1, name: 'M. Hassen', position: 'Directeur' },
  { id: 2, name: 'Mme. Sonia', position: 'Secrétaire' },
];

export const students = [
  { id: 1, name: 'Salma', grade: 'CE2', progress: 78 },
  { id: 2, name: 'Youssef', grade: 'CM1', progress: 85 },
  { id: 3, name: 'Lina', grade: 'CP', progress: 65 },
];

export const attendances = [
  { date: '2026-06-30', present: 22, absent: 3 },
  { date: '2026-07-01', present: 24, absent: 1 },
  { date: '2026-07-02', present: 23, absent: 2 },
];

export const payments = [
  { id: 'P001', student: 'Salma', amount: 320, status: 'Payé', method: 'En ligne' },
  { id: 'P002', student: 'Youssef', amount: 320, status: 'En attente', method: 'Bureau' },
  { id: 'P003', student: 'Lina', amount: 320, status: 'Payé', method: 'En ligne' },
];

export const classes = [
  { id: 1, title: 'Addition et soustraction', type: 'Cours', teacher: 'Mme. Amina' },
  { id: 2, title: 'Lecture d histoires', type: 'Cours', teacher: 'M. Karim' },
  { id: 3, title: 'Exercice : vocabulaire', type: 'Exercice', teacher: 'Mme. Leila' },
];

export const remarks = [
  { student: 'Salma', note: 'Très appliquée en classe.', author: 'Mme. Amina' },
  { student: 'Youssef', note: 'Besoin de pratiquer l orthographe.', author: 'M. Karim' },
];

export const tasks = [
  { id: 1, student: 'Salma', title: 'Réviser la table d addition', due: '2026-07-05', status: 'En cours' },
  { id: 2, student: 'Youssef', title: 'Lire le chapitre 4', due: '2026-07-06', status: 'À faire' },
];

export const progressHistory = [
  { month: 'Mars', value: 68 },
  { month: 'Avril', value: 72 },
  { month: 'Mai', value: 75 },
  { month: 'Juin', value: 78 },
];
