# StudySyncApp

Unified multi-portal university web application built with **React 19**, **TypeScript**, **Vite 8**, **React Router 7**, and **Tailwind CSS v4**.

## Portals

| Portal | Route Prefix | Allowed Roles | Entry Directory |
| :--- | :--- | :--- | :--- |
| Auth / Role Picker | `/` | Public | `src/pages/RolePickerPage.tsx` |
| Student Campus Hub | `/student/campus/*` | `student`, `it_admin` | `src/campus/` |
| Student SIS Portal | `/student/sis/*` | `student`, `it_admin` | `src/sis/` |
| Faculty (Professor / TA) | `/faculty/*` | `professor`, `ta`, `it_admin` | `src/faculty/` |
| IT Admin Console | `/admin` | `it_admin` | `src/admin/` |

## Scripts

Run from `StudySyncApp/`:

```bash
npm run dev         # Start Vite dev server
npm run build       # TypeScript check (tsc) + Vite production build
npm run typecheck   # TypeScript check only (tsc --noEmit)
npm run i18n:check  # Verify 100% key parity between en.json and ar.json
npm run preview     # Preview production build
```

## Documentation

- **Human Docs**: [`docs/`](./docs/README.md) ([Getting Started](./docs/getting-started.md), [Architecture](./docs/architecture.md), [Contributing](./docs/contributing.md))
- **AI Agents**: Start with [AGENTS.md](./AGENTS.md), then follow the AI-only playbooks in [`docs/agents/`](./docs/agents/):
  - [01-architecture.md](./docs/agents/01-architecture.md) — Folder layout, routing, and `RoleGuard`
  - [02-i18n-and-locales.md](./docs/agents/02-i18n-and-locales.md) — Global JSON translations, `useTranslation`, and `i18n:check`
  - [03-shared-ui-and-layouts.md](./docs/agents/03-shared-ui-and-layouts.md) — Shared layout shells and UI primitives
  - [04-mock-data-and-types.md](./docs/agents/04-mock-data-and-types.md) — Mock data separation and TypeScript types
  - [05-checklist-and-commands.md](./docs/agents/05-checklist-and-commands.md) — Verification checklist before finishing any task
  - [06-prompts.md](./docs/agents/06-prompts.md) — Reusable AI prompt templates

