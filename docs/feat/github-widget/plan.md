# Plan Implementasi — Multi-Account GitHub Widget & Socials (`feat/github-widget`)

Rencana dibagi menjadi **4 langkah independen** per fase (1 langkah = 1 commit), mengikuti aturan **Red → Green**.

---

## Fase 1 — Red-First Tests

### Langkah 1: Commit Acceptance Test Gagal (Red) untuk Multi-Account GitHub API, Widget & Social Links
- **Target:** `tests/e2e/github-widget.spec.ts`
- **Commit:** `test(e2e): add failing tests for multi-account GitHub activity and unified social links`
- **Checklist:**
  - [x] Tulis test API untuk `GET /api/github/activity?limit=0` (`400`), `limit=15` (`400`), dan `GET /api/github/activity?limit=5` (`200` dengan `accounts` + `updatedRepos` berformat `owner/repo` atau `503` terukur saat offline).
  - [x] Tulis test UI di `/` dan `/about` untuk memastikan section **GitHub Activity** tampil (termasuk link ke `Avin1731` & `Xte-1412`) serta tautan sosial (LinkedIn, Threads, Instagram, Discord, `avinpaliling2004@gmail.com`) tersedia dan aman di `390x844`.
  - [x] Jalankan test dan konfirmasi status **MERAH** (`GET /api/github/activity` mengembalikan `404` sebelum implementasi).

---

## Fase 2 — Realtime Multi-Account GitHub Service & Social Registry

### Langkah 2: Service `src/lib/github.ts` + Registry `src/lib/socials.ts` & Brand Icons
- **Target:** `src/lib/github.ts`, `src/lib/socials.ts`, `src/components/icons/brand-icons.tsx`, `.env.example`
- **Commit:** `feat(github): add multi-account GitHub GraphQL/REST service and unified social icons`
- **Checklist:**
  - [x] Implementasikan `getGitHubActivity(limit)` dengan `cache: "no-store"` untuk `GITHUB_USERNAMES` (`Avin1731,Xte-1412`), termasuk repo organisasi (`ownerAffiliations: [OWNER, ORGANIZATION_MEMBER, COLLABORATOR]`) dalam format `owner/repo`.
  - [x] Gunakan REST fallback otomatis bila `GITHUB_TOKEN` tidak tersedia.
  - [x] Buat `src/lib/socials.ts` (2 GitHub, LinkedIn, Threads, Instagram, Discord, `avinpaliling2004@gmail.com`) dan lengkapi ikon SVG outline seragam (`ThreadsIcon`, `InstagramIcon`, `DiscordIcon`) di `brand-icons.tsx`.
  - [x] Update `.env.example` dengan `GITHUB_USERNAMES` & `GITHUB_TOKEN`.

---

## Fase 3 — REST Endpoint

### Langkah 3: Endpoint `GET /api/github/activity`
- **Target:** `src/app/api/github/activity/route.ts`
- **Commit:** `feat(api): add /api/github/activity multi-account realtime endpoint`
- **Checklist:**
  - [x] Validasi `?limit=` (`1..10`, default `5`) → `400` bila invalid.
  - [x] Kembalikan `GitHubActivityPayload` (`200`) dengan header `Cache-Control: no-store`, atau `503` bila seluruh akun gagal dijangkau.

---

## Fase 4 — Public UI Widget, Social Links & Green Verification

### Langkah 4: `GitHubActivityWidget`, `<SocialLinks />` & Integrasi di `/`, `/about`, Footer
- **Target:** `src/components/about/github-activity-widget.tsx`, `src/components/layout/social-links.tsx`, `src/app/(public)/about/page.tsx`, `src/components/home/hero-section.tsx`, `src/components/home/cta-section.tsx`, `src/components/layout/footer.tsx`
- **Commit:** `feat(ui): add multi-account GitHub widget and unified social links`
- **Checklist:**
  - [x] Buat `GitHubActivityWidget` dengan header 2 akun GitHub (`Avin1731` & `Xte-1412`), Contribution Heatmap dengan tab/switcher per akun, dan daftar **Recently Updated Repositories** berformat `owner/repo`.
  - [x] Pasang `<SocialLinks />` dengan ikon konsisten di Hero (`/`), About (`/about`), dan Footer, serta perbarui `mailto:avinpaliling2004@gmail.com` di CTA (`/`).
  - [ ] Verifikasi `tsc --noEmit`, `eslint`, `knip`, `pnpm build`, dan Playwright test **HIJAU** tanpa mengubah assertion test. (`tsc`, `eslint`, `knip`, dan verifikasi live dev API/SSR lokal lulus; `pnpm build` gagal di sandbox karena `fonts.googleapis.com` tidak terjangkau dan Playwright Chromium E2E menunggu CI).
