# Content

Status: Gate 1 draft for owner review · 2026-11-30
Rules: plain, specific English; buttons say what happens; only confirmed facts (`AGENTS.md`, `docs/DESIGN.md`). Text in `{braces}` comes from the database. Items marked ⚠ depend on an unconfirmed fact listed at the end.

## Landing page `/`

### 1. Hero

- Eyebrow: **Run by UMT ACM**
- Heading: **Join a UMT ACM hackathon with your team.**
- Body: Find an event, form a team, build your project and submit it before the deadline. Judges score every project against the event's published criteria, and the results appear on the event page.
- Primary action (a public event is open or upcoming): **View events**
- Primary action (no public event): **See how it works** — the strongest visual effect goes on whichever is primary; nothing else glows.
- Secondary: text link **How it works**, or **Log in** when the primary is "See how it works".

### 2. Next event (data from the system)

Panel with: `{event title}`, status badge (Registration open / Upcoming / In progress / Submissions closed), registration window and event dates as `{Mon 12 Jan 2027, 10:00}` with time zone ⚠, who can join `{eligibility summary}`, team size `{min}–{max} people`, mode/venue `{mode}{, venue}` ⚠, action **View event details**.
Several public events: show the soonest open one, plus **See all events**.
Empty state (none open or upcoming):

- Heading: **No event is open right now.**
- Body: New UMT ACM hackathons are announced here first ⚠. You can create your account and complete your profile now, so you can join quickly or accept a teammate's invitation when an event opens.
- Action: **Create your account** (only once `/signup` works; until then no action).

### 3. Your journey, from sign-up to results (`#how-it-works`)

A connected timeline. Steps 4–5 split into "If you lead the team" / "If you are invited".

1. **Create your account** — name, email and a password.
2. **Verify your email** — open the link we send you. You must verify before joining a team.
3. **Complete your profile** — ⚠ required fields. Every team member needs their own complete profile.
4. Leader: **Create a team for the event** — you become the team leader. Member: **Accept your invitation** — sign in with the email address it was sent to.
5. Leader: **Invite teammates by email** — your team is ready when it has at least `{min}` members ⚠ and every profile is complete. Member: **Finish your profile** if your leader sees it as incomplete.
6. **Build your project** — the problem statement is revealed when the event starts.
7. **Submit before the deadline** — the leader reviews and submits once ⚠(D6). Everyone on the team can see the submission.
8. **Judging** — judges score each project against the event's criteria. Judges are invited by the organizers.
9. **Results** — published on the event page when judging is complete.

### 4. Before you sign up

**What you need**

- An email address you can open now. Some events accept only certain email domains ⚠; the event page says which.
- ⚠ For your profile: username, university, program, graduation year, GitHub profile; LinkedIn and skills optional.

**What happens next**
Verify your email → complete your profile → create a team or accept an invitation.

**Who sees your information**

| Who                                         | Sees                                                |
| ------------------------------------------- | --------------------------------------------------- |
| Your teammates and the organizers           | Your name, email and profile                        |
| Judges                                      | Your name and university, not your email            |
| The public                                  | ⚠ Nothing, unless results list team or member names |
| Companies (only events with hiring enabled) | ⚠ Only if you opt in for that event; off by default |

Link: **Read the privacy notice** (only once `/privacy` exists).

### 5. Example: team readiness (labelled "Example · fictional data")

Built from the same shadcn components the real team page will use.

- Team "Example Team" · 2 of 3 ready
- Ayesha (leader) — Ready
- Bilal — Profile incomplete
- sara@example.com — Invitation pending
- Notice: "Your team can't submit yet: 1 profile is incomplete and 1 invitation is pending."
  Only shown after Phase 3 exists, so it previews a real screen. Until then, omit this section.

### 6. Questions people ask (`#faq`)

Key facts are already visible in sections 2–4; the accordion adds detail.

- **Can I join without a team?** Each event sets its minimum team size. If it is one, you can take part alone. There is no team-matching feature on the platform.
- **Can I be on two teams?** No. You can be on one team per event.
- **I was invited with the wrong email.** Ask your team leader to cancel that invitation and send a new one to the right address.
- **Can we change our submission after submitting?** ⚠(D6) The leader reviews before submitting, and the submission then locks. Organizers can reopen it before the deadline if there is a good reason.
- **Who owns our project?** Each event's rules say who owns the submitted work.
- **Does every event include hiring?** No. Some events may include participating companies that may invite students who opt in to interview. The event page says whether this applies. Nothing is guaranteed.

### 7. Closing action

- Event open, signed out: **Create an account to join {event}**.
- None open, signed out: **Create your account** (once `/signup` exists).
- Signed in: **Go to your dashboard**.

### Judges and organizers

One line under the journey: "Judges join by invitation from the organizers. Organizer accounts are set up by UMT ACM."

### Footer

UMT ACM · Contact ⚠ · Privacy · Rules (each only once it exists).

## Events list `/events`

- Title: **Events**. Groups: **Open for registration**, **Upcoming**, **Past**.
- Card: title, status, dates + time zone, eligibility summary, team size, mode/venue, **View event**.
- Empty: **No public events yet.** + the same account sentence as the landing empty state.

## Event page `/events/[slug]`

Sections in order: overview · dates (timeline) · who can join · teams (`{min}–{max}`, one team per person) · what to submit (title, description, GitHub link, optional live link and demo video, chosen problem statement) · judging criteria with weights · prizes (only if entered) · hiring notice (only if `hiringEnabled` and confirmed) · event FAQ ⚠ · contact `{contactEmail}`.
Actions by state: signed out → **Create an account to join**; signed in, eligible, no team → **Create a team**; on a team → **View my team**; closed → reason and closing time, no button.

## Sign-up `/signup`

- Direct: heading **Create your account**.
- From event: **Create an account to join {event}**.
- From invitation (entitled): **Create an account to join {team} for {event}** + "Use {invited email}. The invitation only works with that address."
- Side panel: "Your account lets you join events, form or join a team and submit your project." · Next steps: verify email → complete profile → join or accept a team · **Privacy notice**.
- Fields: Name, Email, Password (rules shown up front ⚠ minimum length). Button: **Create account**.
- After submit (always, even if the email exists): **Check your email.** "If {email} can be used, we've sent a link to verify it. The link expires in ⚠ {n} hours." Action: **Send a new link**.
- Expired/used link: **This link has expired or was already used.** Action: **Send a new link**.

## Unconfirmed facts (blocking copy)

1. Time zone for all dates (assumed Asia/Karachi, PKT).
2. Event mode and venue — **not in the data model today**.
3. Whether events are free to enter.
4. Required vs optional profile fields.
5. Public visibility of results (team names? member names?).
6. Society contact address for the footer and `/contact`.
7. Where new events are announced (is "announced here first" true?).
8. D6 submission rule (Proposed).
9. Event FAQ storage — **not in the data model today**.
10. Verification link lifetime and password rules.
11. Privacy notice and platform rules text (owner review; no invented legal promises).
