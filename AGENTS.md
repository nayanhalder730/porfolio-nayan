<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# portfolio-nayan

Single Next.js app, no monorepo. App Router code lives in `src/app`; `@/*` maps to `src/*`.

## Commands

- `npm run dev` — Turbopack dev server (the default; no `--turbopack` flag needed). If a server is already running, `next dev` reports its URL/PID from `.next/dev/lock`; reuse it instead of starting a second one.
- `npm run lint` — ESLint 9 flat config, no file args in the script. Narrow it with `npm run lint -- src/app/page.tsx`.
- `npm run typecheck` — runs `next typegen` then `tsc --noEmit`. `typegen` must run first: `PageProps<"/route">` and `LayoutProps<"/route">` are generated globals (see `src/app/layout.tsx`), never imported or hand-written. `next-env.d.ts` and `.next/types/*` are generated and gitignored; don't edit or commit them.
- `npm run build` — production build. Use `npx next build --debug-prerender` for source-mapped, multi-route prerender diagnostics; never deploy that output.
- No test runner or formatter exists. Do not invent `npm test` or Prettier steps.

## Next.js 16 specifics

- `next.config.ts` enables `cacheComponents` and `partialPrefetching`. Routes are prerendered/streamed, so uncached `fetch`/`connection()` outside `<Suspense>` fails the build. The error lists the trade-offs: stream under `<Suspense>`, cache with `"use cache"` plus `cacheLife`/`cacheTag`, or set `export const instant = false` for a blocking route. Read the linked `/docs/messages/...` page before choosing.
- With `partialPrefetching`, `<Link>` prefetches the route's App Shell. Add `prefetch={true}` only when URL-specific data (`params`, `searchParams`) should also be prefetched.
- Tailwind v4 is wired through the `@tailwindcss/turbopack` loader in `next.config.ts`, not PostCSS. There is no `postcss.config.*`; put global styles and tokens in `src/app/globals.css` (`@import "tailwindcss"`, `@theme inline`) and do not add a PostCSS setup.
- `experimental.agentFeedback` is enabled and telemetry is on. Keep both managed blocks in this file when editing it and commit them; `next dev` restores them.

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, from this file's directory run `npx --no-install next internal agent-feedback-instructions` once without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->
