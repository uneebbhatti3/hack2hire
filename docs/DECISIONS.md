# Decisions

**Confirmed** = stated by the owner. **Proposed** = default written into these docs; change it here first, then update affected docs.

## Confirmed

- Next.js full stack with TypeScript; Route Handlers for the API.
- Prisma 7 (not 8), PostgreSQL, Docker for the database.
- PostgreSQL 19 (`postgres:19`, Debian image) in Docker with the named volume `hack2hire_pgdata`, host port 5433 (owner asked for the latest version, 2026-12-02). Docker Compose is in `docker-compose.yml`; managed hosts may lag, so check the production version when D20 is decided.
- Better Auth.
- Email verification is a 6-digit code (Better Auth `emailOTP`), not a link (owner, 2026-12-02). Password reset is not built yet. Auth pages live in `src/app/(auth)`: `/login`, `/signup`, `/verify-email`.
- Light and dark themes with the shadcn theme toggle (changed D17, 2026-11-30); both themes must be tested.
- Palette (owner asked for a better colour scheme, 2026-11-30): brand blue `--brand` taken from the logo (also `--primary`) with a cyan partner `--brand-2` for gradients; light theme on cool slate neutrals, dark theme on neutral blacks (owner asked to drop the purple tint); one-click light/dark toggle button. Landing copy describes the platform in the present tense, with no "in progress" or "not open yet" messaging (owner request, 2026-11-30). Tokens live in `src/app/globals.css`.
- TanStack Query v5 for client-side data fetching and mutations.
- shadcn/ui only for components; Magic UI and Motion for the landing page.
- shadcn, 21st.dev and Magic UI tooling over MCP; Playwright for live browser QA.
- Feature-based architecture.
- One team leader joins and adds members; every member has a profile.
- Participants cannot edit events; they edit only their own profile.
- All future UMT ACM hackathons use the platform; hiring is optional.
- No push before a feature is complete; no leftover console logs.

## Proposed

| ID  | Decision                                                                                                                                                                     | Why / alternative                                                                            |
| --- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| D1  | Single society, many events. No multi-university management. Profiles record university.                                                                                     | Other universities are unconfirmed.                                                          |
| D2  | Events default to **unlisted**. Eligibility is separate: anyone with link, invite code, or email domain.                                                                     | A link alone is not access control.                                                          |
| D3  | Email + password with required email verification.                                                                                                                           | Prevents claiming another person's invitation. Alternative: Google sign-in.                  |
| D4  | Invitation requires the member to accept. The leader cannot silently add anyone.                                                                                             | Consent and privacy.                                                                         |
| D5  | Leader may cancel a **pending** invitation. Only an organizer removes an accepted member or changes the leader.                                                              | Fixes typos while keeping "no edits". Alternative: leader manages until registration closes. |
| D6  | Leader submits once after a review step; organizer may reopen before the deadline.                                                                                           | Matches "no edits". Common alternative: editable until deadline. **Decide before Phase 4.**  |
| D7  | Team size set per event; default minimum 1, maximum 4.                                                                                                                       | Use minimum 2 if solo teams are not allowed.                                                 |
| D8  | Creating a team, inviting, accepting/declining, submitting, hiring opt-in and the optional working-role label are allowed participant actions in addition to profile edits.  | Without these, the required flows cannot work.                                               |
| D9  | At least 2 judges per submission, configurable.                                                                                                                              | Reduces single-judge bias; needs enough judges.                                              |
| D10 | Scores 0–10 per criterion; weights total 100; final score is the mean of judges' weighted scores.                                                                            | Judge strictness differs; give all finalists the same judges where possible.                 |
| D11 | Ties: higher mean on the first-priority criterion, then a recorded organizer/judge-panel decision.                                                                           | Publish this in event rules.                                                                 |
| D12 | Judges see member names and universities. Blind judging is later work.                                                                                                       | Matches the original request.                                                                |
| D13 | Links only; no file uploads.                                                                                                                                                 | Less security and storage work.                                                              |
| D14 | No real-time features; refresh or light polling.                                                                                                                             | Simpler.                                                                                     |
| D15 | Platform name placeholder: "UMT ACM Hackathons".                                                                                                                             | "Hack2Hire" implies every event hires.                                                       |
| D16 | 21st.dev: reference only; owner approval per added component, landing page only.                                                                                             | Resolves conflict with "shadcn only".                                                        |
| D17 | npm. **Changed 2026-11-30 by the owner:** light and dark themes via shadcn + next-themes (default: system), with the toggle kept; theme tokens only. Was: light theme first. | Both themes must be checked in QA.                                                           |
| D18 | One server logger file may write to console, with no secrets or personal data. All other `console.*` is forbidden.                                                           | Production errors must remain visible. Alternative: a logging library or error service.      |
| D19 | First organizer is created by a seed script from an environment variable.                                                                                                    | No public admin signup.                                                                      |
| D20 | Hosting, production database and production email provider: **undecided**.                                                                                                   | Decide before Phase 8.                                                                       |
