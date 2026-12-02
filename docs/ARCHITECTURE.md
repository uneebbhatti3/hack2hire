# Architecture: feature-based

## Folder structure

```text
src/
  app/                      # routing only: pages, layouts, API handlers
    (marketing)/page.tsx
    (auth)/login, signup, verify-email, forgot-password, reset-password
    (app)/dashboard, profile, events/[slug], events/[slug]/team, events/[slug]/submit
    (judge)/judge/...
    (organizer)/organizer/...
    api/auth/[...all]/route.ts
    api/v1/...
  features/
    auth/  profile/  events/  teams/  submissions/  judging/  results/  organizer/  landing/
      components/           # compose shadcn primitives
      server/               # service.ts, policy.ts, queries.ts
      schemas/              # Zod
      hooks/  types.ts
      index.ts              # client-safe public exports
      server.ts             # server-only public exports
  components/
    ui/                     # shadcn and Magic UI output
    layout/                 # app shell built from ui primitives
  providers/                # app-wide client providers (TanStack Query)
  lib/
    auth.ts  auth-client.ts  utils.ts  query-client.ts
    server/ db.ts env.ts logger.ts errors.ts api.ts email.ts auth-emails.tsx
    server/emails/          # React Email templates (layout, verification code, welcome)
  (project root) generated/prisma/   # Prisma client, generated, git-ignored
  proxy.ts
prisma/ schema.prisma  migrations/  seed.ts
prisma.config.ts
```

Create folders only when needed.

## Layers

`page or route handler → feature service → policy + queries → Prisma`

## Import rules

- `app` may import from `features`, `components`, `lib`.
- A feature imports another feature only through its `index.ts` or `server.ts`.
- `components` and `lib` never import from `features`.
- Server files start with `import "server-only"`. Client components never import `server.ts`.
- Only `queries.ts`, `service.ts`, seed and auth setup use Prisma.
- `organizer` composes screens and calls other features' services; it does not copy their rules.
- No circular dependencies.

## Requests

- Read: Server Component → get session → service (policy check) → render.
- Write: client form → Route Handler → session → Zod → service (policy, phase, transaction) → typed response.
- Client components fetch and mutate through TanStack Query (`useQuery` / `useMutation`) calling the Route Handlers. Put feature hooks in `features/<name>/hooks/`. Query hooks call the API; they never import `server.ts`. After a mutation, invalidate the affected query keys. Caching is not authorization: every handler still checks session, role, ownership and phase.
- `proxy.ts` only redirects visitors without a session cookie. It is **not** authorization.

## Errors

Services throw typed errors (`ValidationError`, `UnauthorizedError`, `ForbiddenError`, `NotFoundError`, `ConflictError`, `PhaseClosedError`). `lib/server/api.ts` maps them to HTTP responses in one place.

## Why this design

Features can be built and tested one at a time, and permission logic has a known home. A separate backend would add deployment work without a current need.
