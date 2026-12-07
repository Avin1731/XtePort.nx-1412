# Plan Implementasi — `feat/projects-certificates`

Rencana dibagi menjadi **5 langkah independen** per fase. Setiap langkah dapat dinyatakan selesai/gagal tanpa membuka langkah lain, dan **1 langkah = 1 commit**.

> [!IMPORTANT]
> **Aturan Tes Dulu (Red → Green):** Commit test untuk acceptance criteria masuk **sebelum** commit kode implementasinya. Jalankan `pnpm test:e2e tests/e2e/projects-certificates.spec.ts` hingga terbukti **MERAH**, lalu commit implementasi hingga **HIJAU** tanpa mengubah isi test agar lolos.

---

## Fase 1 — Database Schema & Seed

### Langkah 1: Skema `semesters`, Multi-Periode, Multi-Repo, `certificates` & Relasi Blog
- **Target:** `src/db/schema.ts`, `scripts/seed-test.ts`
- **Commit:** `feat(db): add semesters, project periods/repos, certificates, and post link`
- **Checklist:**
  - [x] Tambah tabel `semesters` (`number` unique, `label`, `startDate`, `endDate >= startDate`).
  - [x] Tambah `category`, `featuredOrder`, `sortDate` + index pada `projects`.
  - [x] Tambah `project_semesters`, `project_periods` (`endDate` nullable, `>= startDate`), dan `project_repos` (`label`, `url`).
  - [x] Tambah `projectId` (`ON DELETE SET NULL`) pada `posts` serta tabel baru `certificates`.
  - [x] Perbarui `scripts/seed-test.ts` dengan sample semester, proyek multi-semester/multi-repo (contoh PAD Semester 3 & 4), sertifikat, dan artikel terkait.
- **Selesai / Gagal:** `pnpm exec drizzle-kit check` dan `pnpm exec tsc --noEmit` lulus tanpa menyentuh UI.

---

## Fase 2 — Red-First Tests (Acceptance Criteria)

### Langkah 2: Commit Test Gagal (Red) untuk Acceptance Criteria AC-1 s.d. AC-5
- **Target:** `tests/e2e/projects-certificates.spec.ts`
- **Commit:** `test(e2e): add failing acceptance tests for semesters, multi-repo, certificates, and home showcase`
- **Checklist:**
  - [x] Tulis skenario E2E & API untuk: CRUD semester (`409` duplikat, `400` invalid date), multi-semester + multi-repo proyek, filter `/projects?category=...&semester=...`, galeri sertifikat di `/about`, link `"Read Story"` ↔ `"Related Project"`, dan Top 3 Projects + Sertifikasi + Kompetisi + tombol View All di `/`.
  - [x] Jalankan `pnpm test:e2e tests/e2e/projects-certificates.spec.ts` dan konfirmasi status **MERAH (gagal)** sebelum kode fitur dibuat (`chromium` belum terpasang lokal & endpoint/UI belum ada).
- **Selesai / Gagal:** Test tercommit dalam kondisi gagal yang jelas.

---

## Fase 3 — Backend Actions & REST Endpoints

### Langkah 3: API Route Handlers & Server Actions
- **Target:** `src/actions/semesters.ts`, `src/actions/projects.ts`, `src/actions/certificates.ts`, `src/actions/blog.ts`, `src/app/api/semesters/**`, `src/app/api/projects/route.ts`, `src/app/api/certificates/**`, `src/app/api/posts/[id]/project-link/route.ts`
- **Commit:** `feat(api): implement semesters, multi-period/repo projects, certificates, and post link APIs`
- **Checklist:**
  - [x] Implementasikan CRUD `semesters` + sinkronisasi `sortDate` pada `projects` dari periode terbaru.
  - [x] Implementasikan query `getPublicProjects({ category, semester, q })` beserta `semesters`, `periods`, `repos`, dan `relatedPosts` (`{ slug, title }[]`).
  - [x] Implementasikan seluruh endpoint sesuai kontrak `openapi.yaml` (`200`, `201`, `400`, `401`, `403`, `404`, `409`).
- **Selesai / Gagal:** Semua test endpoint API lulus & `tsc --noEmit` bersih.

---

## Fase 4 — Admin Dashboard CMS

### Langkah 4: Dashboard Semesters, Multi-Periode/Repo Projects, Certificates & Blog Link
- **Target:** `src/app/dashboard/projects/**`, `src/app/dashboard/certificates/**`, `src/app/dashboard/blog/**`, `src/components/layout/admin-sidebar.tsx`
- **Commit:** `feat(dashboard): add semester manager, multi-period/repo project form, certificates CMS, and blog link`
- **Checklist:**
  - [x] Tambah UI kelola master `Semesters` (`label`, `number`, `startDate`, `endDate`) langsung di dashboard.
  - [x] Update form project: pilih `Category`, multi-select `Semesters` (auto-tambahkan periode semester yang bisa diedit/ditambah rentang lain), `isFeatured` + `featuredOrder` untuk Home, dan dynamic list `Repositories` (`label` + `url`).
  - [x] Tambah halaman `/dashboard/certificates` + menu sidebar untuk CRUD sertifikat (`Lomba`, `Sertifikasi`, `Penghargaan`, `isFeatured`, tautan Project/Post).
  - [x] Tambah dropdown `Related Project` di editor `/dashboard/blog`.
- **Selesai / Gagal:** Seluruh form admin terhubung bersih dan lolos `tsc`, `eslint`, dan `knip`.

---

## Fase 5 — Public UI & Green Verification

### Langkah 5: Home Curated Showcase, `/projects`, `/about`, `/blog/[slug]` & Tes Hijau
- **Target:** `src/components/home/*`, `src/app/(public)/projects/page.tsx`, `src/app/(public)/about/page.tsx`, `src/app/(public)/blog/[slug]/page.tsx`
- **Commit:** `feat(ui): update home showcase, multi-repo/period projects UI, certificates gallery, and story links`
- **Checklist:**
  - [x] Update `/`: tampilkan **Top 3 Featured Projects**, **Highlight Sertifikasi**, dan **Highlight Kompetisi** (hanya item `isFeatured`, hide jika 0 item, dengan placeholder awal yang mudah dilepas) beserta tombol *View All / Load More* menuju `/projects` & `/about#certificates`.
  - [x] Update `/projects`: Filter Tabs kategori + filter semester, tampilan multi-periode (mis. `Sem 3–4 • Jun 2026 – Ags 2026`), tombol/dropdown multi-repo (`FE Web`, `BE`), dan badge `"Read Story"` (direct link jika 1 artikel, pilihan jika >1 artikel).
  - [x] Update `/about#certificates`: galeri Sertifikasi & Kompetisi dengan **modal preview (lightbox)** gambar sertifikat + link kredensial/project/artikel.
  - [x] Update `/blog/[slug]`: kartu *Related Project* jika terhubung.
  - [ ] Jalankan ulang `pnpm test:e2e tests/e2e/projects-certificates.spec.ts` (tanpa mengubah test) hingga **HIJAU**, lalu verifikasi `tsc`, `eslint`, `knip`, `pnpm build`, dan mobile `390x844` (berjalan di GitHub Actions CI karena lokal tanpa Chromium/`postgres:16` & akses Google Fonts).
- **Selesai / Gagal:** Seluruh test Langkah 2 lulus 100% hijau.
