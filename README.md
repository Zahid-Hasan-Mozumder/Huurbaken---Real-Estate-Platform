# Huurbaken — Direct Buyer of Rented Residential Properties

Official web application for **Huurbaken**, a Dutch direct residential property buyer purchasing rented homes and multi-unit residential buildings directly from property owners.

---

## Tech Stack

- **Framework:** Next.js 16.5 (App Router, Turbopack, Cache Components)
- **UI:** React 19, TypeScript (strict), Tailwind CSS v4
- **Fonts:** `Plus Jakarta Sans` & `Inter` (self-hosted via `next/font/google`)

---

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.  
View the live Brand Identity & Design System preview at [http://localhost:3000/brand](http://localhost:3000/brand).

### Available Scripts

- `npm run dev` — Start the local development server
- `npm run build` — Create a production build
- `npm run start` — Serve the production build
- `npm run lint` — Run ESLint

---

## Brand Guidelines

The full interactive Huurbaken brand guidelines including SVG logo lockups, favicon previews, documented HEX color palette, typography hierarchy, and UI component tokens are available at the **`/brand`** endpoint (`https://example.com/brand`).

---

## Docker Deployment (Port 3009)

Ensure `.env` is configured (see `.env.example`), then build and run using Docker Compose:

```bash
docker compose up -d --build
```

Or build and run the image directly:

```bash
docker build -t huurbaken .
docker run -d --name huurbaken-web -p 3009:3009 --env-file .env huurbaken
```

The application will be exposed on **`http://localhost:3009`**.
