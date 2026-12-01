# 06 — Reusable AI Prompts (`StudySyncApp`)

Copy-paste these prompts when asking an AI agent to work on `StudySyncApp/`.

---

## 1. Add a New Portal Page

```text
Add a new page `<PageName>Page` to the `<campus|sis|faculty>` portal:
1. Create `src/<portal>/pages/<PageName>Page.tsx` with a named export.
2. Put all UI text in `src/shared/locales/en.json` and `src/shared/locales/ar.json` under `ui.<portal>_pages_<PageName>Page.*` and use `useTranslation('<portal>')`.
3. Put any mock data in `src/<portal>/data/` (never inline in the `.tsx` file).
4. Register the lazy route in `src/App.tsx` using `lazyNamed` inside the existing `<RoleGuard>` group, and add the nav link in `src/<portal>/components/.../Sidebar.tsx`.
5. Run `npm run i18n:check` and `npm run build` to verify.
```

## 2. Audit & Eliminate Local Language Conditioning

```text
Scan `StudySyncApp/src` for any components or pages using local `isAr ? ... : ...` / `language === 'ar'` UI strings or inline Arabic text outside `data/` files:
1. Move all UI strings into `src/shared/locales/en.json` and `src/shared/locales/ar.json` using `t(...)` (with `{{var}}` interpolation where needed).
2. Move any inline mock data arrays (`INITIAL_*`, `DEFAULT_*`, `SAMPLE_*`) into the portal's `data/` file.
3. Re-scan `StudySyncApp/src` for `[\u0600-\u06FF]` to confirm only mock data files remain, then run `npm run i18n:check` and `npm run build`.
```

## 3. Split an Oversized Page Component

```text
Refactor `StudySyncApp/src/<portal>/pages/<TargetPage>.tsx` into smaller, single-purpose modules:
1. Extract modals, drawers, and sidebars into `src/<portal>/components/<feature>/`.
2. Extract complex state/handlers into a custom hook (`use<TargetPage>.ts`).
3. Keep all existing translations, props, and behavior identical.
4. Run `npm run typecheck` and `npm run build`.
```

## 4. Add a Shared UI Component

```text
Create a reusable component `<ComponentName>` in `StudySyncApp/src/shared/ui/<ComponentName>.tsx`:
1. Make it configurable via props (no hardcoded portal-specific strings or routes).
2. Use `useSharedLanguage()` for any internal UI text, with keys in `src/shared/locales/{en,ar}.json`.
3. Replace any duplicated portal copies with imports from `shared/ui/<ComponentName>`.
4. Run `npm run i18n:check` and `npm run build`.
```

## 5. Pre-Release Full Health Check

```text
Run a full technical health check on `StudySyncApp/`:
1. Run `npm run i18n:check` (must report 0 missing keys).
2. Run `npm run typecheck` and `npm run build` (must exit 0 with no chunk warnings).
3. Scan `src/` for any Arabic characters outside `data/` or `*Data.ts`.
4. Report exact results and any issues found.
```

