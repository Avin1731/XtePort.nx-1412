# PRD — GitHub Live Activity (Profile, Contribution Heatmap & Updated Repos)

**Target Branch:** `feat/github-widget` (dari `dev`)  
**Scope:** Menampilkan profil ringkas GitHub, Contribution Heatmap 1 tahun, dan daftar repository publik yang baru diperbarui secara **realtime** di `/about`.

---

## 1. Masalah

1. **Aktivitas coding harian belum terlihat di portfolio:** Pengunjung belum bisa melihat konsistensi aktivitas coding tahunan maupun repository publik yang paling baru diperbarui.
2. **Pesan commit mentah kurang cocok untuk pengunjung umum:** Pesan commit internal (seperti `fix typo` atau `wip`) terasa kurang informatif bagi recruiter dibanding daftar **repository yang baru di-update** beserta bahasa pemrograman & waktu update terakhirnya.
3. **Kebutuhan data realtime & ketahanan rate-limit:** Data harus selalu mencerminkan kondisi live saat halaman dibuka (`no-store`), sambil tetap aman terhadap skenario token kosong atau gangguan jaringan di CI.

---

## 2. Solusi & Ruang Lingkup Fitur

| Area | Perubahan yang Dilakukan |
| :--- | :--- |
| **Realtime GitHub Service** | `src/lib/github.ts` mengambil data **live (`cache: "no-store"`)** dalam 1 panggilan **GitHub GraphQL API** (bila `GITHUB_TOKEN` tersedia) untuk mendapat: profil (`publicRepos`, `followers`), **Contribution Calendar** (52 minggu + total kontribusi), dan **Recently Updated Repositories** (`pushedAt DESC`, nama, deskripsi, bahasa utama, stars, URL). Jika `GITHUB_TOKEN` kosong, otomatis fallback ke GitHub REST `/users/{username}` + `/users/{username}/repos?sort=pushed`. |
| **REST Endpoint** | `GET /api/github/activity?limit=1..10` (default `5`) mengembalikan payload realtime dengan header `Cache-Control: no-store` (`200`, `400`, `503`). |
| **UI Widget (`/about`)** | Komponen `GitHubActivityWidget` menampilkan: (1) Header profil `@Avin1731` + badge repos/followers, (2) **Contribution Heatmap** interaktif (tooltip tanggal & jumlah kontribusi), dan (3) daftar **Recently Updated Repositories** beserta waktu update terakhir + link ke repo, serta fallback state bersih bila API tidak tersedia. |

---

## 3. Out of Scope

- **Integrasi Spotify "Now Playing"** (dihapus dari roadmap).
- **Changelog per project di `/projects`** (sudah terwakili oleh relasi Blog ↔ Project `"Read Story"` dan feed repository terupdate di `/about`).
- **Repository privat / login GitHub per pengunjung** — hanya menampilkan repository dan kontribusi publik.

---

## 4. Acceptance Criteria

- [ ] **AC-1 (Profil, Heatmap & Updated Repos):** `GET /api/github/activity` mengembalikan profil ringkas, `totalContributions` + `weeks` (saat `GITHUB_TOKEN` tersedia), dan daftar repository publik terurut `pushedAt DESC` sesuai `limit`.
- [ ] **AC-2 (Realtime Fetch & Timeout Safe):** Pemanggilan ke GitHub API menggunakan `cache: "no-store"` dengan timeout `<= 5s` dan tetap menggabungkan profil + heatmap + updated repos dalam 1 GraphQL request bila token aktif.
- [ ] **AC-3 (Validation & Graceful Fallback):** Parameter `limit` di luar `1..10` mengembalikan `400`; jika GitHub API gagal/offline, endpoint mengembalikan status terkontrol (`503` atau fallback `available: false`) dan `/about` tetap render normal tanpa error `500`.
- [ ] **AC-4 (UI & Mobile):** Heatmap dan daftar repo tampil rapi tanpa horizontal overflow di viewport `390x844`; `tsc`, `eslint`, `knip`, `pnpm build`, dan Playwright E2E lulus.
