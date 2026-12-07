# Plan Implementasi — GitHub Live Widget (`feat/github-widget`)

Rencana dibagi menjadi **4 langkah independen** per fase (1 langkah = 1 commit), mengikuti aturan **Red → Green**.

---

## Fase 1 — Red-First Tests

### Langkah 1: Commit Acceptance Test Gagal (Red) untuk `/api/github/activity` & Widget UI
- **Target:** `tests/e2e/github-widget.spec.ts`
- **Commit:** `test(e2e): add failing tests for realtime GitHub activity API and widget`
- **Checklist:**
  - [ ] Tulis test API untuk `GET /api/github/activity?limit=0` (`400`), `limit=15` (`400`), dan `GET /api/github/activity?limit=5` (`200` dengan `updatedRepos` & `contributionWeeks` atau `503` terukur saat offline/rate-limit).
  - [ ] Tulis test UI di `/about` untuk memastikan section **GitHub Activity** tampil bersih (baik dengan heatmap + updated repos maupun fallback) dan aman di viewport mobile `390x844`.
  - [ ] Jalankan test dan konfirmasi status **MERAH** sebelum implementasi.

---

## Fase 2 — Realtime GitHub Service

### Langkah 2: Service GitHub GraphQL + REST Fallback (`src/lib/github.ts`)
- **Target:** `src/lib/github.ts`, `.env.example`
- **Commit:** `feat(github): add realtime GitHub GraphQL and REST fallback service`
- **Checklist:**
  - [ ] Implementasikan `getGitHubActivity(limit)` dengan `cache: "no-store"` dan timeout `5s`.
  - [ ] Gunakan **GitHub GraphQL API** saat `GITHUB_TOKEN` tersedia untuk mengambil profil, `contributionCalendar` (52 minggu), dan `updatedRepos` (`orderBy: PUSHED_AT DESC`) dalam 1 request.
  - [ ] Gunakan **GitHub REST API** (`/users/{username}` + `/users/{username}/repos?sort=pushed`) sebagai fallback otomatis bila `GITHUB_TOKEN` tidak diset.
  - [ ] Tambah `GITHUB_USERNAME` & `GITHUB_TOKEN` di `.env.example`.

---

## Fase 3 — REST Endpoint

### Langkah 3: Endpoint `GET /api/github/activity`
- **Target:** `src/app/api/github/activity/route.ts`
- **Commit:** `feat(api): add /api/github/activity realtime endpoint`
- **Checklist:**
  - [ ] Validasi query `?limit=` (`1..10`, default `5`) → `400` jika tidak valid.
  - [ ] Kembalikan `GitHubActivityPayload` (`200`) dengan header `Cache-Control: no-store`, atau `503` bila upstream gagal.

---

## Fase 4 — Public UI Widget & Green Verification

### Langkah 4: Komponen `GitHubActivityWidget` & Integrasi di `/about`
- **Target:** `src/components/about/github-activity-widget.tsx`, `src/app/(public)/about/page.tsx`
- **Commit:** `feat(ui): add realtime GitHub heatmap and updated repos widget to About page`
- **Checklist:**
  - [ ] Buat komponen `GitHubActivityWidget` yang merender profil ringkas, **Contribution Heatmap** (scrollable rapi di mobile), daftar **Recently Updated Repositories** (`pushedAt`), dan fallback state.
  - [ ] Pasang widget di `/about` (`export const dynamic = "force-dynamic"` atau fetch realtime) agar selalu fresh.
  - [ ] Verifikasi `tsc --noEmit`, `eslint`, `knip`, `pnpm build`, dan Playwright test **HIJAU** tanpa mengubah assertion test.
