# Design

## Principles

Clear before clever. One main action per screen. Deadlines and status always visible. Calm app screens; motion belongs to the landing page.

## Component rules

1. **All primitives come from shadcn/ui.** Examples: Button, Input, Textarea, Select, Dropdown Menu, Navigation Menu, Sheet, Dialog, Alert Dialog, Card, Table, Tabs, Badge, Avatar, Field/Form, Checkbox, Radio Group, Calendar, Popover, Skeleton, Sonner, Alert, Progress, Breadcrumb, Pagination, Sidebar, Empty.
2. Do not build your own version of any of them. Search with the shadcn MCP first. If nothing fits, **stop and ask**.
3. Allowed: layout markup and feature components that compose primitives.
4. Style with theme tokens and variants; no hard-coded colors in feature code.
5. Icons: lucide-react.

## Tailwind

Theme with CSS variables in `globals.css`. Mobile-first. Use the default spacing scale.

## Existing look to keep

White background, near-black text and buttons, subtle grid behind the hero, bold monospace-style hero heading, rounded call-to-action buttons.

## Landing page (the only place for Magic UI and `motion`)

| Effect                         | Component                           | Use                                    |
| ------------------------------ | ----------------------------------- | -------------------------------------- |
| Scramble ("gibberish") heading | `@magicui/hyper-text`               | Hero heading only                      |
| Rainbow-glow main button       | `@magicui/rainbow-button`           | Primary CTA (matches the current glow) |
| Shiny button (optional)        | `@magicui/shiny-button`             | At most one secondary CTA              |
| Shimmering badge               | `@magicui/animated-shiny-text`      | "UMT ACM Presents"                     |
| Text reveal                    | `@magicui/text-animate`             | Short subheading                       |
| Background                     | `@magicui/interactive-grid-pattern` | Hero (owner choice, 2026-11-30)        |

Install: `npx shadcn@latest add @magicui/<name>`. Component list: https://magicui.design/docs/installation
Use Motion for section entrances. Rules: honour `prefers-reduced-motion`; important text readable immediately (in the 2026-11-30 mobile check the description was still missing about 3 s after load); give scrambled text an accessible stable label; avoid layout shift; animate mostly transform and opacity.

Content: no company names, logos, student counts, countdowns or internship promises unless true and confirmed. Placeholders must be obviously fictional, such as "Sponsor logo". Every button must do something.

## 21st.dev

Use for search and visual reference. Adding a component needs owner approval (D16), landing only, after code review. It must not replace a shadcn primitive.

## Screens

| Area        | Screens                                                                                                      |
| ----------- | ------------------------------------------------------------------------------------------------------------ |
| Public      | Landing, event page                                                                                          |
| Auth        | Sign up, sign in, verify email, forgot and reset password                                                    |
| Participant | Dashboard (invitations, events), profile, create team, team, submit, review and confirm, submission, results |
| Judge       | Assignments with progress, project and scoring, conflict dialog                                              |
| Organizer   | Events, event editor, publish checklist, teams, judges and assignments, progress, results review, audit log  |

## States every screen needs

Loading (Skeleton), empty, validation error, server error with retry, no permission, closed phase, success.

## Important UX cases

- Show each member's status: invited, accepted, profile incomplete.
- Explain why a team is not eligible.
- Show the deadline in Asia/Karachi time with a countdown; the server still decides.
- Confirm irreversible actions with Alert Dialog.
- Keep typed form data when a request fails.
- Judges: show unsaved state and scored/remaining count.

## Accessibility

Semantic HTML, labels, visible focus, keyboard use, adequate contrast, touch targets, errors announced and not shown by color alone.

## Design review with a real browser

Build in code, then check in a live browser with Playwright MCP at 375, 768 and 1280 px. Screenshot, compare, fix, repeat.
