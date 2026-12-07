# PRD — Projects Multi-Semester, Multi-Repo, Certificates & Home Showcase

**Target Branch:** `feat/projects-certificates` (dari `dev`)  
**Scope:** Pembaruan fitur Projects (kategori, master semester dinamis, multi-periode, multi-repo), galeri Sertifikat/Kompetisi, relasi Blog ↔ Project, dan Home Showcase terstruktur.

---

## 1. Masalah

1. **Urutan & periode waktu proyek tidak fleksibel:** `/projects` saat ini hanya mengurutkan berdasarkan `createdAt`, belum mendukung tanggal mulai saja (`startDate`), rentang (`startDate`–`endDate`, mis. Jun–Ags 2026), atau proyek multi-periode/multi-semester (seperti proyek PAD yang dikerjakan di Semester 3 dan Semester 4).
2. **Semester kuliah berubah-ubah tiap tahun:** Bulan mulai dan selesai semester tidak selalu seragam, sehingga admin perlu mengelola daftar **Semester** (nama, urutan, tanggal mulai & selesai aktual) langsung dari dashboard.
3. **Satu proyek sering memiliki lebih dari satu repository:** Proyek fullstack/multi-platform membutuhkan beberapa link repo berlabel (mis. `FE Web`, `FE Mobile`, `BE`), bukan hanya 1 field `repoUrl`.
4. **Kategori proyek & sertifikat belum terstruktur:** Proyek (`Kampus`, `Eksperimen`, `Lomba`, `Fork`) belum memiliki filter kategori/semester, dan sertifikat (`Lomba`, `Sertifikasi`, `Penghargaan`) belum punya tempat khusus maupun relasi ke cerita di `/blog`.
5. **Landing page (`/`) belum menampilkan kurasi karya & prestasi terbaik:** Pengunjung belum langsung disuguhi 3 proyek pilihan admin, highlight sertifikasi, dan highlight kompetisi beserta tombol menuju halaman penuhnya.

---

## 2. Solusi & Ruang Lingkup Fitur

| Area | Perubahan yang Dilakukan |
| :--- | :--- |
| **Master Semesters** | Tabel `semesters` + CRUD di `/dashboard/semesters` (atau tab di `/dashboard/projects`) agar admin bisa menambah/mengedit semester aktual (`label`, `number`, `startDate`, `endDate`). |
| **Projects Fleksibel** | `projects` mendapat `category`, `featuredOrder`, relasi `project_semesters` (bisa pilih 0, 1, atau banyak semester), `project_periods` (bisa 1 tanggal `startDate` saja, `startDate–endDate`, atau >1 rentang), dan `project_repos` (banyak repo berlabel seperti `FE Web`, `FE Mobile`, `BE`). |
| **Certificates & Story Link** | Tabel `certificates` (`Lomba`, `Sertifikasi`, `Penghargaan`), CRUD `/dashboard/certificates`, dan field `projectId` opsional pada `posts` untuk relasi Blog ↔ Project. |
| **Home Showcase (`/`)** | Menampilkan **Top 3 Featured Projects** (urutan pilihan admin), **Highlight Sertifikasi**, dan **Highlight Kompetisi/Lomba** (hanya yang berstatus `isFeatured`, disembunyikan bila 0 item; dilengkapi placeholder awal agar admin bisa mengira-ngira tata letak), masing-masing dengan tombol *View All / Load More* ke `/projects` dan `/about#certificates`. |
| **Public Pages** | `/projects` memakai Filter Tabs kategori + filter semester di URL (`?category=...&semester=...&q=...`), menampilkan rentang periode, daftar repo berlabel, serta tombol `"Read Story"` (mendukung 1 atau >1 artikel terkait). `/about` menampilkan galeri Sertifikasi & Kompetisi dengan **modal preview (lightbox)**. `/blog/[slug]` menampilkan kartu *Related Project*. |

---

## 3. Out of Scope

- **AI RAG Chatbot, Spotify/GitHub Live Widget, i18n, dan PWA** (tetap di Phase 10 terpisah).
- **Sinkronisasi teks dua arah (copy/mirror konten)** antara `posts` dan `projects`.
- **Verifikasi otomatis sertifikat ke API pihak ketiga** (Coursera/Dicoding/dll.).
- **Upload file PDF sertifikat ke server lokal** (gunakan gambar Cloudinary atau URL kredensial eksternal).

---

## 4. Acceptance Criteria

- [x] **AC-1 (Urutan & Multi-Periode):** Admin dapat membuat/mengubah semester (`label`, `number` unik, `startDate`, `endDate >= startDate`), lalu menautkan 1 atau lebih semester serta 1 atau lebih rentang tanggal (baik `startDate` saja maupun `startDate–endDate`) pada sebuah proyek; `/projects` mengurutkan berdasarkan periode terbaru.
- [x] **AC-2 (Multi-Repo Berlabel):** Admin dapat menambahkan lebih dari 1 repository berlabel (mis. `FE Web`, `BE`) pada satu proyek, dan semuanya tampil rapi di kartu `/projects` serta kartu *Related Project* di `/blog/[slug]`.
- [x] **AC-3 (Filter Kategori & Semester):** `/projects` mendukung filter `category` (`Kampus`, `Eksperimen`, `Lomba`, `Fork`), `semester`, dan pencarian `q` lewat URL query yang persisten.
- [x] **AC-4 (Certificates Modal & Multi-Post Link):** Admin dapat CRUD sertifikat (`Lomba`, `Sertifikasi`, `Penghargaan`) dan menautkan 1 atau lebih artikel blog ke satu proyek; `/about` menampilkan galeri sertifikat dengan **modal preview (lightbox)**, `/projects` menampilkan `"Read Story"` (langsung ke artikel jika 1, atau daftar jika >1), dan `/blog/[slug]` menampilkan *Related Project*.
- [x] **AC-5 (Home Curated Showcase):** `/` hanya menampilkan item `isFeatured` pilihan admin (maksimal 3 per section, hide jika kosong — dengan dukungan placeholder sementara di tahap awal), beserta tombol redirect ke `/projects` dan `/about#certificates`.
- [ ] **AC-6 (Validasi, Keamanan & Mobile):** Database menegakkan `CHECK`, `UNIQUE`, dan `FK`; endpoint non-login mengembalikan `401`, non-admin `403`, input invalid `400`; `tsc`, `eslint`, `knip`, `pnpm build`, dan Playwright E2E (termasuk viewport `390x844`) lulus. *(Menunggu run CI PR ke `dev`.)*
