# UMT ACM Hackathon Platform: Documentation

Status: **planning draft, not yet validated** · Dated 2026-11-30 · No application code is included.

## Reading order

| #   | File                      | Answers                                                     |
| --- | ------------------------- | ----------------------------------------------------------- |
| 1   | PRD.md                    | What are we building, for whom, and what counts as success? |
| 2   | DECISIONS.md              | Which defaults still need your approval?                    |
| 3   | ROLES_AND_PERMISSIONS.md  | Who can do what?                                            |
| 4   | TRD.md                    | Technical requirements                                      |
| 5   | ARCHITECTURE.md           | Feature-based structure                                     |
| 6   | DATA_MODEL.md             | Entities, constraints, states                               |
| 7   | API.md                    | Route Handler contract                                      |
| 8   | DESIGN.md                 | UI rules and screens                                        |
| 9   | AUTH_AND_SECURITY.md      | Better Auth and security                                    |
| 10  | SETUP.md                  | Local setup                                                 |
| 11  | MCP_CONNECTION.md         | shadcn, 21st.dev, Magic UI, Playwright                      |
| 12  | INTEGRATIONS.md           | External services                                           |
| 13  | PROJECT_IMPLEMENTATION.md | Build phases                                                |
| 14  | FEATURE_DEVELOPMENT.md    | Per-feature workflow                                        |
| 15  | TESTING_AND_QA.md         | Testing                                                     |
| 16  | DEBUGGING.md              | Debugging                                                   |
| 17  | DEPLOYMENT.md             | Release, backups, event day                                 |
| 18  | PROJECT_PROMPT.md         | Master prompt for your coding agent                         |

In the project root: `AGENTS.md` (agent rules), `CLAUDE.md` (imports AGENTS.md), `.mcp.json` (MCP servers).

## Before pasting into an existing project

- Back up or commit first.
- If you already have `AGENTS.md`, `CLAUDE.md` or `.mcp.json`, **merge them; do not overwrite**. Keep the Next.js block that your installed version generated.
- `.mcp.json` is a hidden file on some systems. Show hidden files when copying.

## Keep docs current

A change to behaviour, data, permissions or API is not done until the matching document is updated.
