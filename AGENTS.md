# StudySyncApp — AI Agent Instructions

You are working inside **StudySyncApp** (React 19 + TypeScript + Vite 8 + React Router 7 + Tailwind CSS v4).
Read these rules before editing any file. Follow the task-specific playbooks in [`docs/agents/`](./docs/agents/).

---

## Zero-Violation Gate (Hard Stop)

- You MUST NEVER violate any rule in this file or `docs/agents/` silently.
- If a user request or edge case appears to require breaking or bending **any** rule below, **STOP before editing** and ask the user in an **in-session MCQ popup** (`ask_question`) with these options:
  1. **Keep the strict rule and use a compliant alternative** *(Recommended)*
  2. **Allow a one-time exception for this task only**
  3. **Update `AGENTS.md` / `docs/agents/` permanently to change the rule**
- dont use local language conditioning for ui strings, instead use t() function to get the localized string and then use it in the component.
- NEVER add a `t(...)` placeholder tag/key in any component without immediately adding its real English and Arabic translations to **both** `src/shared/locales/en.json` and `src/shared/locales/ar.json` in the same task. Every `t(...)` key MUST resolve to a real translated string, never a raw key path.
- If the user asks to do something, always use ask_question to ask the user what to do, don't just do it for them.
- always make sure there are no dead ends for users in the website, they should be able to go back or forward to other pages from any page.
- the mobile view should be responsive and should work on all screen sizes.
- make sure there are no security issues or vulnerabilities.
- make sure all the pages are seo friendly and have proper metadata and always pass the performance tests and best prcatices

## Pattern-Drift & Rule-Update Protocol (Mandatory)

Whenever the user states a preference, convention, or correction that is **not yet documented** in `AGENTS.md` or `docs/agents/` (or overrides an existing rule):

1. Detect the off-pattern or undocumented instruction immediately.
2. **In the same session**, present a multiple-choice popup (using `ask_question` when available, or a concise numbered MCQ otherwise) asking the user:
   - **Add this rule permanently to `AGENTS.md` / `docs/agents/`** *(Recommended)*
   - **Apply for this session only (do not update docs)**
   - **Replace the existing conflicting rule in `AGENTS.md` / `docs/agents/`**
3. If approved, update the relevant doc and re-verify links.

---

## Non-Negotiable Rules

1. **NEVER Use Local Language Conditioning for UI Strings**
   - `NEVER`: `isAr ? 'حفظ' : 'Save'` or `language === 'ar' ? '...' : '...'` for UI text, labels, placeholders, options, or alerts.
   - `ALWAYS`: Put strings in **both** `src/shared/locales/en.json` and `src/shared/locales/ar.json` and read via `t(...)`.
   - `ONLY` valid uses of `isAr` / `language === 'ar'` in components: selecting `*Ar` fields on bilingual mock objects (`isAr ? item.titleAr : item.title`), toggling `setLanguage`, or setting `dir`.
   - Zero Arabic characters (`[\u0600-\u06FF]`) in `.tsx` files or `.ts` type files.

2. **Single Global i18n Source of Truth (Zero Untranslated `t()` Keys)**
   - Import `useTranslation` or `useSharedLanguage` ONLY from `src/shared/LanguageContext.tsx`.
   - `NEVER` create portal-level `locales/` folders or `LanguageContext.tsx` files.
   - `NEVER` add a `t(...)` placeholder key in `.tsx`/`.ts` without adding its actual English and Arabic values to **both** `src/shared/locales/en.json` and `src/shared/locales/ar.json` in the same change.
   - Always run `npm run i18n:check` after touching any locale JSON and verify every newly added `t(...)` key exists in both files.

3. **Keep Mock Data Out of Components**
   - `NEVER` define `INITIAL_*`, `DEFAULT_*`, `SAMPLE_*`, or `POSTS` arrays inside `.tsx` files.
   - `ALWAYS` place mock data in `src/<portal>/data/` or `*Data.ts` files.

4. **Reuse Shared Shell & UI Primitives**
   - `ALWAYS` use `SharedAppLayout`, `PortalHeader`, `SharedSidebar`, `NotificationBell`, `LanguageSwitcher`, `RoleGuard`, `Toast`, and the StudySync loading primitives (`SyncSpinner`, `PageLoader`, `FullPageLoader`, `InlineLoader`, `LoadingOverlay`, `Skeleton*` from `src/shared/ui/LoadingStates.tsx`).
   - `NEVER` copy-paste header, sidebar, bell, language-switcher, or ad-hoc CSS spinner components into portals.

5. **Route & Role Safety**
   - All portal routes in `src/App.tsx` MUST be lazy-loaded via `lazyNamed` and wrapped in `<RoleGuard allowedRoles={[...]}>`.
   - Keep `src/App.tsx` as the single router entrypoint.

6. **Global State Uses Redux Toolkit (`src/store/`)**
   - `ALWAYS` manage cross-portal and persistent app state in typed RTK slices under `src/store/slices/` and read/write via `useAppSelector` / `useAppDispatch` from `src/store/hooks.ts`.
   - `NEVER` create new `localStorage` + `CustomEvent` stores in `src/shared/` — add or extend a Redux slice instead.
   - Keep temporary demo `localStorage` persistence isolated inside `src/store/index.ts` (`persistenceMiddleware`) so slices can later transition to RTK Query / async thunks without modifying UI components.

---

## Task → Playbook Routing

| Task Type | Read First |
| :--- | :--- |
| Adding routes, pages, or restructuring folders | [01-architecture.md](./docs/agents/01-architecture.md) |
| Adding/editing translations or `t()` keys | [02-i18n-and-locales.md](./docs/agents/02-i18n-and-locales.md) |
| Modifying headers, sidebars, bells, or shared UI | [03-shared-ui-and-layouts.md](./docs/agents/03-shared-ui-and-layouts.md) |
| Adding mock data or editing TypeScript interfaces | [04-mock-data-and-types.md](./docs/agents/04-mock-data-and-types.md) |
| Finishing any task (required checks) | [05-checklist-and-commands.md](./docs/agents/05-checklist-and-commands.md) |
| Reusable high-signal prompts for this app | [06-prompts.md](./docs/agents/06-prompts.md) |
| Academic Atelier design tokens & future UI migration blueprint | [07-design-system.md](./docs/agents/07-design-system.md) |

---

## Required Verification After Every Change

```bash
cd StudySyncApp
npm run i18n:check
npm run build
```
