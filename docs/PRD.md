# Product Requirements Document

Status: planning draft, unvalidated · 2026-11-30

## 1. Summary

UMT ACM's own platform for running its hackathons: organizers publish events; participants form teams and submit projects; judges score them; organizers publish results. Hiring is optional per event.

## 2. Why

- The UMT ACM president proposed an in-house platform to show the society's effort and build credibility.
- The last hackathon used Devpost without a reported problem. The goal is ownership and credibility, so our version must be **at least as reliable and clear**.
- Not a SaaS and not for sale.

## 3. Users

| User                                      | Needs                                                      |
| ----------------------------------------- | ---------------------------------------------------------- |
| Organizer                                 | Create and control events, teams, judges and results       |
| Team leader                               | Join an event, add teammates, submit                       |
| Team member                               | Create a profile, accept the invitation, see event details |
| Judge (may be an industry founder or CEO) | Open assigned projects and score them quickly              |
| Visitor                                   | See the landing page and public event pages                |

## 4. Goals and success measures (proposed targets for the first event)

- 100% of on-time submissions are recorded.
- 100% of assigned submissions are scored before results are published.
- No participant can change event data (verified by tests).
- A first-time judge scores a project without help.
- No unresolved critical or high-severity bug at event start.
- A mock hackathon passes end to end before the first real event.

## 5. Scope: version 1

### Accounts and profiles

- FR-1 Sign up, verify email, sign in, sign out, reset password.
- FR-2 Every team member has their own account and completed profile.
- FR-3 Users edit only their own profile.

### Events (organizer only)

- FR-4 Create, edit, publish and archive events: title, description, problem statement(s), timeline, rules, prizes, team size limits, eligibility, visibility, judging criteria, judges, resources, contact.
- FR-5 The problem statement stays hidden until the event start time.
- FR-6 Each event has its own deadlines, judges, criteria and results.
- FR-7 Optional per event: sponsors, mentors (information only), hiring notice.

### Teams

- FR-8 One person, the team leader, joins an event by creating a team.
- FR-9 The leader invites members by email. A member joins only after signing in with that verified email, completing their profile and accepting.
- FR-10 One team per person per event; size limits enforced by the server.
- FR-11 A team is eligible when it meets the minimum size and every member's profile is complete.

### Submissions

- FR-12 The leader submits: project title, description, GitHub URL, optional live URL and demo video URL, chosen problem statement.
- FR-13 The leader reviews and confirms; the submission then locks. An organizer may reopen it before the deadline, with a reason (decision D6).
- FR-14 The server rejects late submissions and records the submission time.

### Judging and results

- FR-15 Organizers invite judges and assign submissions.
- FR-16 Judges see project links, description, team members and their universities.
- FR-17 Judges score weighted criteria, add comments and can declare a conflict of interest.
- FR-18 Submitted scores lock; organizers can reopen them, with an audit record.
- FR-19 Organizers see judging progress, review rankings, resolve ties and publish results.

### Hiring (optional per event)

- FR-20 An event may state that participating companies **may invite** students to interview. No guarantee is shown unless confirmed in writing.
- FR-21 Participants opt in per event to being considered. Default is off.
- FR-22 Judging scores and hiring decisions are separate.

### Landing page

- FR-23 Explains the platform and shows only confirmed, true content.

## 6. Out of scope for version 1

Multi-university administration · payments · chat · team matchmaking · file uploads · company or recruiter dashboard · public project gallery (next candidate) · certificates · public voting · mobile app · AI judging.

## 7. Key user journeys

1. Organizer: create draft → add criteria and judges → publish → monitor teams → start judging → publish results.
2. Leader: sign up → verify → profile → open event → create team → invite → submit → confirm.
3. Member: receive invitation or sign in → verify → profile → accept → view event and team.
4. Judge: accept invitation → see assignments → open links → score → submit.

## 8. Non-functional requirements

- Mobile and desktop; keyboard accessible; target WCAG 2.1 AA.
- Server-enforced permissions and deadlines.
- Stable at the submission deadline: load test to at least twice the expected number of teams submitting within a few minutes. Expected numbers are **unknown**.
- Backups before and during events; a manual fallback form and spreadsheet.

## 9. Risks

| Risk                                            | Mitigation                                                |
| ----------------------------------------------- | --------------------------------------------------------- |
| Failure during an event                         | Mock event, feature freeze, backup, fallback              |
| Only one person understands the system          | These docs, a second maintainer                           |
| Unconfirmed company claims                      | Content rule: confirmed facts only                        |
| Judge sees names and universities, causing bias | Written rubric, conflict declaration; blind judging later |
| Student personal data exposed                   | Least-privilege access, consent, retention rule           |
| Competes with FYP time                          | Small scope, phased delivery                              |

## 10. Open information

Team and weekly time · expected participants, teams and judges · event dates · hosting budget · email provider · data retention period and any university approval.
