# portfolio-nayan

Personal portfolio built with Next.js 16 (App Router), TypeScript, Tailwind CSS v4, and Lucide React.

## Stack

- Next.js 16.4.3 with the App Router and Turbopack
- React 19.3
- TypeScript 5 (strict)
- Tailwind CSS v4 via the `@tailwindcss/turbopack` loader
- Lucide React icons

## Scripts

```bash
npm run dev        # start the Turbopack dev server
npm run build      # production build
npm run start      # serve the production build
npm run lint       # ESLint
npm run lint:fix   # ESLint with autofix
npm run typecheck  # generate route types, then run tsc
```

## Structure

- `src/app/layout.tsx` — root layout, fonts, and site metadata
- `src/app/page.tsx` — home route and request-time data loading
- `src/app/globals.css` — Tailwind import, theme tokens, and global styles
- `src/components/` — layout, section, and reusable UI components
- `src/lib/portfolio-data.ts` — typed JSON fetching and runtime validation
- `src/types/` — shared TypeScript types
- `public/data/portfolio.json` — profile, skills, education, and experience content
- `public/data/projects.json` — the six portfolio projects
- `public/` — other static assets

## Content

Portfolio content lives in `public/data/portfolio.json` and
`public/data/projects.json`. The homepage fetches both files from
`/data/portfolio.json` and `/data/projects.json`, validates their shape, and
caches the result for an hour.

Server-side fetches need an absolute URL. The app derives one from the incoming
request host and protocol. For deployments with a fixed public origin, set
`NEXT_PUBLIC_SITE_URL` (for example, `https://example.com`) to override it.

Tailwind is configured through the Turbopack loader in `next.config.ts`; there is no PostCSS config.
