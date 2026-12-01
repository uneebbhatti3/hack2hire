<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Project rules for coding agents

## Project

UMT ACM hackathon platform: one Next.js full-stack app for all of the society's hackathons. Hiring is an optional per-event feature. "Hack2Hire" is an event brand, not necessarily the platform name.

## Read before you work

1. `docs/PRD.md` (what), `docs/ROLES_AND_PERMISSIONS.md` (who may do what)
2. `docs/ARCHITECTURE.md`, `docs/TRD.md`
3. The doc for your task: DATA_MODEL, API, DESIGN, AUTH_AND_SECURITY
4. `docs/FEATURE_DEVELOPMENT.md` and `docs/TESTING_AND_QA.md`

If documents conflict, security and permission rules win. Stop and ask; do not guess. Items in `docs/DECISIONS.md` marked **Proposed** are defaults the owner can change: tell the owner when a feature depends on one for the first time.

## Stack (do not substitute without approval)

Next.js (App Router) · TypeScript strict · Tailwind CSS · shadcn/ui · Better Auth · Prisma **7** · PostgreSQL in Docker · Route Handlers for the API · TanStack Query (v5) for client-side data fetching · Magic UI and Motion on the landing page only.

## Hard rules

- **Never** install `prisma@latest`, `@prisma/client@latest` or any Prisma 8 package. Pin major 7.
- **UI primitives come only from shadcn/ui.** Never hand-write a button, input, select, dropdown, menu, sheet, dialog, table or similar. Add them with the shadcn MCP or CLI.
- Feature components that _compose_ shadcn primitives (for example `TeamInviteForm`) are allowed.
- Magic UI and `motion` are allowed **only** in `src/features/landing/`.
- 21st.dev is for search and reference. Ask the owner before adding any 21st.dev component.
- Feature-based architecture. Respect the import rules in `docs/ARCHITECTURE.md`.
- Every mutation checks, on the server: session, verified email, role, resource ownership, event phase, and input (Zod). Hiding a button is not security.
- Participants can never create, edit or delete events or any event content.
- Never trust a role, user ID, team leader flag or timestamp sent by the client.
- Never commit secrets. `.env` stays ignored; keep `.env.example` current.
- Never show real company names, logos, statistics, deadlines or hiring promises unless the owner confirms them in writing.

## Workflow for every feature

Follow `docs/FEATURE_DEVELOPMENT.md`. In short:

1. Write a short spec and acceptance criteria.
2. **Baseline QA** with Playwright MCP in a live browser before changing code.
3. Implement in small steps.
4. **Final QA** with Playwright MCP: happy path, errors, permissions, mobile and desktop; check console and network.
5. Debug using `docs/DEBUGGING.md`.
6. Remove temporary logs. Run `npm run check`.
7. Report what was tested and what was not.

## Git

- Work on a feature branch.
- **Do not push** until the feature meets the Definition of Done.
- **Never push without the owner's explicit instruction.**
- No `console.*` in committed code. The only exception is `src/lib/server/logger.ts` (decision D18).
- A Husky pre-commit hook (`.husky/pre-commit`) runs `prettier --write .`, re-stages the formatted files, and rejects the commit if staged `.ts`/`.tsx` files use the type `any`. Never bypass it with `--no-verify`. Use a specific type or `unknown`.

## Honesty

Do not say something works unless you ran it. If an MCP server or tool is unavailable, say so and do not claim browser QA was done.
