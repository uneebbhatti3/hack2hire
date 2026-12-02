# Technical Requirements Document

## Stack

| Area            | Choice                                                                              | Notes                                                                                                                              |
| --------------- | ----------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| Runtime         | Node.js 22 LTS recommended                                                          | Next.js 16 needs 20.9+; Prisma 7 needs 20.19+                                                                                      |
| Framework       | Next.js 16 App Router                                                               | Use the version create-next-app installs; confirm major                                                                            |
| Language        | TypeScript, strict                                                                  | Prisma 7 needs 5.4+                                                                                                                |
| Styling / UI    | Tailwind CSS, shadcn/ui                                                             |                                                                                                                                    |
| Landing effects | Magic UI, `motion` (successor package name to Framer Motion; import `motion/react`) | Landing only                                                                                                                       |
| API             | Route Handlers in `src/app/api`                                                     | "API routes" in App Router                                                                                                         |
| Validation      | Zod                                                                                 | Shared by client and server                                                                                                        |
| Forms           | React Hook Form with shadcn form components                                         |                                                                                                                                    |
| Client data     | TanStack Query v5 (`@tanstack/react-query`)                                         | Provider in `src/providers/providers.tsx`, client factory in `src/lib/query-client.ts`. Server Components still read via services. |
| Auth            | Better Auth + Prisma adapter                                                        |                                                                                                                                    |
| ORM             | Prisma **7** with `@prisma/adapter-pg`                                              | ESM project                                                                                                                        |
| Database        | PostgreSQL 19 in Docker (local)                                                     |                                                                                                                                    |
| Local email     | Mailpit in Docker                                                                   |                                                                                                                                    |
| Quality         | ESLint, `tsc`, Playwright MCP                                                       | Vitest and Playwright Test recommended                                                                                             |

## Prisma 7 requirements

Source: https://www.prisma.io/docs/guides/upgrade-prisma-orm/v7

- `"type": "module"` in `package.json`.
- Generator `provider = "prisma-client"` with a required `output`.
- Database URL lives in `prisma.config.ts`, not the schema's datasource block.
- Load env yourself (`import "dotenv/config"`).
- Pass a `PrismaPg` driver adapter to `PrismaClient`; import the client from the generated path.
- `migrate dev` does **not** run `generate` or seed. Run both explicitly.
- Better Auth's Prisma adapter does not support Prisma 8: https://better-auth.com/docs/adapters/prisma

## Technical rules

- Server Components for reads, calling feature services directly. Do not fetch our own API from the server.
- Mutations go through Route Handlers. No Server Actions for business mutations, so there is one write path.
- Route Handler = authenticate → validate → call service → map result. Business rules live in services.
- Store timestamps in UTC; display Asia/Karachi with the zone shown. Only server time decides deadlines.
- Multi-step writes use transactions. Database constraints back up uniqueness.
- Paginate lists. Select only needed fields; never return raw user rows.
- Read env through one validated module; fail at startup if missing.

## Performance targets (proposed)

Common pages respond within about 1 s and writes within about 2 s under the tested event load. Load numbers are unknown until event size is known. Animations must not delay reading landing text.

## Browser support

Current Chrome, Edge, Firefox, Safari; mobile width 360 px and up.

## npm scripts to create

`dev`, `build`, `start`, `lint`, `typecheck` (`tsc --noEmit`), `test`, `db:generate`, `db:migrate`, `db:seed`, `check` (lint + typecheck + test + build). Set up `test` in Phase 0 as `vitest run --passWithNoTests`; remove that flag once tests exist.
