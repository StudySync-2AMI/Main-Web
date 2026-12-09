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
- `PageLoader`: Section/route fallback spinner (`src/shared/ui/PageLoader.tsx`).
- `Toast`: Lightweight toast notification banner.

## Loading States & Spinners (`src/shared/ui/LoadingStates.tsx`)

Never build ad-hoc CSS border spinners (`border-t-blue-600 animate-spin`) or hardcoded `"Loading..."` strings. Import from `src/shared/ui/LoadingStates.tsx` (or the individual component files):

- **`SyncSpinner`** (`src/shared/ui/SyncSpinner.tsx`) — StudySync-branded loader modeled after `BrandLogo` (two `#EE6C37` sync arcs orbiting a stationary graduation cap & book).
  - Props: `size` (`'xs' | 'sm' | 'md' | 'lg' | 'xl'`), optional `label` / `sublabel`, `layout` (`'inline' | 'stacked'`), `monochrome` (uses `currentColor` for colored buttons), `speed` (`'normal' | 'slow'`).
- **`PageLoader`** (`variant?: 'section' | 'fullscreen' | 'inline'`), **`FullPageLoader`**, and **`InlineLoader`** (`src/shared/ui/PageLoader.tsx`):
  - `FullPageLoader` — Full-viewport backdrop with `.atelier-grain`, `atelier-card`, `SyncSpinner` (`xl`), and progress indicator (used at the root `<Suspense>` in `src/App.tsx`).
  - `PageLoader` (default `variant="section"`) — Centered section loader for embedded tabs, modals, and sub-route `<Suspense>` fallbacks.
  - `InlineLoader` — Compact horizontal `SyncSpinner` + text for buttons, toolbars, and cards.
  - Uses `useOptionalSharedLanguage()` so it renders safely even before `SharedLanguageProvider` finishes loading initial locale JSON.
- **`LoadingOverlay`** (`src/shared/ui/PageLoader.tsx`) — Translucent `visible`-controlled overlay with `SyncSpinner` over any `relative` container during async mutations.
- **`Skeleton`, `SkeletonText`, `SkeletonCard`, `SkeletonCourseGrid`, `SkeletonTable`** (`src/shared/ui/Skeleton.tsx`) — Theme-aware (`--surface-subtle`, `--surface-card`, `--border-soft`) structural placeholders for lists, grids, and tables.

