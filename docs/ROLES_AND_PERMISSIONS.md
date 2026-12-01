# Roles and Permissions

## Role types

- **Platform role** (on the user): `USER` or `ORGANIZER`. Never settable by the client.
- **Event role:** `JUDGE` (assigned per event).
- **Team role:** `LEADER` or `MEMBER` (per team, per event).

A person may have different roles in different events. In one event, a judge cannot also be a participant.

## Team rules

### Team leader

- Creates the team; this is how the team joins the event. Becomes the only leader.
- Invites members by email up to the size limit.
- Cancels pending invitations (D5).
- Submits the project and confirms it (D6).
- Is responsible for correct links and for meeting deadlines.
- Cannot edit other members' profiles, remove accepted members or transfer leadership.

### Team member

- Creates their own account and completes their own profile.
- Accepts or declines invitations.
- Views event details, team list and the team's submission.
- Cannot invite, cancel, remove or submit.

### Optional working roles

A member may be labelled Frontend, Backend, Design, AI/Data, Presenter or Other. This label is informational only, chosen by the member when accepting, and **grants no permission**.

### Everyone on a team

Follows event rules, does their own profile, and is on only one team in the event.

## Organizer

Full control of events; may remove members, change the leader, disqualify a team (reason required), reopen submissions or scores, publish results. Sensitive actions are written to the audit log. Organizers cannot edit judges' scores.

## Judge

Sees only assigned submissions in their event; scores them; declares conflicts. Cannot see other judges' scores or comments. Does not see member emails.

## Permission matrix

| Action                                             | Visitor       | Member        | Leader                                 | Judge                   | Organizer |
| -------------------------------------------------- | ------------- | ------------- | -------------------------------------- | ----------------------- | --------- |
| View published event page (with link or if public) | ✅            | ✅            | ✅                                     | ✅                      | ✅        |
| View problem statement after start                 | ❌            | ✅ own event  | ✅ own event                           | ✅ assigned event       | ✅        |
| View draft event / problem before start            | ❌            | ❌            | ❌                                     | ❌                      | ✅        |
| Create, edit, delete or archive event              | ❌            | ❌            | ❌                                     | ❌                      | ✅        |
| Edit own profile                                   | ❌            | ✅            | ✅                                     | ✅                      | ✅        |
| Create team (join)                                 | ❌            | ❌            | ✅ (any eligible user, becomes leader) | ❌                      | ❌        |
| Invite / cancel pending invite                     | ❌            | ❌            | ✅ before registration closes          | ❌                      | ✅        |
| Accept / decline own invitation                    | ❌            | ✅            | n/a                                    | ❌                      | ❌        |
| Remove accepted member                             | ❌            | ❌            | ❌                                     | ❌                      | ✅        |
| Submit project                                     | ❌            | ❌            | ✅ in window                           | ❌                      | ❌        |
| View a submission                                  | ❌            | ✅ own team   | ✅ own team                            | ✅ assigned             | ✅        |
| Score                                              | ❌            | ❌            | ❌                                     | ✅ assigned, in judging | ❌        |
| View results                                       | after publish | after publish | after publish                          | after publish           | ✅        |

Anyone signed in may create a profile. "Create team" applies to a signed-in, verified, eligible user who is not already on a team or judging that event.

## Enforcement

One policy module per feature (`features/<name>/server/policy.ts`). Default is **deny**. Each row marked ❌ for a role needs a negative test.
