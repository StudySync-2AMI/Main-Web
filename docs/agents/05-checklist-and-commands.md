# 05 — Agent Checklist & Verification Commands

Run these checks before reporting any task complete in `StudySyncApp/`:

## 1. i18n Key Parity

```bash
cd StudySyncApp
npm run i18n:check
```

Must report `i18n parity check passed (...)` with exit code `0`.

## 2. TypeScript & Production Build

```bash
cd StudySyncApp
npm run build
```

Must exit with code `0` with zero TypeScript errors and no `> 500 kB` main chunk warning.

## 3. Arabic String & Local Conditioning Audit (PowerShell)

Verify no Arabic text leaked into components, pages, or types:

```powershell
Get-ChildItem -Path StudySyncApp\src -Recurse -Include *.ts,*.tsx |
  Select-String -Pattern "[\u0600-\u06FF]" |
  Group-Object Path |
  Select-Object Count, Name
```

Only `data/` and `*Data.ts` mock data files should appear in the output.

