# Project Context

@AGENTS.md

## Tech Stack

- **Framework:** Next.js (App Router), React, TypeScript (strict mode)
- **Styling & UI:** Tailwind CSS, shadcn/ui
- **Data & Backend:** [e.g., Drizzle ORM / Prisma, PostgreSQL, Server Actions]

## Commands

- `pnpm dev` — Start development server
- `pnpm build` — Verify production build and static types
- `pnpm lint` — Run ESLint / Biome checks
- `pnpm test` — Run unit tests (use `pnpm test <path>` for single files)

## Architecture & Conventions

- **Routing:** Use App Router (`app/`) exclusively; never create `pages/` files.
- **Components:** Default to React Server Components. Add `"use client"` only at the lowest leaf component requiring browser APIs, state, or event listeners.
- **Mutations:** Prefer Server Actions (`app/actions/`) over Route Handlers (`app/api/`) for form submissions and internal data mutations.
- **Next.js APIs:** Remember that `params`, `searchParams`, `cookies()`, and `headers()` are asynchronous and must be awaited.
- **Directory Layout:**

  - `components/ui/` — Auto-generated shadcn primitives (do not manually edit)
  - `components/` — Shared feature components
  - `lib/` — Database clients, auth utilities, and shared helpers

## Git Commits

- Never add `Co-Authored-By` trailers or AI attribution lines to commit messages or PR descriptions.

## Verification Workflow

- After modifying TypeScript or React files, run `pnpm lint` and `npx tsc --noEmit` to verify there are no type or formatting errors before finishing.
