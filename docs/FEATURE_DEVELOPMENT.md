# Feature Development

This file is the **repeatable process for building any one feature**. PROJECT_IMPLEMENTATION.md says _what order_; this says _how_.

## Steps

1. **Spec.** Fill in the template. Resolve open decisions.
2. **Branch.** `feature/<short-name>`.
3. **Baseline QA** (TESTING_AND_QA.md): record what works and what is already broken.
4. **Data.** Update DATA_MODEL, change schema, `migrate dev`, `generate`.
5. **Rules.** Zod schema, policy, service, tests for rules and denial cases.
6. **API.** Thin Route Handler; update API.md.
7. **UI.** shadcn components; all states.
8. **Final QA** in a live browser.
9. **Debug** failures at the root cause.
10. **Clean.** Remove temporary logs and dead code; run `npm run check`.
11. **Docs.** Update affected files.
12. **Report and commit.** Push only when done **and** the owner says so.

## Spec template

```md
### Feature:

Goal:
Roles:
Out of scope:
Preconditions (auth, event phase):
User flow:
Data changes:
API changes:
Permission rules:
Edge cases:
Acceptance criteria (Given / When / Then):
Test plan:
```

## Example acceptance criteria: team invitation

- Given a leader with space in the team, when they invite a new email, then one pending invitation is created.
- Given a full team including pending invitations, when the leader invites again, then the request returns 409.
- Given a member, when they call the invite API directly, then it returns 403.
- Given another user's invitation, when someone tries to accept it, then nothing changes.
- Given a user already on a team in this event, when they accept, then it is rejected.

## Definition of Done

- Acceptance criteria pass.
- Permission and invalid-input cases tested.
- Live browser QA passes at mobile and desktop sizes with no unexplained console errors or failed requests.
- `npm run check` passes.
- No stray `console.*`, `debugger`, secrets or skipped tests.
- Migrations committed; docs updated.
- Untested items and known issues listed.

## Scope control

New ideas go to a backlog. Do not add them to the current feature.
