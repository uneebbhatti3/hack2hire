# User Stories

Status: Gate 1 draft for owner review · 2026-11-30
Priority: **P0** needed for the first real event · **P1** needed soon after · **P2** later.
Phase refers to `docs/PROJECT_IMPLEMENTATION.md`. "Exists" means built and tested in this repo today.

> Today only the landing page exists. No database, auth, events or teams are built. Every story below except V-0 depends on later phases.

## Visitor

### V-0 Understand the platform (P0 · `/` · Phase 7 · partly exists)

As a first-time visitor, I want to understand what this is and who runs it, so I can decide whether it is for me.

- Given I open `/`, when the page loads, then within the first screen I can read that this is UMT ACM's platform for its hackathons and what I can do here.
- Given there is no public event, when I read the page, then I am told plainly that no event is open, and whether creating an account is useful now.

### V-1 See open and upcoming events (P0 · `/`, `/events` · Phase 2)

As a student hearing about UMT ACM hackathons, I want to see open and upcoming events so I can decide whether to join.

- Given at least one event is PUBLISHED with visibility PUBLIC, when I open `/events`, then I see it grouped as Open, Upcoming or Past, with name, status, dates and time zone, eligibility summary, team size and mode.
- Given an event is UNLISTED or DRAFT, when I open `/`, `/events`, `sitemap.xml` or search metadata, then it never appears.
- Given no public event exists, when I open `/events`, then I see an honest empty state and no fabricated events.

### V-2 Read an event before signing up (P0 · `/events/[slug]` · Phase 2)

As a student opening a shared event link, I want dates, eligibility, team size, rules, deliverables and judging before signing up.

- Given a PUBLISHED event (public or unlisted), when I open its link signed out, then I see overview, timeline with time zone, eligibility, team size, mode and venue, what to submit, judging criteria, prizes if any, hiring notice only if enabled, event FAQ and contact.
- Given the event has not started, when the page or any API response is sent, then problem statements are not included in HTML, RSC payload, metadata or API data.
- Given the event is UNLISTED, then the page has `noindex` and is absent from every list.
- Given the event is DRAFT or does not exist, then I get the same not-found page (no leak that it exists).
- Given registration is open, then the primary action is "Create an account to join" (signed out) or "Create a team" (signed in and eligible).

### V-3 Honest state when nothing is open (P0 · `/`, `/events` · Phase 2)

As a visitor with no open event, I want to be told that honestly and to understand whether an account is useful yet.

- Given no event is open, then the page says so and states what an account allows now (complete a profile; accept an invitation if one arrives). No countdowns or "coming soon" claims.

## New participant

### P-1 Know what sign-up requires (P0 · `/signup` · Phase 1)

Before signing up, I want to know what is required and what happens next.

- Given I open `/signup`, then beside the form I see: what the account is for, the steps after submitting (verify email → complete profile → join or accept a team), and a link to `/privacy`.
- The form asks only for what Better Auth needs now (name, email, password). No role selector.
- Given I submit an email that already has an account, then I see the same neutral message as for a new email (no account enumeration).

### P-2 Context-aware sign-up (P0 · `/signup` · Phase 1–3)

- Given I came from an event page, when `/signup` loads, then it says "Create an account to join <event name>", where the event is loaded on the server from a validated slug, never from URL text.
- Given I came from an invitation link and I am entitled to see it, then I see the team, event and the email address I must use. Given I am not entitled, I see only a generic message.

### P-3 Return to where I came from (P0 · `/signup`, `/verify-email`, `/login`, `/profile` · Phase 1)

After verifying my email and completing my profile, I want to return to the event I came from.

- Given a `next` value, when it is a same-site relative path that passes validation, then I return to it after sign-up, verification, login and profile completion; otherwise I go to `/dashboard`.
- Given I verify on another device or browser, when I later log in on the first device, then my pending invitations still appear on `/dashboard`.
- Given a verification link has expired or was used, then I see a clear message and a "Send a new link" action (rate limited, neutral response).

### P-4 Complete my profile (P0 · `/profile` · Phase 1)

- Given I am verified but my profile is incomplete, when I open any participant page, then I am guided to `/profile` with the reason and the place I will return to.
- Only my own profile is editable (FR-3).

## Team leader

### L-1 Create a team and invite (P0 · `/events/[slug]/team` · Phase 3)

- Given I am signed in, verified, eligible for the event, have a complete profile and am not on a team or judging it, when registration is open, then I can create a team and become its leader.
- When I invite an email, then one pending invitation is created, accepted members plus pending invitations never exceed the maximum (server-enforced), and I can cancel a pending invitation (D5).

### L-2 See team readiness (P0 · `/events/[slug]/team` · Phase 3)

- Then I see each member with status: invitation pending, accepted but profile incomplete, ready. The page states exactly why the team is not eligible (below minimum size, or which members have incomplete profiles).

### L-3 Submit once, with review and confirmation (P0 · `/events/[slug]/submit` · Phase 4, follows D6)

- Given the team is eligible and the submission window is open, when I fill the form and press Review, then I see everything exactly as judges will see it.
- When I confirm, then the submission locks, I see the confirmation with the server-recorded submission time and time zone, and members can view it read-only.
- Given the deadline has passed, then the server rejects the submission (409) and the page explains why.
- An organizer may reopen it before the deadline with a reason (D6, **Proposed** — must be confirmed before Phase 4).

## Invited member

### M-1 Understand and act on an invitation (P0 · `/dashboard`, `/signup`, `/login` · Phase 3)

- Given I was invited, then I can see who invited me, to which team and event, and which email I must use.
- Given I am signed in with that verified email and my profile is complete, then I can accept or decline. Accepting cancels my other pending invitations in that event.
- After accepting, the page tells me what I can do (view event, team, submission) and cannot do (invite, submit, remove members).
- Given I am signed in with a different email, then I am told to sign in with the invited address; invitation details are not shown.

## Judge (invited only)

### J-1 Accept and score (P1 · `/judge`, `/judge/assignments/[id]` · Phase 5)

- Given I was invited as a judge, when I accept with the matching verified email, then I see only my assigned submissions and my progress.
- I see project links, description, member names and universities, never emails (FR-16, privacy rules).
- I can score each criterion 0–10, comment and declare a conflict; submitted scores lock.

## Organizer (internal)

### O-1 Publish with confidence (P0 · `/organizer/events/*` · Phase 2)

- Given I am an ORGANIZER, when I try to publish, then a checklist blocks publishing until every participant-facing field is filled: dates in order, time zone, eligibility, team size, mode and venue, rules, criteria weights total 100, contact.
- Participants can never create, edit or delete events (server-enforced, negative tests).

## Returning user

### R-1 Next action on the dashboard (P0 · `/dashboard` · Phase 3)

- Given I sign in, then `/dashboard` shows my next required action and its deadline (e.g. "Accept invitation from <leader> — registration closes <date, time, zone>", "Complete your profile", "Submit before <deadline>").

## Dependency summary: smallest build order

1. **Phase 0 Foundation**: Docker Postgres, Prisma 7, env validation, logger, error mapping, `npm run check`.
2. **Phase 1 Auth + profile**: sign-up/login/verify/reset, `next` redirect handling, `/profile`, `/dashboard` shell. Unlocks P-1, P-3, P-4.
3. **Phase 2 Events (read + organizer write)**: Event model with `visibility`, public `/events` and `/events/[slug]`, organizer editor with publish checklist. Unlocks V-1, V-2, V-3, O-1, and the landing "next event" panel.
4. **Phase 3 Teams**: create/invite/accept, readiness, dashboard actions. Unlocks L-1, L-2, M-1, R-1, P-2 invitation context.
5. **Phase 4 Submissions** (after D6 is confirmed). 5–6 Judging and results as planned.

The landing redesign can ship **before Phase 2** only with the honest "no open event" state and without links to pages that do not exist yet.
