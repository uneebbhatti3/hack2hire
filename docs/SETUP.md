# Local Setup

## Prerequisites

Node.js 22 LTS (recommended), npm, Git, Docker Desktop, Claude Code.

## 1. App

New project: run `npx create-next-app@latest` and choose TypeScript, ESLint, Tailwind, App Router, `src/` directory and `@/*` alias. Create it in a separate folder, then copy these docs in so nothing is overwritten.
Existing frontend: commit first, check versions, then adapt it. Do not rewrite blindly.
Confirm the installed Next.js major version matches TRD.

## 2. Packages (Prisma pinned to 7)

```bash
npm install @prisma/client@7 @prisma/adapter-pg@7 pg dotenv better-auth zod react-hook-form @hookform/resolvers server-only nodemailer
npm install -D prisma@7 tsx @types/pg @types/nodemailer vitest
npm pkg set type=module
npx prisma --version    # must show 7.x
```

Install `motion` when you build the landing page: `npm install motion`.
If your Better Auth version asks for `@better-auth/prisma-adapter`, follow the adapter page for **your** version.

## 3. shadcn

```bash
npx shadcn@latest init
```

Add components only as needed: `npx shadcn@latest add button input`.
Add to `components.json`:

```json
{ "registries": { "@magicui": "https://magicui.design/r/{name}.json" } }
```

(Add the `registries` key to the existing file; do not replace the file.)

## 4. Docker: create `docker-compose.yml`

```yaml
services:
  db:
    image: postgres:19
    environment:
      POSTGRES_USER: ${POSTGRES_USER}
      POSTGRES_PASSWORD: ${POSTGRES_PASSWORD}
      POSTGRES_DB: ${POSTGRES_DB}
    ports: ["127.0.0.1:5433:5432"] # 5433: a local PostgreSQL may own 5432
    volumes: ["hack2hire_pgdata:/var/lib/postgresql"] # 18+ images: mount here, not /data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U $${POSTGRES_USER} -d $${POSTGRES_DB}"]
      interval: 5s
      retries: 10
  mailpit:
    image: axllent/mailpit
    ports: ["127.0.0.1:1025:1025", "127.0.0.1:8025:8025"]
volumes:
  hack2hire_pgdata:
```

## 5. Environment: create `.env.example`, copy to `.env`

```dotenv
POSTGRES_USER=hack2hire
POSTGRES_PASSWORD=change-me-local-only
POSTGRES_DB=hack2hire
DATABASE_URL=postgresql://hack2hire:change-me-local-only@localhost:5433/hack2hire
BETTER_AUTH_SECRET=
BETTER_AUTH_URL=http://localhost:3000
SMTP_HOST=localhost
SMTP_PORT=1025
SMTP_USER=
SMTP_PASSWORD=
EMAIL_FROM=no-reply@example.test
SEED_ORGANIZER_EMAIL=
```

Generate a secret with `npx auth@latest secret`. Ensure `.gitignore` has `.env*`, `!.env.example`, `src/generated/`.

## 6. Prisma

`npx prisma init`, then follow TRD. Set generator output to `../generated/prisma` (relative to the schema, so the client lands in `generated/` at the project root; `src/lib/server/db.ts` imports it by relative path). `prisma.config.ts`:

```ts
import "dotenv/config";
import { defineConfig, env } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: { path: "prisma/migrations", seed: "tsx prisma/seed.ts" },
  datasource: { url: env("DATABASE_URL") },
});
```

Client (`src/lib/server/db.ts`): create `PrismaPg({ connectionString })`, pass it as `adapter`, import from the generated `client` path, and reuse one instance in development. If the seed script imports modules marked `server-only`, create its own client instead.

## 7. Run

```bash
docker compose up -d
npx prisma migrate dev --name init
npx prisma generate
npx prisma db seed     # after the seed script exists
npm run dev
```

App: http://localhost:3000 · Mailbox: http://localhost:8025
The seed marks an **existing, verified** account matching `SEED_ORGANIZER_EMAIL` as organizer (sign up first). It must not create a default password.

## 8. Quality gates

Add ESLint rule `"no-console": "error"`, turned off only for `src/lib/server/logger.ts`. Add the scripts in TRD.

## 9. MCP

See MCP_CONNECTION.md.

## Verify

`docker compose ps` healthy · migration applied · test email appears in Mailpit · `npm run build` passes.
`docker compose down` keeps data; `down -v` **deletes** it.
