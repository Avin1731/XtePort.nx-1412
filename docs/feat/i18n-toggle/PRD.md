# PRD — Internationalization (EN/ID) & Language Toggle

**Target Branch:** `feat/i18n-toggle` (dari `dev`)  
**Scope:** Dukungan dua bahasa (**English** sebagai default, **Bahasa Indonesia** via toggle) pada seluruh halaman publik, komponen navigasi/footer, serta dokumentasi `README.md` (EN default) & `README.id.md` (ID) dengan language switcher.

---

## 1. Masalah

1. **Bahasa campuran:** Sebagian teks UI masih mencampur bahasa Inggris dan Indonesia, dan belum ada tombol ganti bahasa untuk pengunjung.
2. **README belum bilingual dengan default Inggris:** `README.md` saat ini berbahasa Indonesia tanpa switcher ke versi Inggris.

---

## 2. Solusi & Ruang Lingkup Fitur

| Area | Perubahan yang Dilakukan |
| :--- | :--- |
| **i18n Dictionary & Server/Client State** | Menambahkan `src/lib/i18n.ts` (tipe `Locale = "en" \| "id"`, default `"en"`, kamus `en` & `id`), `src/lib/i18n-server.ts` (`getServerLocale()` membaca cookie `a1412-locale`), serta `src/components/i18n/language-provider.tsx` (`LanguageProvider` & `useLanguage()`). |
| **Language Toggle (`Navbar`)** | Menambahkan `src/components/layout/language-toggle.tsx` di `Navbar` (di sebelah `ThemeToggle`) yang menyimpan cookie `a1412-locale`, memperbarui context, dan memanggil `router.refresh()` agar Server & Client Components langsung sinkron. |
| **Terjemahan UI Publik** | Menerapkan kamus EN/ID di `Navbar`, `Footer`, halaman Home (`/`, Hero, About, Showcase, Tech Stack, CTA), `/about` (+ `GitHubActivityWidget`), `/projects`, `/blog`, dan `/guestbook`. |
| **Bilingual README** | Menjadikan `README.md` berbahasa **English (default)** dengan toggle `English \| [Bahasa Indonesia](./README.id.md)`, serta memindahkan versi Indonesia ke `README.id.md` dengan toggle kembali `[English](./README.md) \| Bahasa Indonesia`. |

---

## 3. Out of Scope

- **Prefix routing URL (`/en/...`, `/id/...`)** — seluruh rute tetap di path standar (`/`, `/about`, `/projects`, `/blog`, `/guestbook`) agar kompatibel penuh dengan SEO, bookmark, dan seluruh suite E2E.
- **Terjemahan konten dinamis database** (judul/isi artikel blog atau deskripsi project dari DB tetap mengikuti teks yang ditulis penulis).
- **Dashboard Admin (`/dashboard/*`)** — fokus pada pengalaman pengunjung publik.

---

## 4. Acceptance Criteria

- [x] **AC-1 (Default English):** Kunjungan pertama tanpa cookie menampilkan bahasa Inggris (`<html lang="en">`) di `/`, `/about`, `/projects`, `/blog`, `/guestbook`, Navbar, dan Footer.
- [x] **AC-2 (Toggle & Persistence):** Klik tombol toggle bahasa di Navbar mengganti bahasa UI ke Bahasa Indonesia (`ID`) atau kembali ke `EN`, menyimpan cookie `a1412-locale`, dan tetap bertahan setelah reload halaman.
- [x] **AC-3 (Bilingual README):** `README.md` tampil dalam bahasa Inggris secara default dengan tautan toggle ke `README.id.md` (versi Bahasa Indonesia), dan checklist i18n ditandai `[x]`.
- [ ] **AC-4 (Quality & Mobile):** `tsc --noEmit`, `eslint`, `knip`, `pnpm build`, dan Playwright E2E (termasuk `390x844` tanpa horizontal overflow) lulus. *(Lokal: `tsc`, `eslint`, `knip`, & SSR EN/ID lulus; `pnpm build` & Playwright Chromium E2E menunggu CI).*
