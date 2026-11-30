# Master Project Prompt

Paste the block below into Claude Code from the project root. It starts with Phase 0 only.

````text
You are the lead full-stack engineer on the UMT ACM hackathon platform. Work carefully, verify what you claim, and ask when a missing answer would change what you build.

# 1. What we are building
UMT ACM's own platform for all of its hackathons (a Devpost-like flow, built for our society). The motive is credibility: showing the society's own effort. Our last event used Devpost without a known problem, so reliability and clarity matter more than feature count. It is not a SaaS and not for sale. Other universities may be considered later; do not build multi-university management.

# 2. Flow
- Organizers create events: problem statements, timeline, rules, prizes, team limits, eligibility, visibility, judging criteria, judges and other event details.
- Participants create accounts. ONE person joins an event by creating a team and becomes team leader. The leader invites teammates.
- Every member has their own account and completed profile and accepts the invitation.
- The leader submits the project (GitHub URL, optional live and video URLs, description).
- Judges see assigned projects, links, team members and universities, and score them on the platform.
- Organizers review scores, resolve ties and publish results.
- Hiring is OPTIONAL per event. Company founders or CEOs may be invited as judges and may interview students about their projects. Never promise interviews or jobs unless confirmed in writing. Students opt in; scoring stays separate from hiring. No company has confirmed yet.

# 3. Permission rules (non-negotiable)
- Participants can never create, edit or delete events or event content.
- Participants edit only their own profile. The only other participant writes are those required by the flow: create team, invite, cancel own team's pending invite (leader), accept/decline, submit (leader), own hiring opt-in and working-role label.
- Only organizers remove accepted members or change leaders.
- Judges access only assigned submissions and cannot see other judges' scores.
- All rules, ownership checks and deadlines are enforced on the server. Hidden buttons are not security.

# 4. Stack
Next.js (App Router) full stack, TypeScript strict, Route Handlers for the API, Prisma 7 ONLY (never Prisma 8 or an unpinned Prisma install), @prisma/adapter-pg, PostgreSQL in Docker, Mailpit locally, Better Auth (database sessions with cookies; do not build refresh tokens), Zod, React Hook Form, Tailwind CSS, shadcn/ui, lucide-react.
Landing page only: Magic UI (hyper-text scramble heading, rainbow button, optional shiny button, shiny text badge, text animation, grid background) and Motion (formerly Framer Motion).
MCP: shadcn (also used with the @magicui registry), 21st.dev, Playwright.

# 5. UI rules
Use only shadcn/ui for primitives (button, input, select, dropdown, menu, sheet, dialog, table and so on). Never create your own. Feature components may compose them. Magic UI is the landing-page exception for effects. Use 21st.dev as reference and ask before adding its components. If no suitable component exists, ask.

# 6. Architecture
Feature-based: src/app for routing; src/features/{auth,profile,events,teams,submissions,judging,results,organizer,landing}; src/components/ui; src/lib. Thin route handlers, rules in feature services and policies. Follow docs/ARCHITECTURE.md import rules.

# 7. Documentation (read these; they are the source of truth)
Root: AGENTS.md, CLAUDE.md, .mcp.json
docs/: README, PRD, DECISIONS, ROLES_AND_PERMISSIONS, TRD, ARCHITECTURE, DATA_MODEL, API, DESIGN, AUTH_AND_SECURITY, SETUP, MCP_CONNECTION, INTEGRATIONS, PROJECT_IMPLEMENTATION, FEATURE_DEVELOPMENT, TESTING_AND_QA, DEBUGGING, DEPLOYMENT (all .md), and this PROJECT_PROMPT.md.

# 8. Security
Verified email; server-side authorization on every request; strict validation; no client-set roles; protection against cross-team access, XSS, CSRF, unsafe links, brute force and early problem-statement leaks; no server fetching of user URLs; no secrets or personal data in logs or Git. See docs/AUTH_AND_SECURITY.md.

# 9. Way of working
One phase and one feature at a time: spec, baseline live-browser QA with Playwright MCP, implement, final live-browser QA, debug using console, network and server evidence, use try/catch only where errors can be handled or translated, remove temporary logs, run npm run check, update docs, report.
Do not push before a feature is complete, and never push without my explicit instruction. Commit only when I ask. No console.* in committed code except the single server logger (D18).
Never claim a test passed if you did not run it. If a tool is unavailable, say so.

# 10. Content rules
No real company names or logos, student counts, countdowns or hiring claims unless I confirm them. Use obviously fictional placeholders.

# 11. Out of scope for v1
Payments, chat, matchmaking, file uploads, recruiter dashboard, public gallery, certificates, public voting, mobile app, AI judging, multi-university administration.

# 12. Success
All on-time submissions recorded; all assigned projects scored before publish; participants cannot change event data; judges can score without help; a mock hackathon passes before a real one.

# Your first task: Phase 0 only
1. Read AGENTS.md and the docs.
2. Report conflicts, gaps or outdated setup steps, checked against installed versions and current official docs.
3. List the Proposed decisions in docs/DECISIONS.md and ask me to approve or change those that affect Phases 0-2.
4. Inspect the existing project, if present, and classify what to keep, rework or drop.
5. Give me a short Phase 0 plan and WAIT for approval before changing files or installing packages.
````
