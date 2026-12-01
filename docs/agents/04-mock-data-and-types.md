# 04 — Mock Data & TypeScript Conventions

## Mock Data Rules

1. **Never inline mock arrays in components/pages.** Move them to:
   - Campus: `src/campus/data/mockData.ts`, `src/campus/data/campusExtendedData.ts`, `src/campus/components/assignments/assignmentsData.ts`, `src/campus/components/officeHours/officeHoursData.ts`
   - SIS: `src/sis/data/sisData.ts`, `src/sis/data/academicExtendedData.ts`
   - Faculty: `src/faculty/data/facultyData.ts`, `src/faculty/components/assignments/facultyAssignmentsData.ts`, `src/faculty/components/officeHours/facultyOfficeHoursData.ts`
   - Auth: `src/features/auth/rolePickerData.ts`

2. **Bilingual Mock Objects vs UI Labels**:
   - Mock records may store `title` + `titleAr` (or `name` + `nameAr`) in `data/` files and be rendered as `language === 'ar' ? item.titleAr : item.title`.
   - Static UI options, filters, badges, modal headings, and notification templates should use translation keys (`titleKey` / `t(...)`), not hardcoded `labelAr` in components.

## TypeScript Rules

- Keep `.ts` type files (`src/*/types/`) free of Arabic comments or hardcoded Arabic UI strings.
- Prefer `typecheck` (`tsc --noEmit`) or `npm run build` (`tsc && vite build`) with zero errors.

