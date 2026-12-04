# 07 — Design System Blueprint (Academic Atelier)

> **GLOBAL THEME RULE**: `StudySyncApp` now uses the restrained **Academic Atelier** theme globally in `src/index.css` (Light `#F4EFE6` / Dark `#11151C`) via `ThemeToggle` in `PortalHeader` and `RolePickerPage`. Follow [`../design-system.md`](../design-system.md) for all new UI.

---

## 1. Design Identity (Observed from `landing/`)

- **Style**: Academic Atelier / Tactile Stationery — warm parchment (`#F4EFE6`), index cards (`#FAF6EE`), solid `2px` borders (`#3D352E`), hard `4px 4px 0px` offset shadows, subtle paper textures (`.paper-grain-overlay`, `.paper-ruled`, `.paper-grid`), and archival stamps (`.archival-stamp`).
- **Dark Mode**: `.dark` shifts to `#11151C` canvas, `#181E27` cards, `#3A4556` `2px` borders, `#090B0F` shadow anchor, and `#F9F7F1` ink.
- **Anti-Patterns (NEVER use in an everyday app)**:
  - Blurry glassmorphism cards (`backdrop-blur` + `shadow-2xl`)
  - Pure `#FFFFFF` page backgrounds in light mode
  - Tilted (`rotate-*`) cards, tables, forms, or QR codes
  - Decorative scrapbook clutter (washi tape, push pins, paperclips, hole punches, heavy ruled lines behind inputs)
  - Hardcoded single-language fonts that break Arabic `dir="rtl"`

- **Restrained Everyday-App Standard ("Same Vibe, Zero Clutter")**:
  - Use warm parchment (`#F4EFE6`), cream cards (`#FAF6EE`), solid `2px` ink borders (`#3D352E`), hard `3px–4px` offset shadows, and serif/sans typography.
  - At most **one** subtle archival accent (e.g. a small `.archival-stamp` badge) per screen — never let decoration compete with forms, tables, or daily tasks.

---

## 2. Typography Mapping

| Role | Class | LTR Font | RTL Font |
| :--- | :--- | :--- | :--- |
| Headings / Page Titles | `font-serif` | `Playfair Display` | `Amiri` |
| Body / Tables / Forms | `font-sans` | `Outfit` | `IBM Plex Sans Arabic` |
| Margin Notes / Hints | `font-handwriting` | `Caveat` | `Aref Ruqaa` |
| Stamps / Codes / IDs | `font-mono` | `ui-monospace` | `ui-monospace` |

---

## 3. Rules for Future `StudySyncApp` Migration

When the user asks to apply the landing design to `StudySyncApp`:

1. **Tokenize First in `src/index.css`**:
   - Define `:root` and `.dark` CSS variables matching `landing/src/app/globals.css`, plus `.scrapbook-card`, `.scrapbook-btn`, `.archival-stamp`, and `.paper-ruled` / `.paper-grid`.
2. **Restyle Shared Shell (`src/shared/`) First**:
   - Update `SharedAppLayout`, `PortalHeader`, `SharedSidebar`, `Toast`, and `PageLoader` so all 4 portals (`Campus`, `SIS`, `Faculty`, `Admin`) inherit the stationery shell consistently.
3. **Keep Functional Density Crisp**:
   - Use `.scrapbook-card` (`rounded-xl`, `2px` border, `4px 4px 0px` shadow) on cards and panels, with `rotate-0` on all tables, forms, and modals.
   - Keep `SessionQrCode` on a `#FFFFFF` background with `#0f172a` modules regardless of Dark Mode.
   - Use `archival-stamp` styling for status badges (`Approved`, `Debarred >25%`, `1st Warning`, `Verified`).
4. **Preserve All Existing Architecture Rules**:
   - Zero `isAr ? '...' : '...'` UI strings — keep 100% of text in `src/shared/locales/{en,ar}.json` and run `npm run i18n:check` + `npm run build`.

