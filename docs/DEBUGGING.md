# Debugging

## Method

1. Reproduce and write the exact steps.
2. Gather evidence: browser console, network request and response, terminal output, database state.
3. Narrow the layer: UI → request → auth → validation → service → database.
4. State one hypothesis and test it.
5. Fix the root cause, not the symptom.
6. Add a test where practical; rerun the flow and neighbours.
7. Remove temporary logs.

Use Playwright MCP to reproduce and read console and network. If two attempts fail, revisit the hypothesis; do not stack random changes.

## Temporary logs

Prefix with `[debug-temp]`. Never print secrets or personal data. Before commit:

```bash
git grep -nE "console\.|debugger|debug-temp" -- src prisma
```

Review the output; only `logger.ts` (and a deliberate seed-script exception, if approved) may remain. If the seed needs output, use `process.stdout.write`.

## try/catch rules

- Catch where you can **handle, translate or add context**: Route Handler wrapper, email sending, client network calls.
- Do not wrap everything. Never use an empty catch or return success after failure.
- Expected rule failures become typed errors; unexpected ones are logged once on the server with a request ID and return a generic 500.
- Never send stack traces or database errors to users.
- In Next.js, do not swallow `redirect()` or `notFound()`; call them outside `try` or rethrow.
- Add `error.tsx` and `not-found.tsx` boundaries.

## Common checks

| Symptom                    | Check                                                                 |
| -------------------------- | --------------------------------------------------------------------- |
| Prisma client import error | Ran `prisma generate`? Output path?                                   |
| Prisma cannot read URL     | `dotenv/config` in config; `.env`                                     |
| ESM error                  | `"type": "module"`; config file formats                               |
| Database refused           | `docker compose ps`; port in use                                      |
| Session missing            | Base URL, cookies, headers passed to `getSession`, `nextCookies` last |
| No email                   | Mailpit running; SMTP settings                                        |
| 403 or 404                 | Correct account, role, membership, phase                              |
| Hydration warning          | Time, random text or animation differing between server and client    |
| Wrong deadline             | UTC storage and displayed time zone                                   |

## Bug report

Steps · expected · actual · role · time · viewport · console/network evidence (redacted) · severity.
