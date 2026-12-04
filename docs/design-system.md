# StudySyncApp Design System Blueprint (Academic Atelier)

> **Status: Globalized (Restrained Academic Atelier + Light/Dark Mode)** — The restrained Academic Atelier tokens (`--bg-paper`, `--surface-card`, `--border-paper`, `--ink-*`, Light & Dark modes, `Outfit`/`IBM Plex Sans Arabic` + `Playfair Display`/`Amiri`) are applied globally in `src/index.css`, `PortalHeader`, `SharedSidebar`, and `RolePickerPage`.

This document captures the **Academic Atelier (Tactile Stationery & Scholar's Notebook)** design system observed in `landing/` and defines how it maps to `StudySyncApp` portals (`Campus`, `SIS`, `Faculty`, `Admin`).

---

## 1. What the Design System Does

In `landing/`, the design establishes StudySync's signature identity:

- **Warmth & Trust over Generic SaaS**: Warm parchment (`#F4EFE6`) and index-card cream (`#FAF6EE`) replace sterile white boxes, while solid `2px` ink borders (`#3D352E`) and `4px 4px 0px` offset shadows give every panel physical weight.
- **Role-Based Typography**:
  - **Serif** (`Playfair Display` / `Amiri`): Page titles, portal headers, and primary action labels.
  - **Sans** (`Outfit` / `IBM Plex Sans Arabic`): Roster tables, forms, chat messages, and sidebar navigation.
  - **Handwriting** (`Caveat` / `Aref Ruqaa`): Margin callouts, tips, and empty-state notes.
  - **Monospace** (`ui-monospace`): Course codes (`CS301`), academic IDs, QR session codes, and archival stamps.
- **Tactile Feedback**: `.scrapbook-btn` lifts `(-1px, -2px)` on hover and presses `(2px, 2px)` on click.
- **High-Contrast Dark Mode**: Deep slate-navy (`#11151C` canvas, `#181E27` cards) with solid `#3A4556` `2px` borders and warm ivory ink (`#F9F7F1`).

---

## 2. Shared Token Palette (From `landing/src/app/globals.css`)

### Light Mode (`:root`)
- Canvas: `--bg-paper: #F4EFE6`
- Card: `--surface-card: #FAF6EE`
- Subtle / Inset: `--surface-subtle: #EBE3D3`
- Docket / Sidebar: `--surface-docket: #E2D8C3`
- Border: `--border-paper: #3D352E` (`2px solid`)
- Shadow Anchor: `--shadow-anchor: #3D352E` (`4px 4px 0px`)
- Ink: `--ink-primary: #28231D`, `--ink-secondary: #584F45`, `--ink-muted: #7E7467`
- Accents: `--accent-terracotta: #B84224`, `--accent-oxford: #1E3A5F`, `--accent-sage: #265935`, `--accent-amber: #A66A14`, `--accent-purple: #7E6B9B`, `--accent-mint: #CBE6CB`, `--accent-yellow: #FAF0CB`, `--accent-peach: #F8D6C0`

### Dark Mode (`.dark`)
- Canvas: `--bg-paper: #11151C`
- Card: `--surface-card: #181E27`
- Subtle / Inset: `--surface-subtle: #1F2733`
- Docket / Sidebar: `--surface-docket: #151B24`
- Border: `--border-paper: #3A4556` (`2px solid`)
- Shadow Anchor: `--shadow-anchor: #090B0F`
- Ink: `--ink-primary: #F9F7F1`, `--ink-secondary: #C2C9D6`, `--ink-muted: #8E99AA`
- Accents: `--accent-terracotta: #E76F51`, `--accent-oxford: #7AA2C7`, `--accent-sage: #7BB882`, `--accent-amber: #E2A03F`

---

## 3. The "Same Vibe, Zero Clutter" Rule (Everyday App Adaptation)

The landing page uses rich scrapbook props (washi tape, push pins, paperclips, tilted cards, ruled/grain backgrounds, and handwritten callouts) to tell a story. **In an everyday productivity app, overdoing those details hurts usability.**

When designing or migrating `StudySyncApp` screens:

- **KEEP (The Vibe)**:
  - Warm parchment canvas (`#F4EFE6`) and cream card surfaces (`#FAF6EE`).
  - Crisp `2px` ink borders (`#3D352E`) and subtle hard offset shadows (`3px 3px 0px` or `4px 4px 0px`).
  - Editorial typography pairing (`Playfair Display` / `Amiri` for headings + `Outfit` / `IBM Plex Sans Arabic` for UI & tables).
  - Tactile button press feedback (`.scrapbook-btn`) and warm terracotta (`#E86A46` / `#B84224`) + oxford (`#1E3A5F`) accents.
- **LEAVE OUT (Zero Overdoing)**:
  - **No tilted containers** (`rotate-0` on all forms, cards, tables, and modals).
  - **No physical fasteners** on everyday UI (no washi tape, push pins, paperclips, or hole punches on login cards, rosters, or sidebars).
  - **No busy paper textures behind inputs or dense data** (keep card interiors clean and flat `#FAF6EE`; use at most one subtle archival stamp or tiny accent).
  - **Keep temporary dev/demo controls out of the main visual hierarchy** (e.g. role switching on the login page lives in a small popup, not a permanent multi-column panel).

---

## 4. Adapting the Landing Design to App Portals

Because `StudySyncApp` is a dense daily workspace (attendance rosters, grading tables, live chat, QR check-ins), apply the Academic Atelier language with **functional restraint**:

1. **Shell & Navigation (`SharedAppLayout`, `SharedSidebar`, `PortalHeader`)**:
   - Restyle via shared CSS tokens (`--bg-paper`, `--surface-card`, `--border-paper`) in `src/shared/` — never duplicate sidebar/header components per portal.
   - Use `font-serif` for portal/page titles and `font-sans` for nav items.
2. **Tables, Forms & QR Codes (Zero Tilt)**:
   - Keep `rotate-0` on all data tables, grade inputs, modals, and QR cards. Reserve slight tilts (`-rotate-[0.5deg]`) only for decorative callouts or sticky-note notices.
   - **QR Codes (`SessionQrCode`)**: Always keep the QR SVG container pure white (`#FFFFFF`) with dark foreground (`#0f172a`) so phone cameras scan reliably even in Dark Mode.
3. **Academic Warnings & Statuses**:
   - Map debarment/warning tiers (`Safe`, `1st Warning`, `Final Warning`, `Debarred >25%`) to `.archival-stamp` / `StampBadge` styles (`sage`, `amber`, `terracotta`).
   - Use ruled/sticky-note styling for official regulation notices (e.g., attendance thresholds or medical excuse instructions).
4. **Bilingual RTL/LTR**:
   - Preserve `dir="ltr"` / `dir="rtl"` font switching (`Playfair Display` + `Outfit` + `Caveat` for LTR; `Amiri` + `IBM Plex Sans Arabic` + `Aref Ruqaa` for RTL) and logical spacing (`start`/`end`).

