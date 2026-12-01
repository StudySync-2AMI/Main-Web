# 03 — Shared UI & Layout Primitives

Do not duplicate header, sidebar, notification bell, or language switcher markup inside portals.

## Portal Shell Pattern

Each portal (`campus`, `sis`, `faculty`) wires the shared shell in 3 small files:

1. **`AppLayout.tsx`** — delegates to `SharedAppLayout` (`src/shared/layout/AppLayout.tsx`):
   ```tsx
   <SharedAppLayout
     renderHeader={(onToggleSidebar) => <PortalSwitcher onToggleSidebar={onToggleSidebar} />}
     renderSidebar={(isOpen, onClose) => <Sidebar isOpen={isOpen} onClose={onClose} />}
   />
   ```
2. **`PortalSwitcher.tsx`** — delegates to `PortalHeader` (`src/shared/layout/PortalHeader.tsx`) with portal badge, optional `rightPrefix` / `rightSuffix`, and notification config.
3. **`Sidebar.tsx`** — delegates to `SharedSidebar` (`src/shared/layout/Sidebar.tsx`) with `navItems`, optional `secondaryLink`, and `profileFooter`.

## Reusable UI Components (`src/shared/ui/`)

- `LanguageSwitcher`: Global EN/AR dropdown using `useSharedLanguage()`.
- `NotificationBell`: Accepts `{ initialItems, titleKey, ariaLabelKey, markAllReadKey }`.
- `RoleGuard`: Accepts `{ allowedRoles, children }` and redirects unauthorized roles to `/`.
- `PageLoader`: Suspense / locale-loading fallback spinner.
- `Toast`: Lightweight toast notification banner.

