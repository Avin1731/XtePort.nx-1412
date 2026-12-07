# Rencana Implementasi — Internationalization (EN/ID) & Language Toggle

Dokumen ini menjadi acuan pengerjaan bertahap (TDD) pada branch `feat/i18n-toggle`.

---

## Fase 1 — E2E Spec (RED)

### Langkah 1: E2E Test `tests/e2e/i18n-toggle.spec.ts`
- **Target:** `tests/e2e/i18n-toggle.spec.ts`
- **Commit:** `test(e2e): add EN/ID language toggle and persistence spec (RED)`
- **Checklist:**
  - [x] Verifikasi default bahasa Inggris (`lang="en"`) di `/`, `/about`, `/projects`, `/blog`, `/guestbook`.
  - [x] Verifikasi klik toggle bahasa di Navbar mengganti UI ke Bahasa Indonesia, bertahan setelah `page.reload()`, dan bisa dikembalikan ke English tanpa horizontal overflow di `390x844`.

---

## Fase 2 — Core i18n Engine, Provider & Navbar Toggle

### Langkah 2: Dictionary (`src/lib/i18n.ts`), Server Helper (`src/lib/i18n-server.ts`), Provider & Toggle
- **Target:** `src/lib/i18n.ts`, `src/lib/i18n-server.ts`, `src/components/i18n/language-provider.tsx`, `src/components/layout/language-toggle.tsx`, `src/app/layout.tsx`, `src/components/layout/navbar.tsx`
- **Commit:** `feat(i18n): add EN/ID dictionary, cookie state, provider, and navbar toggle`
- **Checklist:**
  - [x] Buat tipe `Locale = "en" | "id"`, `DEFAULT_LOCALE = "en"`, dan kamus `DICTIONARY` lengkap untuk publik UI.
  - [x] Buat `getServerLocale()` membaca cookie `a1412-locale` (default `"en"`).
  - [x] Buat `LanguageProvider` + `useLanguage()` dan `<LanguageToggle />` di `Navbar` + `<html lang={locale}>` di `RootLayout`.

---

## Fase 3 — Integrasi Terjemahan Halaman Publik & Bilingual README

### Langkah 3: Terjemahan Halaman Publik, Widget, Footer & Bilingual README
- **Target:** `src/components/layout/footer.tsx`, `src/components/home/*`, `src/app/(public)/*/page.tsx`, `src/components/about/github-activity-widget.tsx`, `README.md`, `README.id.md`
- **Commit:** `feat(i18n): localize public pages, widgets, footer, and add bilingual README`
- **Checklist:**
  - [x] Integrasikan `getServerLocale()` / `useLanguage()` pada `Footer`, `Home` (`Hero`, `About`, `Showcase`, `TechStack`, `CTA`), `/about` (`GitHubActivityWidget`), `/projects`, `/blog`, dan `/guestbook`.
  - [x] Jadikan `README.md` berbahasa Inggris (default) dengan toggle `[Bahasa Indonesia](./README.id.md)`, pindahkan versi Indonesia ke `README.id.md` dengan toggle `[English](./README.md)`, dan centang item `Internationalization (i18n)`.
  - [ ] Verifikasi `tsc --noEmit`, `eslint`, `knip`, dan live server SSR/cookie switching **HIJAU**. *(Playwright Chromium E2E menunggu CI).*
