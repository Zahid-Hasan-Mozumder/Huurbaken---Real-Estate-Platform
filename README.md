# Huurbaken

Web application for **Huurbaken**, a Dutch direct buyer of rented residential properties.

## Tech Stack

- **Framework:** Next.js 16 (App Router), React 19, TypeScript
- **Styling:** Tailwind CSS v4
- **Database:** PostgreSQL with Prisma ORM
- **Storage:** S3-compatible object storage (MinIO / S3)

## Getting Started

1. Copy the environment template and fill in your values:

```bash
cp .env.example .env
```

2. Install dependencies, sync the database schema, and start the dev server:

```bash
npm install
npm run db:push
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Brand Guidelines

Available at `/brand` — interactive brand identity and design system reference covering SVG logo lockups, favicons/app icons, HEX color palette, typography hierarchy, and UI tokens.

## Admin Portal

Available at `/admin` (sign in at `/admin/login` using `ADMIN_USERNAME` and `ADMIN_PASSWORD` from `.env`, backed by JWT cookies):

- **Dashboard (`/admin`):** Overview of property inquiries and portfolio metrics.
- **Properties (`/admin/properties`):** Search, filter, inspect submitted property details and uploaded photos, or remove entries.

## Scripts

- `npm run dev` — Start development server
- `npm run build` — Build for production
- `npm run start` — Start production server
- `npm run lint` — Run ESLint
- `npm run db:generate` — Generate Prisma client
- `npm run db:migrate` — Run database migrations
- `npm run db:push` — Push schema to the database
- `npm run db:studio` — Open Prisma Studio

## Deployment

- **Docker Compose:** Configure `.env` and run `docker compose up -d --build`.
- **CI/CD:** Pushes to `main` build and deploy automatically via [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) using GitHub Actions secrets.
