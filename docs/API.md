# API (Route Handlers)

Base: `/api/v1`. Auth routes are Better Auth's `/api/auth/[...all]`.

## Conventions

- JSON only. Validate body, params and query with Zod. Reject unknown fields.
- Success: `{ "data": ... }`. Error: `{ "error": { "code", "message", "fields"? } }`.
- Codes: 400 invalid input, 401 signed out, 403 forbidden, 404 missing or hidden, 409 conflict or closed phase, 429 rate limited, 500 generic.
- Check same-origin (`Origin`) on state-changing requests; use POST/PATCH/DELETE for writes.
- Never take the acting user's ID or role from the request.

## Endpoints

| Method and path                                   | Who                    | Purpose                                          |
| ------------------------------------------------- | ---------------------- | ------------------------------------------------ |
| PATCH `/me/profile`                               | self                   | Create or update own profile                     |
| POST `/events/:eventId/teams`                     | eligible user          | Create team and become leader                    |
| POST `/teams/:teamId/invitations`                 | leader, organizer      | Invite by email                                  |
| DELETE `/invitations/:id`                         | leader, organizer      | Cancel pending                                   |
| POST `/invitations/:id/accept`                    | invited verified email | Accept                                           |
| POST `/invitations/:id/decline`                   | invited verified email | Decline                                          |
| PATCH `/teams/:teamId/me`                         | own membership         | Hiring opt-in, working role                      |
| POST `/teams/:teamId/submission`                  | leader                 | Submit once                                      |
| POST `/organizer/events`                          | organizer              | Create draft                                     |
| PATCH `/organizer/events/:id`                     | organizer              | Edit event and its content                       |
| POST `/organizer/events/:id/transition`           | organizer              | Publish, start judging, publish results, archive |
| POST `/organizer/events/:id/judges`               | organizer              | Invite judge                                     |
| POST `/organizer/events/:id/assignments`          | organizer              | Assign submissions                               |
| DELETE `/organizer/teams/:teamId/members/:userId` | organizer              | Remove member (reason)                           |
| PATCH `/organizer/teams/:teamId`                  | organizer              | Change leader or disqualify (reason)             |
| POST `/organizer/submissions/:id/reopen`          | organizer              | Reopen before deadline (reason)                  |
| POST `/organizer/assignments/:id/reopen`          | organizer              | Reopen scores (reason)                           |
| POST `/judge/invitations/:id/accept`              | invited verified email | Accept judge role                                |
| PUT `/judge/assignments/:id/scores`               | assigned judge         | Submit all scores and lock                       |
| POST `/judge/assignments/:id/recuse`              | assigned judge         | Declare conflict                                 |

Child content (problem statements, timeline, criteria, prizes, sponsors) may be saved with the event PATCH or by nested organizer routes with the same checks.

Reads happen in Server Components through services; add GET routes only when a client needs them.

A reopened submission is updated through the same submission endpoint while reopened and before the deadline.
