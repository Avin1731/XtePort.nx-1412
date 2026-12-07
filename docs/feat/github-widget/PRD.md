# PRD — Multi-Account GitHub Live Widget & Unified Social Links

**Target Branch:** `feat/github-widget` (dari `dev`)  
**Scope:** Menampilkan aktivitas realtime multi-akun GitHub (`Avin1731` utama & `Xte-1412` kedua, termasuk repository organisasi), standardisasi nama `owner/repo`, serta menyeragamkan seluruh tautan sosial & email profesional dengan ikon satu gaya.

---

## 1. Masalah

1. **Aktivitas tersebar di 2 akun GitHub & organisasi:** Karya tidak hanya berada di akun utama (`Avin1731`), tetapi juga di akun kedua (`Xte-1412`) serta repository organisasi (mis. `AcademyCity-RND/AC-MyLaprak`). Penulisan nama repository perlu distandarisasi sebagai `owner/repo`.
2. **Tautan sosial belum lengkap & belum seragam:** Di `HeroSection` dan `CtaSection`, link LinkedIn masih `#`, email masih `avin@example.com`, dan tautan ke GitHub kedua, Threads, Instagram, serta Discord belum tersedia.
3. **Konsistensi ikon & real-time feed:** Semua tautan sosial harus menggunakan ikon SVG outline monokrom (`currentColor`) yang seragam satu tema, dan feed GitHub harus mengambil data live (`no-store`).

---

## 2. Solusi & Ruang Lingkup Fitur

| Area | Perubahan yang Dilakukan |
| :--- | :--- |
| **Multi-Account GitHub Service** | `src/lib/github.ts` mengambil data realtime (`cache: "no-store"`) untuk daftar akun `GITHUB_USERNAMES` (default `"Avin1731,Xte-1412"`) via GraphQL (`commitContributionsByRepository`, `pullRequestContributionsByRepository`, & `ownerAffiliations: [OWNER, COLLABORATOR]`) + REST fallback, menstandarisasi format `owner/repo` (contoh: `Avin1731/Avin1731`, `Xte-1412/Xte-1412`, `AcademyCity-RND/AC-MyLaprak`), menyertakan `languages[]`, serta menyusun `updatedRepos` per akun (`accounts[].updatedRepos`) maupun gabungan terurut `pushedAt DESC`. |
| **REST Endpoint** | `GET /api/github/activity?limit=1..10` (default `6`) mengembalikan profil + `updatedRepos[]` per akun (`accounts[]`), Contribution Calendar per akun, dan `updatedRepos[]` gabungan dengan header `Cache-Control: no-store`. |
| **GitHub Live Widget (`/about`)** | Menampilkan header profil dengan switcher & link ke **kedua akun GitHub** (`Avin1731` & `Xte-1412`), **Contribution Heatmap** per akun, daftar **Recently Updated Repositories** berformat `owner/repo` yang dipisah per akun aktif, serta hingga 3 tag bahasa dengan dot warna standar GitHub (`+N` bila > 3). |
| **Unified Social Links & Navbar** | Menambahkan `src/lib/socials.ts` (urutan `<SocialLinks />`: GitHub utama `Avin1731`, LinkedIn `avinpaliling`, Instagram `@vinx177`, Gmail `avinpaliling2004@gmail.com`, Threads `@vinx177`, Discord `819799820549095464`) + ikon seragam di `brand-icons.tsx`, dipakai di Hero (`/`), CTA (`/`), About (`/about`), dan Footer; serta merapikan navbar menjadi ikon Home, About, Projects, Blog, Guestbook. |

---

## 3. Out of Scope

- **Integrasi Spotify "Now Playing"** & **Changelog manual per project di `/projects`**.
- **Repository privat** — hanya repository dan kontribusi publik.
- **Perubahan database PostgreSQL** — tetap tanpa migrasi tabel baru.

---

## 4. Acceptance Criteria

- [x] **AC-1 (Multi-Account & Organization Repos):** `GET /api/github/activity` mengembalikan data untuk akun `Avin1731` dan `Xte-1412`, mencakup repo pribadi maupun organisasi dalam format standar `owner/repo`, terurut `pushedAt DESC`.
- [x] **AC-2 (Contribution Heatmap & Realtime):** Widget di `/about` menampilkan ringkasan akun, Contribution Heatmap (saat `GITHUB_TOKEN` tersedia), switcher/tautan ke kedua akun GitHub, dan fetch realtime (`Cache-Control: no-store`).
- [x] **AC-3 (Social Links & Consistent Icons):** Seluruh 7 tautan sosial/email (`Avin1731`, `Xte-1412`, LinkedIn, Threads, Instagram, Discord, `avinpaliling2004@gmail.com`) tampil konsisten dengan ikon satu gaya di Hero, About, CTA, dan Footer, tanpa placeholder `avin@example.com` atau `#`.
- [ ] **AC-4 (Validation, Fallback & Mobile):** `limit` invalid mengembalikan `400`; API fallback aman bila offline (`503`/empty state tanpa crash); `tsc`, `eslint`, `knip`, `pnpm build`, dan Playwright E2E (termasuk `390x844`) lulus. *(Lokal: `tsc`, `eslint`, `knip`, HTTP `200`/`400` API & SSR `/` `/about` lulus; `pnpm build` & Playwright Chromium E2E menunggu CI).*
