# Data Model

Better Auth owns `user`, `session`, `account`, `verification` (and `rateLimit` with database rate limiting). Generate these with its CLI; do not hand-write them.

| Entity           | Main fields                                                                                                                                                                                                                                                                              | Key constraints                                   |
| ---------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------- |
| User (extended)  | `platformRole` (USER/ORGANIZER)                                                                                                                                                                                                                                                          | role not client-writable                          |
| Profile          | userId, username, university, program, graduationYear, githubUrl, linkedinUrl?, skills[], completedAt?                                                                                                                                                                                   | userId unique; username unique (case-insensitive) |
| Event            | slug, title, description, rules, status, visibility, eligibilityType, inviteCodeHash?, allowedDomains[], registrationOpensAt, registrationClosesAt, startsAt, submissionDeadline, minTeamSize, maxTeamSize, judgesPerSubmission, hiringEnabled, hiringNotice?, contactEmail, createdById | slug unique; date order valid; 1 ≤ min ≤ max      |
| ProblemStatement | eventId, title, body, order                                                                                                                                                                                                                                                              |                                                   |
| TimelineItem     | eventId, title, at, description?                                                                                                                                                                                                                                                         | informational only                                |
| Prize            | eventId, title, description, rank?                                                                                                                                                                                                                                                       |                                                   |
| Sponsor          | eventId, name, logoUrl?, websiteUrl?, confirmedAt                                                                                                                                                                                                                                        | shown only if confirmedAt set                     |
| JudgingCriterion | eventId, name, description, weight, priority                                                                                                                                                                                                                                             | weights total 100 at publish                      |
| EventJudge       | eventId, email, userId?, status, title?, organization?                                                                                                                                                                                                                                   | unique (eventId, email)                           |
| Team             | eventId, name, leaderId, status (FORMING/ELIGIBLE/DISQUALIFIED), disqualifiedReason?                                                                                                                                                                                                     | unique (eventId, name)                            |
| TeamMember       | teamId, eventId, userId, role, workingRole?, hiringOptIn=false                                                                                                                                                                                                                           | **unique (eventId, userId)**; one LEADER per team |
| TeamInvitation   | teamId, email (lowercased), status, expiresAt                                                                                                                                                                                                                                            | one PENDING per (teamId, email)                   |
| Submission       | teamId, problemStatementId?, title, description, repoUrl, liveUrl?, videoUrl?, submittedAt, lockedAt, reopenedAt?                                                                                                                                                                        | teamId unique                                     |
| JudgeAssignment  | submissionId, eventJudgeId, status (PENDING/SCORED/RECUSED), recusalReason?, comment?, submittedAt?                                                                                                                                                                                      | unique (submissionId, eventJudgeId)               |
| Score            | assignmentId, criterionId, value 0–10                                                                                                                                                                                                                                                    | unique (assignmentId, criterionId)                |
| Result           | eventId, teamId, rank, finalScore, tieBreakNote?                                                                                                                                                                                                                                         | unique (eventId, teamId)                          |
| AuditLog         | actorId, action, targetType, targetId, reason?, createdAt                                                                                                                                                                                                                                | append-only                                       |

## Event status and phase

Stored status: `DRAFT → PUBLISHED → JUDGING → RESULTS_PUBLISHED → ARCHIVED`.
While `PUBLISHED`, the phase comes from server time: upcoming, registration open, in progress, submissions closed. Registration may overlap the event; do not assume it closes before start.
Required order: `registrationOpensAt < registrationClosesAt ≤ submissionDeadline` and `startsAt < submissionDeadline`.
Organizer moves the event to JUDGING only after the deadline.

## Concurrency

- Invite and accept run in transactions that re-check capacity. Lock the team row or use serializable isolation with retry.
- Accepted members plus pending invitations cannot exceed the maximum.
- Accepting an invitation cancels that user's other pending invitations in the event.
- Submission creation is protected by the unique team constraint; a double click must not create two.

## Eligibility

Recalculate team status whenever membership or a member's profile changes. After registration closes, invitations expire. A team below minimum cannot submit. Editing a profile after submission must not remove required fields.

## Data care

Collect only listed fields. Define a retention period before the first event. Prefer archive over delete for events with submissions.
