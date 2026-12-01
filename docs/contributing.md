# Contributing Guide — StudySyncApp

## Adding a New Page

1. Create `src/<portal>/pages/<PageName>Page.tsx` with a named export.
2. Register a lazy route in `src/App.tsx` using `lazyNamed`.
3. Add a navigation entry in `src/<portal>/components/.../Sidebar.tsx`.

## Adding Translations

1. Add your keys to **both** `src/shared/locales/en.json` and `src/shared/locales/ar.json`.
   - Place page/component UI strings under `ui.<portal>_<folder>_<ComponentName>.<key>`.
2. Use `useTranslation('<portal>')` (or `useSharedLanguage()` in `shared/`, `admin/`, `pages/`).
3. Run `npm run i18n:check` to confirm zero missing keys.

## Adding Mock Data

- Put mock arrays and fixtures in `src/<portal>/data/` (not inside `.tsx` components).
- Keep UI labels in `locales/*.json` rather than hardcoding `labelAr` in components.

## Before Opening a PR / Finishing

```bash
npm run i18n:check
npm run build
```

