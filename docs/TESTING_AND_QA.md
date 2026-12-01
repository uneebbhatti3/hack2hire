# Testing and QA

## Layers

| Layer                    | Tool                                     | Covers                                |
| ------------------------ | ---------------------------------------- | ------------------------------------- |
| Static                   | ESLint, `tsc`                            | Types, console rule                   |
| Rules                    | Vitest (recommended)                     | Policies, phases, scoring, ties       |
| API/database             | Vitest with a **separate test database** | Permissions, constraints, concurrency |
| Live browser             | Playwright MCP                           | Real flows, design, errors            |
| Regression (recommended) | Playwright Test                          | Critical journey, repeatable          |

Playwright MCP is for interactive checking. It does not by itself leave a repeatable test suite.

## Before a feature (baseline)

1. Run `npm run check`; record existing failures.
2. Open affected flows with Playwright MCP.
3. Record console errors, failed requests and screenshots.
   For a new feature, confirm neighbouring flows work.

## After a feature

1. Every acceptance criterion in the live browser.
2. Invalid, empty, very long input; double click; refresh; back button.
3. Signed out, unverified and wrong-role access by URL **and direct API request**.
4. Before open, during, and after deadlines (use test event times).
5. 375, 768 and 1280 px; keyboard; reduced motion for landing.
6. Console and network clean.
7. Rerun neighbouring flows and `npm run check`.

## Test accounts (local only)

Organizer, leader, two members, outsider, second team's leader, two judges. Use fictional data and `.test` addresses.

## Critical journey

Organizer creates and publishes → three users register and verify → leader creates team → members accept → leader submits → judges score → organizer publishes → all see results.

## Must-pass security tests

Participant edits event; signup sends `platformRole`; read another team's submission; member submits; late submit; early problem read; wrong email accepts invite; unassigned judge scores; results read before publish.

## Concurrency and load

Two accepts for the last slot; two submit clicks; one user accepting two teams. Load test deadline submissions and many users behind one IP in a non-production environment.

## QA report

```md
Feature:
Commit:
Baseline findings:
Cases run (pass/fail):
Viewports/browser:
Console/network:
Bugs fixed:
Not tested and why:
Result: Ready / Not ready
```

## Severity

Critical: data leak, lost submission, wrong results, no sign-in. High: core flow blocked. Neither may be open at release.
