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
- `src/app/projects/[slug]/page.tsx` — dynamic project detail route
- `src/app/globals.css` — Tailwind import, theme tokens, and global styles
- `src/components/` — layout, section, and reusable UI components
- `src/lib/portfolio-data.ts` — typed JSON fetching and runtime validation
- `src/lib/resume.ts` — resume path configuration
- `src/types/` — shared TypeScript types
- `public/data/portfolio.json` — profile, skills, education, and experience content
- `public/data/projects.json` — the portfolio projects
- `public/profil.jpg` — professional profile photo
- `public/` — other static assets

## Content

Portfolio content lives in `public/data/portfolio.json` and
`public/data/projects.json`. The homepage fetches both files from
`/data/portfolio.json` and `/data/projects.json`, validates their shape, and
caches the result for an hour.

### Project screenshots

Project images are optional. When a project's `image` field is `null`, the card
shows a graceful fallback (initials). To add a real screenshot:

1. Place an image file at `public/projects/<slug>.jpg` (for example,
   `public/projects/bazar-dor.jpg`).
2. Set the `image` field in `public/data/projects.json` to
   `/projects/<slug>.jpg`.

### Resume

The Hero section includes a `Download Resume` button. To wire up a real resume:

1. Place your PDF file in the `public` folder (for example, `public/resume.pdf`).
2. Update `src/lib/resume.ts` — change the `path` field in `RESUME_CONFIG`
   to match your file (for example, `"/resume.pdf"` or `"/docs/resume.pdf"`).
3. When no resume file exists, the button shows a placeholder message instead
   of linking to a nonexistent file.

### Phone and WhatsApp

Contact methods (phone, WhatsApp) are optional. Add them to
`public/data/portfolio.json`:

```json
{
  "phone": "+1234567890",
  "whatsapp": "+1234567890"
}
```

When not provided, only the email contact is shown, along with a note that
phone/WhatsApp details can be added.

Server-side fetches need an absolute URL. The app derives one from the incoming
request host and protocol. For deployments with a fixed public origin, set
`NEXT_PUBLIC_SITE_URL` (for example, `https://example.com`) to override it.

Tailwind is configured through the Turbopack loader in `next.config.ts`; there is no PostCSS config.

## Deployment

This project is ready for deployment on Vercel (or any Next.js-compatible
hosting platform).

### Deploy to Vercel

1. Push the repository to GitHub.
2. In the Vercel dashboard, click "Add New Project" and import the repository.
3. Vercel will detect Next.js automatically. Use the default build settings.
4. If you have a fixed production domain, set the `NEXT_PUBLIC_SITE_URL`
   environment variable in Vercel (for example, `https://your-domain.com`).
5. Click "Deploy".

No build command changes are required. The production build (`npm run build`)
must pass before deploying.

### Local production preview

```bash
npm run build
npm run start
```
