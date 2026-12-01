# Project Implementation

Phases are in dependency order. No dates: team capacity is unknown. Finish and test one phase before starting the next.

| Phase              | Build                                                                                                                                        | Done when                                                       |
| ------------------ | -------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------- |
| 0 Foundation       | Audit old frontend (keep / rework / drop), repo, versions, Docker, Prisma 7, shadcn, MCPs, lint rules, env validation, logger, error mapping | Clean setup from docs; `npm run check` passes; all MCPs connect |
| 1 Auth and profile | Better Auth, email flows, rate limit, seed organizer, profile                                                                                | All auth flows pass; role cannot be injected                    |
| 2 Events           | Organizer editor, problem statements, timeline, rules, criteria, prizes, eligibility, visibility, publish checklist, event page              | Participant event writes rejected; problem hidden before start  |
| 3 Teams            | Create, invite, accept, decline, cancel, eligibility, organizer removal, hiring opt-in                                                       | Capacity and one-team rules hold under concurrent requests      |
| 4 Submissions      | **Confirm D6**, submit, review, lock, reopen, deadline                                                                                       | Late and non-leader submissions rejected                        |
| 5 Judging          | Judge invites, assignments, scoring, recusal, progress                                                                                       | Judges see only assignments                                     |
| 6 Results          | Calculation, ties, review, publish, audit view                                                                                               | Hand-checked scores match; nothing visible before publish       |
| 7 Landing          | Magic UI and Motion; content check; accessibility                                                                                            | No unconfirmed claims; reduced motion works; all buttons work   |
| 8 Hardening        | Security pass, load test, backup restore, deployment, mock hackathon                                                                         | Release checklist passes                                        |

The landing page can move earlier if an announcement needs it; it does not replace Phase 0.

## First vertical slice

After Phase 4, run one rehearsal: organizer creates an event, a team of three joins, leader submits. Fix problems before judging work.

## Release gate for a real event

- Mock hackathon passes with all roles.
- No open critical or high bugs.
- Backup restored successfully at least once.
- Fallback form and spreadsheet ready.
- Named event-day maintainer and backup person.
- Go/no-go agreed with the president on a set date.
