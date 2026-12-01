# Sitemap

Status: Gate 1 draft for owner review · 2026-11-30
Status column: **exists** (built today) · **build now** (needed for the redesign and the first event's sign-up path) · **later** (a later phase; not linked from navigation until it works).

Compared with `docs/ARCHITECTURE.md`: same route groups. Additions: `/events` list, `/events/[slug]/results`, `/privacy`, `/rules`, `/contact`. Removed from the brief: a separate `/how-it-works` page — the participant journey fits on the landing page as an anchored section (`/#how-it-works`).

## Public

| Route                         | Purpose                                                                                                                                | Access                                                                          | Entry points             | Next actions                                        | Status                                                               |
| ----------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- | ------------------------ | --------------------------------------------------- | -------------------------------------------------------------------- |
| `/`                           | Explain the platform; surface the next public event; journey; sign-up prerequisites                                                    | Everyone                                                                        | Direct, shared links     | View event · Create account · Log in                | exists (to be redesigned)                                            |
| `/events`                     | Public events: Open, Upcoming, Past                                                                                                    | Everyone; PUBLIC + PUBLISHED only                                               | Header "Events", landing | Open an event                                       | later (Phase 2)                                                      |
| `/events/[slug]`              | One page: overview, timeline, eligibility, team rules, what to submit, judging, prizes, hiring notice (if enabled), event FAQ, contact | Everyone for PUBLISHED (public or unlisted); DRAFT → not-found unless organizer | `/events`, shared link   | Create account to join · Create team · View my team | later (Phase 2)                                                      |
| `/events/[slug]/results`      | Published results                                                                                                                      | Same visibility as the event, only after RESULTS_PUBLISHED                      | Event page               | —                                                   | later (Phase 6)                                                      |
| `/privacy`                    | What is collected, who sees what, retention                                                                                            | Everyone                                                                        | Footer, sign-up          | —                                                   | build now (**owner-reviewed text needed**)                           |
| `/rules`                      | Platform-wide conduct and terms                                                                                                        | Everyone                                                                        | Footer, event pages      | —                                                   | build now (**owner-reviewed text needed**)                           |
| `/contact`                    | How to reach the organizers                                                                                                            | Everyone                                                                        | Footer                   | —                                                   | build now, or replace with a `mailto:` once the address is confirmed |
| `/sitemap.xml`, `/robots.txt` | Indexing                                                                                                                               | —                                                                               | —                        | Lists `/`, `/events`, public event pages only       | later (Phase 2)                                                      |

## Auth

| Route                                 | Purpose                                                                                          | Status          |
| ------------------------------------- | ------------------------------------------------------------------------------------------------ | --------------- |
| `/signup`                             | Create account (name, email, password); context from event or invitation, verified on the server | later (Phase 1) |
| `/login`                              | Sign in; honours validated `next`                                                                | later (Phase 1) |
| `/verify-email`                       | Result of the verification link; resend; expired/used states                                     | later (Phase 1) |
| `/forgot-password`, `/reset-password` | Password reset; neutral responses                                                                | later (Phase 1) |

`next` rule: accept only values that start with a single `/`, contain no `//`, `\`, scheme or host, and match a known route pattern. Anything else falls back to `/dashboard`.

## Participant (signed in, verified)

| Route                   | Purpose                                                           | Status                                 |
| ----------------------- | ----------------------------------------------------------------- | -------------------------------------- |
| `/dashboard`            | Next required action and deadline; pending invitations; my events | later (Phase 1 shell, Phase 3 content) |
| `/profile`              | Own profile; returns to `next` when complete                      | later (Phase 1)                        |
| `/events/[slug]/team`   | Create team; leader: invite, cancel, readiness; member: team view | later (Phase 3)                        |
| `/events/[slug]/submit` | Form → review → confirmation → read-only view                     | later (Phase 4, after D6 confirmed)    |

## Judge (invited only)

| Route                     | Purpose                                        | Status          |
| ------------------------- | ---------------------------------------------- | --------------- |
| `/judge`                  | Invitations, assignments, progress             | later (Phase 5) |
| `/judge/assignments/[id]` | Project view and scoring; conflict declaration | later (Phase 5) |

## Organizer (internal)

| Route                    | Purpose                                                                 | Status             |
| ------------------------ | ----------------------------------------------------------------------- | ------------------ |
| `/organizer/events`      | All events incl. drafts                                                 | later (Phase 2)    |
| `/organizer/events/new`  | Create draft                                                            | later (Phase 2)    |
| `/organizer/events/[id]` | Edit + publish checklist; tabs: teams, judges, progress, results, audit | later (Phases 2–6) |

## Shared states

| State                           | When                                                         | Behaviour                                                                 |
| ------------------------------- | ------------------------------------------------------------ | ------------------------------------------------------------------------- |
| Not found                       | Unknown slug, DRAFT event for non-organizer, hidden resource | Same 404 page; never reveals that a draft exists                          |
| No access                       | Signed in but not permitted (e.g. member opens submit)       | 403 page explaining what they can do instead, with a link back            |
| Signed out                      | Protected route                                              | Redirect to `/login?next=<validated path>`                                |
| Unverified / profile incomplete | Participant route                                            | Redirect to verification notice or `/profile?next=…`                      |
| Closed                          | Registration or submission window closed                     | Page stays readable; action replaced with the reason and the closing time |
| Error                           | Unexpected failure                                           | Generic message, retry, no stack traces or IDs                            |

## Navigation rules

- Header (signed out): Events*, How it works (`/#how-it-works`), FAQ (`/#faq`), Log in*, Sign up*. Signed in: Events*, Dashboard*, account menu.
- Footer: Contact*, Privacy*, Rules*.
- *Shown only once the route works. Today none of the starred routes exist, so they must not be linked (the current header and CTA link to `/login` and `/signup`, which 404 — to be fixed).
- Mobile uses the shadcn Sheet.

## Diagram

```mermaid
flowchart TD
  L["/ landing"] --> E["/events"]
  L --> S["/signup"]
  L --> LI["/login"]
  E --> EV["/events/[slug]"]
  EV -->|signed out| S
  EV -->|signed in| T["/events/[slug]/team"]
  S --> V["/verify-email"]
  V --> P["/profile"]
  LI --> D["/dashboard"]
  P -->|validated next| EV
  P --> D
  D -->|accept invitation| T
  T --> SU["/events/[slug]/submit"]
  EV --> R["/events/[slug]/results"]
  LI --> J["/judge"]
  J --> JA["/judge/assignments/[id]"]
  LI --> O["/organizer/events"]
  O --> OE["/organizer/events/[id]"]
  L --> PR["/privacy"] & RU["/rules"] & C["/contact"]

  classDef exists fill:#d1fae5,stroke:#065f46;
  classDef now fill:#fef3c7,stroke:#92400e;
  class L exists;
  class PR,RU,C now;
```

Green = exists · amber = build now · uncoloured = later phase.
