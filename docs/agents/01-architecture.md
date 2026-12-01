# 01 — Architecture & Folder Structure

## Directory Map

```text
StudySyncApp/
├── scripts/
│   └── check-i18n.mjs            # Enforces en.json <-> ar.json key parity
└── src/
    ├── App.tsx                   # Root router, RoleProvider, SharedLanguageProvider
    ├── main.tsx                  # React DOM entrypoint
    ├── app/routes/
    │   └── lazyNamed.ts          # Helper for lazy-loading named page exports
    ├── pages/
    │   └── RolePickerPage.tsx    # Landing auth + role/demo picker (/)
    ├── features/auth/            # LoginForm, SignupForm, QuickDemoPanel, useRolePickerAuth, rolePickerData
    ├── shared/
    │   ├── LanguageContext.tsx   # Lazy-loaded global i18n provider + useTranslation(scope)
    │   ├── RoleContext.tsx       # Active UserRole state (persisted in localStorage)
    │   ├── locales/              # Global en.json & ar.json (ONLY locale files in the app)
    │   ├── layout/               # SharedAppLayout, PortalHeader, SharedSidebar
    │   ├── ui/                   # LanguageSwitcher, NotificationBell, RoleGuard, PageLoader, Toast
    │   └── types/core.ts
    ├── campus/                   # Student Campus Hub (/student/campus/*)
    ├── sis/                      # Student SIS Portal (/student/sis/*)
    ├── faculty/                  # Professor & TA Portal (/faculty/*)
    └── admin/                    # IT Admin Console (/admin)
```

## Routing & Code Splitting

- Pages are lazy-loaded in `src/App.tsx` using `lazyNamed(() => import('...'), 'ExportName')`.
- Portal layouts (`AppLayout`) are kept eager so the shell renders immediately.
- Every protected route group is wrapped in `<RoleGuard allowedRoles={[...]}>` (`src/shared/ui/RoleGuard.tsx`).
- Unauthorized roles redirect to `/`.

## Where to Place New Code

- **Cross-portal UI or layout primitives**: `src/shared/ui/` or `src/shared/layout/`
- **New portal page**: `src/<portal>/pages/<Name>Page.tsx` + register lazy route in `src/App.tsx`
- **Portal-specific subcomponents**: `src/<portal>/components/<feature>/`
- **Mock data**: `src/<portal>/data/` (or `src/<portal>/components/<feature>/*Data.ts`)
- **Large page logic**: Extract state/handlers into a hook (like `src/features/auth/useRolePickerAuth.ts`) and modals/sidebars into `components/`.

