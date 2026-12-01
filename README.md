# portfolio-nayan

A single-page portfolio for a Full Stack Developer, built with Next.js 16 (App Router), TypeScript, Tailwind CSS v4, and Lucide React.

## Stack

- Next.js 16.4.3 with the App Router and Turbopack
- React 19.3
- TypeScript 5 (strict)
- Tailwind CSS v4 via the `@tailwindcss/turbopack` loader
- Lucide React icons

The site is fully static: all content is imported from local JSON files at build time. There is no backend, database, or external API, and no separate project detail route.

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
- `src/app/page.tsx` — the single page: navbar, hero, about, skills, projects, education, contact, footer
- `src/app/globals.css` — Tailwind import, theme tokens, animations, and global styles
- `src/lib/portfolio-data.ts` — imports and validates the two JSON files
- `src/lib/resume.ts` — resume path configuration
- `src/types/` — shared TypeScript types
- `src/components/sections/` — the page sections
- `src/components/layout/` — navbar, mobile menu, navigation data, footer
- `src/components/ui/` — reusable cards, buttons, tags, and icons
- `public/data/portfolio.json` — profile, skills, education, contact details, and social links
- `public/data/projects.json` — the four portfolio projects
- `public/profil.jpg` — professional profile photo
- `public/` — other static assets

## Content

All portfolio content lives in two JSON files and is imported directly by
`src/lib/portfolio-data.ts`. The module validates their shape at build time;
it does not fetch them over HTTP. To add or change content, edit the JSON —
no component edits are needed for ordinary text, skills, education, or projects.

The homepage sections are, in order: Navbar, Hero, About Me, Technical Skills,
Featured Projects, Education / Background, Contact, Footer. All navigation links
are same-page anchors.

### Navigation

Section links are defined in `src/components/layout/navigation.ts`. When you add
or rename a section, update both that file and the `id` on the matching section.

### Project screenshots

Project images are optional. When a project's `image` field is `null`, the card
shows a graceful fallback (initials). To add a real screenshot:

1. Place an image file at `public/projects/<slug>.jpg` (for example,
   `public/projects/bazar-dor.jpg`).
2. Set the `image` field in `public/data/projects.json` to
   `/projects/<slug>.jpg`.

Every project's GitHub repository and live demo URL are stored in
`public/data/projects.json` and rendered directly on the homepage.

### Resume

The Hero section includes a `Download Resume` button. To wire up a real resume:

1. Place your PDF file in the `public` folder (for example, `public/resume.pdf`).
2. Update `src/lib/resume.ts` — change the `path` field in `RESUME_CONFIG`
   to match your file (for example, `"/resume.pdf"` or `"/docs/resume.pdf"`).
3. When the default path is unchanged, the button shows a placeholder linking
   to the contact section instead of pointing to a nonexistent file.

### Phone and WhatsApp

Contact methods (phone, WhatsApp) are stored in `public/data/portfolio.json`.
When they are absent, only email is shown along with a note explaining how to
add them.

## Deployment

The project works on any Next.js-compatible host, including Vercel.

1. Push the repository to GitHub.
2. In the Vercel dashboard, click "Add New Project" and import the repository.
3. Vercel detects Next.js automatically; no build command changes are needed.
4. Click "Deploy".

`npm run build` must pass before deploying.

### Local production preview

```bash
npm run build
npm run start
```
