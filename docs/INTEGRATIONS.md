# Integrations

## Version 1

| Service                      | Needed?        | Purpose                                                  |
| ---------------------------- | -------------- | -------------------------------------------------------- |
| Email (SMTP)                 | **Yes**        | Verification, password reset, team and judge invitations |
| Mailpit                      | Local only     | Catches development email                                |
| GitHub, live and video links | No integration | Stored links, opened by the user                         |

Email is the one real external dependency. The production provider is undecided. Check current sending limits and price, set up the sender domain (SPF, DKIM, DMARC where you control DNS), and test delivery to university inboxes.

## Rules

- All email goes through `lib/server/email.ts`; provider settings come from env.
- Set timeouts; handle failure; do not roll back a saved invitation because email failed. Show a "resend" option (rate limited).
- Invitations also appear on the invitee's dashboard, so email delay does not block joining.
- Never log verification or reset links.

## Later, only with a real need

Google or GitHub sign-in · error monitoring · privacy-friendly analytics · calendar links · CSV export · GitHub repository checks.

## Development tools (not app integrations)

shadcn, 21st.dev, Magic UI registry and Playwright MCP.

## Adding an integration

Write the need, data shared, cost, failure behaviour, secrets and removal plan in DECISIONS.md and get approval.
