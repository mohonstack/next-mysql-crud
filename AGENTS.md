<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Project

Small single-app Next.js 16 (App Router) + MySQL to-do list demo ("TaskFlow"). Plain JavaScript — no TypeScript, ESLint, test runner, or formatter is configured; don't invent `npm run lint`/`test`/`typecheck` commands, they don't exist.

- `npm run dev` / `npm run build` / `npm run start` are the only scripts (Node 20.9+).
- Setup requires a running MySQL: `mysql -u root -p < schema.sql` (creates DB `crud_app`, table `todos`), then a **gitignored** `.env.local` with `DB_HOST`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`. There is no `.env.example`; the app silently fails to load data without these.
- Routes: `/` (home: welcome + composer + board), `/add` (add-task form + session list), `/tasks` (task board). All page logic is client-side and talks to the API via `fetch`; route handlers live under `app/api/todos/`, DB pool in `lib/db.js`.

## Conventions that differ from defaults

- **All DB access must import `db` from `lib/db.js`.** It memoizes the pool on `globalThis.db` so it survives hot reload, and sets `dateStrings: true` so `DATE` columns come back as `'YYYY-MM-DD'` strings (not JS `Date` objects — no timezone shifts when formatting `due_date`). Calling `mysql.createPool` anywhere else leaks pools during `next dev`.
- Route handlers that touch the DB export `const dynamic = "force-dynamic"` (see `app/api/todos/route.js`) so `next build` doesn't try to query MySQL at build time. Keep this on any new DB-backed route/page or builds fail on machines without DB access.
- In App Router handlers, `params` is a Promise: `const { id } = await params`.
- SQL uses `db.execute` with `?` placeholders (never string interpolation).
- `PATCH /api/todos/[id]` accepts partial bodies (only the fields you send are updated, via a dynamic `SET` clause). `DELETE` always returns `{ ok: true }` even for unknown ids (no existence check) — the client removes items optimistically; match this behavior unless asked otherwise.
- UI lives in `app/components/` (`Navbar`, `Welcome`, `TaskComposer`, `TaskBoard` — owns all task data/ops + celebration, accepts a `refreshKey` prop to refetch after adds — plus `Footer`, `Celebration`) and `app/globals.css` (all theming/3D animations — CSS variables at the top, no CSS framework); `app/page.js` just composes them. Optimistic updates: mutate `todos` state first, roll back if the request fails.

## Other gotchas

- No auth anywhere (see README) — warn before deploying publicly.
- `.next/` is untracked build output; don't commit it. This repo currently has zero commits — everything is untracked.
- Do not remove or edit the two generated `<!-- BEGIN:nextjs-* -->` blocks above; `next dev` re-adds them.
