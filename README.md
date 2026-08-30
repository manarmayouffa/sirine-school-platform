# Sirine School Platforme

Application Next.js + Tailwind pour une plateforme scolaire primaire.

## Structure

- `app/` - pages d accueil, admin, enseignant, parent
- `components/` - composants UI partagés
- `lib/` - données de démonstration et configuration Prisma
- `app/api/` - endpoints API REST
- `prisma/` - schéma Prisma et seed

## Installation

1. Installer Node.js (recommandé 20+).
2. Ouvrir un terminal dans le dossier du projet.
3. Exécuter :
   ```bash
   npm install
   npm run prisma:generate
   npm run prisma:migrate
   npm run seed
   npm run dev
   ```

## Endpoints API

- `GET /api/school`
- `GET /api/teachers`
- `GET /api/students`
- `GET /api/payments`
- `GET /api/attendances`
- `GET /api/courses`
- `POST /api/courses`
- `GET /api/remarks`
- `POST /api/remarks`

## Notes

Le terminal actuel n a pas Node.js installé, donc l installation et la génération Prisma doivent être faites localement.
