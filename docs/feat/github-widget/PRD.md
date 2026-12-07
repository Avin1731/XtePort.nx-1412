# PRD — GitHub Live Activity & Recent Commits Widget

**Target Branch:** `feat/github-widget` (dari `dev`)  
**Scope:** Menampilkan aktivitas GitHub publik terkini (recent commits / push events & profil ringkas) di halaman portfolio dengan caching agar tidak terkena rate limit GitHub API.

---

## 1. Masalah

1. **Aktivitas coding harian belum terlihat di portfolio:** Pengunjung hanya melihat proyek yang sudah diinput manual di `/projects`, belum melihat konsistensi commit dan aktivitas pengembangan terbaru di GitHub.
2. **Risiko rate-limit GitHub API:** GitHub unauthenticated REST API membatasi 60 request/jam per IP, sehingga pemanggilan langsung dari client/browser di setiap page load rawan gagal (`403`/`429`).
3. **Ketersediaan fallback offline/CI:** Lingkungan CI/E2E tanpa akses keluar ke `api.github.com` tidak boleh membuat halaman `/` atau `/about` crash saat GitHub API gagal dijangkau.

---

## 2. Solusi & Ruang Lingkup Fitur

| Area | Perubahan yang Dilakukan |
| :--- | :--- |
| **Server-Side GitHub Service** | Modul `src/lib/github.ts` mengambil event publik `PushEvent` terbaru & ringkasan akun dari `https://api.github.com` (`GITHUB_USERNAME` default `Avin1731`, opsional `GITHUB_TOKEN` untuk batas 5.000 req/jam) dengan `revalidate: 300` (5 menit) dan `AbortSignal.timeout(5000)`. |
| **REST Endpoint** | `GET /api/github/activity` (opsional `?limit=1..10`) mengembalikan daftar commit terbaru terolah dan profil ringkas dengan status terstruktur (`200`, `400`, `503`). |
| **UI Widget** | Komponen `GitHubActivityWidget` menampilkan hingga 5 commit terbaru (nama repo, pesan commit ringkas, waktu relatif, dan link ke repo/commit GitHub), plus fallback state yang rapi bila API tidak tersedia. |
| **Integrasi Halaman** | Dipasang di `/about` (dan ringkasan opsional di `/` / landing page) tanpa memperlambat render utama. |

---

## 3. Out of Scope

- **Integrasi Spotify "Now Playing"** (tidak dikerjakan sesuai keputusan roadmap).
- **Private repositories / OAuth login GitHub per pengunjung** — hanya menampilkan aktivitas repository publik.
- **Database persistence jangka panjang untuk riwayat commit** — cukup server-side caching (`revalidate` + in-memory fallback).

---

## 4. Acceptance Criteria

- [ ] **AC-1 (Recent Commits & Repo Info):** `GET /api/github/activity` mengembalikan profil ringkas (`username`, `publicRepos`, `profileUrl`) dan daftar commit publik terbaru (maksimal sesuai `limit`, default `5`).
- [ ] **AC-2 (Caching & Timeout Safe):** Pemanggilan ke `api.github.com` di-cache minimal 5 menit di server dan memakai timeout (`<= 5s`) agar tidak memblokir SSR maupun menghabiskan kuota GitHub API.
- [ ] **AC-3 (Validation & Graceful Fallback):** Parameter `limit` di luar `1..10` mengembalikan `400`; jika `api.github.com` timeout atau terkena rate-limit, endpoint mengembalikan fallback aman (`200` dengan cache terakhir / `available: false` atau `503` terukur) dan halaman `/about` tetap render normal tanpa error `500`.
- [ ] **AC-4 (UI & Mobile):** Widget menampilkan daftar commit atau empty/fallback state dengan rapi dan lulus `tsc`, `eslint`, `knip`, `pnpm build`, serta Playwright E2E (termasuk cek mobile `390x844`).
