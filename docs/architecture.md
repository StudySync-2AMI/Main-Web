# Architecture Overview — StudySyncApp

StudySyncApp is a unified single-page application (SPA) combining four role-based portals under one React Router tree.

## High-Level Layers

1. **Application Shell (`src/App.tsx`, `src/app/routes/`, `src/store/`)**
   - Wraps the app in Redux `<Provider store={store}>`, `RoleProvider`, and `SharedLanguageProvider`.
   - Lazy-loads all portal pages via `lazyNamed` for fast initial load.
   - Enforces portal access via `<RoleGuard allowedRoles={[...]}>`.
   - Centralizes cross-portal state in Redux Toolkit slices (`session`, `enrollment`, `coursesFeed`, `attendance`, `vault`, `feedback`, `tracks`, `settings`) with `localStorage` persistence middleware.

2. **Shared Platform (`src/shared/`)**
   - **i18n**: Single global `locales/en.json` and `locales/ar.json` lazy-loaded by `LanguageContext.tsx`.
   - **Layouts**: `SharedAppLayout`, `PortalHeader`, and `SharedSidebar` in `src/shared/layout/`.
   - **UI Primitives**: `LanguageSwitcher`, `NotificationBell`, `RoleGuard`, `SyncSpinner`, `PageLoader`, `FullPageLoader`, `LoadingOverlay`, `Skeleton*`, `Toast` in `src/shared/ui/` (barrel export: `LoadingStates.tsx`).

3. **Role Portals (`src/campus/`, `src/sis/`, `src/faculty/`, `src/admin/`)**
   - Each portal owns its `pages/`, domain `components/`, `data/` (mock data), and `types/`.
   - Portal layouts (`AppLayout`, `PortalSwitcher`, `Sidebar`) are thin wrappers configuring the shared shell.

4. **Auth & Landing (`src/pages/RolePickerPage.tsx`, `src/features/auth/`)**
   - Handles sign-in/sign-up forms, role selection, and 1-click demo personas.

