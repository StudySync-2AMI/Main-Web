# Getting Started — StudySyncApp

## Prerequisites

- **Node.js** 20+ and **npm**

## Installation & Local Development

```bash
cd StudySyncApp
npm install
npm run dev
```

Vite will start the dev server (default `http://localhost:5173`).

## Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start Vite development server with HMR |
| `npm run build` | Run `tsc` type check and Vite production build (`dist/`) |
| `npm run typecheck` | Run TypeScript compiler check without emitting files |
| `npm run i18n:check` | Verify 100% key parity between `en.json` and `ar.json` |
| `npm run preview` | Serve the production build locally |

## Testing Roles & Portals

Open `/` to access the **Role Picker & Quick Demo Panel**:

- **Student** → `/student/campus` (Campus Hub) or `/student/sis` (SIS Portal)
- **Professor / TA** → `/faculty`
- **IT Admin** → `/admin` (includes quick impersonation links to all portals)

