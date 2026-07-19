# Dhanloyd Casio — Portfolio

A full-stack developer portfolio built with Next.js 14 (App Router), TypeScript, and Tailwind CSS. Dark, terminal-inspired theme with an animated hero terminal, project showcase for RaidKhalid & Co. and the CAFGU Lending System, and a working contact form (mailto).

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build

```bash
npm run build
npm start
```

## Deploy to Vercel

1. Push this folder to a new GitHub repo.
2. Go to vercel.com → New Project → import the repo.
3. Framework preset: Next.js (auto-detected). No env vars needed.
4. Deploy.

## Editing content

- **Hero terminal lines / role**: `components/Hero.tsx` → `LINES` array.
- **About text**: `components/About.tsx`.
- **Skills**: `components/Skills.tsx` → `groups` array.
- **Work experience**: `components/Experience.tsx` → `roles` array.
- **Projects**: `components/Projects.tsx` → `projects` array. Screenshots live in `public/projects/`.
- **Contact email**: `components/Contact.tsx` → `EMAIL` constant. Also update the footer in `components/Footer.tsx`.
- **Resume file**: replace `public/resume.pdf` with an updated version (keep the same filename, or update the link in `components/Nav.tsx`).

## Notes

- Fonts (Space Grotesk, Inter, JetBrains Mono) load via `next/font/google` at build time — this requires internet access during `npm run build` / `npm run dev` (works fine on Vercel and any normal dev machine).
- The contact form opens the visitor's email client via a `mailto:` link — no backend or email service required.
