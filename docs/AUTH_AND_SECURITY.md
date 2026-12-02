# Authentication and Security

## Better Auth: what it does

Better Auth uses **sessions**: a cookie holds a session token and the session is stored in the database. You do **not** build access or refresh tokens. Session expiry and renewal are handled by Better Auth (default 7 days, refreshed based on `updateAge`).
It does **not** decide who may edit an event or team. That authorization is our code.
Docs: https://better-auth.com/docs/reference/options and https://better-auth.com/docs/integrations/next

## Simple setup

1. `src/lib/auth.ts`: `betterAuth` with `prismaAdapter(prisma, { provider: "postgresql" })`.
2. `emailAndPassword`: enabled, `requireEmailVerification: true`, `revokeSessionsOnPasswordReset: true`.
3. Email verification uses a **6-digit code**, not a link (owner decision, 2026-12-02): the `emailOTP` plugin with `overrideDefaultEmailVerification: true`, `otpLength: 6`, `expiresIn: 300`, `allowedAttempts: 3`, `storeOTP: "hashed"`; plus `emailVerification` with `sendOnSignUp`, `sendOnSignIn`, `autoSignInAfterVerification` and `afterEmailVerification` (sends the welcome email). Templates are React Email components in `src/lib/server/emails/`; `src/lib/server/auth-emails.tsx` pairs each event with its template.
   - **Disable what is unused.** The plugin also exposes passwordless sign-in, code check, password reset and email change by code. Any of these would bypass the password, so they are in `disabledPaths`, and a `hooks.before` rule rejects any `send-verification-otp` request whose `type` is not `email-verification`. Without this, a sign-in code could be created for someone else's account and guessed.
4. Password reset: **not built yet.** When it is, add it deliberately; do not just re-enable the plugin's reset endpoints.
5. `user.additionalFields.platformRole`: default `USER`, **`input: false`**.
6. `rateLimit`: `enabled: true`, `storage: "database"`, stricter rules for sign-in, sign-up and reset. Defaults are off in development. https://better-auth.com/docs/concepts/rate-limit
7. `nextCookies()` as the **last** plugin.
8. Handler: `export const { GET, POST } = toNextJsHandler(auth)` in `api/auth/[...all]/route.ts`.
9. Client: `createAuthClient` from `better-auth/react`.
10. Schema: `npx auth@latest generate` (it cannot load `auth.ts` because of `server-only`, so point it at a temporary copy of the config with the same plugins and fields, then delete the copy), review the diff, then `npm run db:migrate` and `npm run db:generate`. `platformRole` is a Prisma enum. Pin the installed Better Auth version.

Add a server helper `requireUser()` using `auth.api.getSession({ headers: await headers() })`, plus `requireVerified`, `requireOrganizer` and feature policies.

## Route protection

`proxy.ts` (Next.js 16 name for middleware) may check for a cookie to redirect. A cookie check is **not secure by itself**. Every protected page, service and API handler validates the session. Rate limits do not apply to direct `auth.api` server calls.

Rate limits on shared university Wi-Fi can block many real users at one IP. Test this before an event and tune limits.

## Security requirements

| Risk                               | Control                                                                                                                             |
| ---------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| Participant changes event data     | Organizer policy on every event write; negative tests                                                                               |
| Reading another team's data (IDOR) | Load by ID **and** check membership/assignment; return 404 for hidden items                                                         |
| Role escalation                    | `input: false`; strict Zod schemas; no object spread of request bodies into Prisma                                                  |
| Stolen invitation                  | Match the session's verified email; expiry                                                                                          |
| Early problem leak                 | Do not send it to the client before start, including metadata and API data                                                          |
| Late or duplicate submission       | Server time, unique constraint, transaction                                                                                         |
| XSS                                | Render user text as text; no raw HTML; sanitize if Markdown is added                                                                |
| Malicious links                    | Accept `https` only; `rel="noopener noreferrer"`; GitHub field must be a github.com host; **never fetch user URLs from the server** |
| CSRF                               | Keep Better Auth protections; set `trustedOrigins`; check `Origin` on our writes                                                    |
| SQL injection                      | Prisma queries; no unsafe raw SQL                                                                                                   |
| Brute force and spam               | Rate limit auth, invitations, resend and reset                                                                                      |
| Account enumeration                | Same response for existing and unknown emails                                                                                       |
| Secrets leak                       | `.env` ignored; nothing secret in `NEXT_PUBLIC_*`; rotate if exposed                                                                |
| Clickjacking and headers           | CSP (start report-only), `frame-ancestors`, nosniff, referrer policy, HSTS in production                                            |
| Dependency risk                    | Lockfile, `npm audit` review, check new packages                                                                                    |
| Spreadsheet formula injection      | Escape cells beginning with = + - @ in any future export                                                                            |

## Privacy

Show emails only to organizers and teammates. Judges see names and universities, not emails. Hiring opt-in is off by default, explained, per event and changeable; no automatic sharing with companies in v1. Publish a short privacy notice. Check university rules and ask a qualified professional about legal duties.

## Intellectual property

Event rules must state who owns submitted work and what organizers or sponsors may do with it. Have a qualified person review sponsor terms.

## Logging

Never log passwords, tokens, cookies, verification or reset links, invite codes, or full personal records.

## Before an event

Run the permission matrix tests, try direct API calls as the wrong role, check production headers and cookies, confirm backups and review organizer accounts.
