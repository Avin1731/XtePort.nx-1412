# Plan Implementasi — GitHub Live Widget (`feat/github-widget`)

Rencana dibagi menjadi **4 langkah independen** per fase (1 langkah = 1 commit), mengikuti aturan **Red → Green**.

---

## Fase 1 — Red-First Tests

### Langkah 1: Commit Acceptance Test Gagal (Red) untuk `/api/github/activity` & UI Widget
- **Target:** `tests/e2e/github-widget.spec.ts`
- **Commit:** `test(e2e): add failing tests for GitHub activity endpoint and widget UI`
- **Checklist:**
  - [ ] Tulis test API untuk `GET /api/github/activity?limit=0` (`400`), `limit=15` (`400`), dan `GET /api/github/activity?limit=5` (`200` atau `503` terukur).
  - [ ] Tulis test UI di `/about` untuk memastikan section **GitHub Activity** tampil bersih (baik saat tersedia maupun fallback) tanpa memicu error `500` atau horizontal overflow.
  - [ ] Jalankan test dan konfirmasi status **MERAH** sebelum implementasi.

---

## Fase 2 — Server Service & Caching

### Langkah 2: Service GitHub Activity (`src/lib/github.ts`)
- **Target:** `src/lib/github.ts`, `.env.example`
- **Commit:** `feat(github): add cached GitHub public activity fetcher with fallback`
- **Checklist:**
  - [ ] Ambil data profil & `PushEvent` dari `api.github.com` menggunakan `GITHUB_USERNAME` (default `Avin1731`) dan opsional `GITHUB_TOKEN`.
  - [ ] Terapkan `revalidate: 300`, timeout `5s`, dan stale-cache/fallback aman jika rate-limit atau offline.
  - [ ] Tambah `GITHUB_USERNAME` & komentar opsional `GITHUB_TOKEN` ke `.env.example`.

---

## Fase 3 — REST Endpoint

### Langkah 3: Endpoint `GET /api/github/activity`
- **Target:** `src/app/api/github/activity/route.ts`
- **Commit:** `feat(api): add /api/github/activity endpoint with limit validation`
- **Checklist:**
  - [ ] Validasi query `?limit=` (`1..10`, default `5`) → `400` jika tidak valid.
  - [ ] Kembalikan `GitHubActivityPayload` (`200`) atau `503` sesuai `openapi.yaml`.

---

## Fase 4 — Public UI Widget & Green Verification

### Langkah 4: Komponen `GitHubActivityWidget` & Integrasi di `/about`
- **Target:** `src/components/about/github-activity-widget.tsx`, `src/app/(public)/about/page.tsx`
- **Commit:** `feat(ui): add GitHub live activity widget to About page`
- **Checklist:**
  - [ ] Buat komponen `GitHubActivityWidget` yang menampilkan daftar commit terbaru (`sha`, pesan singkat, repo, tanggal) + fallback state rapi.
  - [ ] Pasang widget di `/about` secara non-blocking.
  - [ ] Verifikasi `tsc --noEmit`, `eslint`, `knip`, `pnpm build`, dan Playwright test **HIJAU** tanpa mengubah assertion test.
