# 02 — i18n & Global Locales

## How Translation Loading Works

- [src/shared/LanguageContext.tsx](../../src/shared/LanguageContext.tsx) dynamically imports only the active locale (`./locales/en.json` or `./locales/ar.json`) and caches it in `LOCALE_CACHE`.
- This keeps `en` and `ar` in separate Vite chunks instead of bloating the main bundle.
- `SharedLanguageProvider` automatically sets `document.documentElement.lang`, `document.documentElement.dir` (`ltr` / `rtl`), and `font-sans` / `font-arabic` on `document.body`.

## Choosing the Hook

- **In `pages/RolePickerPage.tsx`, `admin/`, or `shared/`**:
  ```ts
  import { useSharedLanguage } from '../shared/LanguageContext';
  const { language, dir, setLanguage, t } = useSharedLanguage();
  ```
- **In `campus/`, `sis/`, or `faculty/`**:
  ```ts
  import { useTranslation } from '../../shared/LanguageContext';
  const { language, dir, setLanguage, t } = useTranslation('campus'); // or 'sis' | 'faculty'
  ```
  Passing the scope checks `dict[scope]` first (for `nav.*`, `common.*`, `profile.*`), then falls back to the root dictionary (`ui.*`, `auth.*`).

## Key Naming & Interpolation

- **Component/Page UI strings**: Place under `ui.<portal>_<folder>_<ComponentName>.<snake_case_key>` in both `en.json` and `ar.json`.
  Example: `t('ui.campus_pages_TimetablePage.day_full_Sunday')`
- **Variables**: Use `{{varName}}` in JSON and pass `{ varName: value }` as the second argument:
  ```ts
  t('ui.faculty_pages_ForumPage.official_reply_role', { role: q.officialRole || '' })
  ```
- **Validation**: Always run `npm run i18n:check` after editing JSON files. It enforces 100% key parity between `en.json` and `ar.json`.
- **Zero Untranslated `t()` Placeholders**: NEVER add a `t('...')` key in a `.tsx`/`.ts` file without immediately adding its real English and Arabic translations in **both** `src/shared/locales/en.json` and `src/shared/locales/ar.json` in the same task. Every `t(...)` key in JSX/TS must resolve to a real string, never a raw key path.

