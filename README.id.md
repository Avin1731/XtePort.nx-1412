<p align="center">
  <img src="public/logo-a1412-exact-dark.svg" alt="Logo A-1412.dev" width="420" />
</p>

# A-1412.dev (XtePort.nx-1412)

[![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=next.js&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Neon-4169E1?logo=postgresql&logoColor=white)](https://neon.tech/)
[![Drizzle ORM](https://img.shields.io/badge/Drizzle-ORM-C5F74F?logo=drizzle&logoColor=black)](https://orm.drizzle.team/)
[![Auth.js](https://img.shields.io/badge/Auth.js-v5-7C3AED)](https://authjs.dev/)
[![Playwright](https://img.shields.io/badge/Playwright-E2E-2EAD33?logo=playwright&logoColor=white)](https://playwright.dev/)

> **Bahasa:** [English](./README.md) | **Bahasa Indonesia**  
> **Production:** [avin1731.xteonlyone.my.id](https://avin1731.xteonlyone.my.id)  
> **Penulis:** HC. Avin Paliling ([Avin1731](https://github.com/Avin1731) / [Xte-1412](https://github.com/Xte-1412))

---

## Gambaran Umum

**A-1412.dev** (`XtePort.nx-1412`) adalah platform portofolio interaktif full-stack, blog teknik, dan ruang komunitas yang dibangun menggunakan Next.js 16 (App Router), PostgreSQL (Neon), Drizzle ORM, dan Tailwind CSS v4. Aplikasi ini berfungsi sebagai etalase publik untuk proyek perangkat lunak, sertifikasi, dan tulisan teknis, sekaligus dilengkapi CMS mandiri, notifikasi email otomatis, widget aktivitas GitHub multi-akun realtime, asisten AI berbasis portofolio, serta dukungan dwibahasa Inggris/Indonesia.

---

## Tampilan Antarmuka

<p align="center">
  <img src="public/screenshots/hero-preview.jpg" alt="Pratinjau Hero dan Navigasi A-1412.dev" width="840" />
</p>

*Halaman utama dengan logo adaptif tema, tautan sosial terpadu, toggle bahasa EN/ID, pengubah tema gelap/terang, dan asisten AI mengambang.*

---

## Fitur Utama

| Modul | Deskripsi |
| :--- | :--- |
| **Portofolio Publik & Showcase** | Kurasi karya unggulan di beranda, profil & linimasa pengalaman dinamis di `/about`, daftar proyek `/projects` dengan filter semester/kategori/kata kunci, galeri sertifikat `/about#certificates`, serta relasi Blog <-> Project. |
| **GitHub Live Widget Multi-Akun** | Feed realtime (`no-store`) yang menggabungkan akun utama (`Avin1731`) dan kedua (`Xte-1412`) melalui GitHub GraphQL + fallback REST, heatmap kontribusi 53 minggu, daftar repositori berbasis kontribusi commit/PR dalam format `owner/repo`, serta tag bahasa dengan warna standar. |
| **AI RAG Portfolio Assistant** | Widget chat berbasis Gemini (`gemini-3.5-flash-lite`) yang terhubung ke data portofolio lokal, menyertakan tautan rute referensi otomatis, proteksi kuota/rate-limit harian, dan eskalasi langsung ke Admin Inbox + email Resend. |
| **Forum Guestbook Komunitas** | Papan diskusi publik terautentikasi dengan filter topik, tombol like optimistik, balasan berjenjang, pusat notifikasi pengguna, dan balasan resmi admin melalui email. |
| **Dukungan Dwibahasa (EN/ID)** | Bahasa Inggris sebagai default dengan toggle EN/ID persisten berbasis cookie (`a1412-locale`) di header, mencakup label UI, tag kategori non-teknis, serta translasi konten dinamis dengan cache pada proyek, artikel blog, profil, dan guestbook. |
| **Admin CMS & Analitik** | Halaman `/dashboard` terproteksi untuk mengelola Proyek, Semester, Sertifikat, Artikel Blog (upload Cloudinary), Profil/Pengalaman, moderasi Inbox/Guestbook, dan log kunjungan. |
| **Quality Gate CI/CD** | Pemeriksaan otomatis TypeScript, ESLint, analisis dead-code Knip, build produksi Next.js, suite Playwright E2E dengan PostgreSQL terisolasi, Lighthouse CI, dan Release Please. |

---

## Tech Stack

| Lapisan | Teknologi |
| :--- | :--- |
| **Framework & Bahasa** | Next.js 16 (App Router), React 19, TypeScript |
| **Styling & UI** | Tailwind CSS v4, shadcn/ui, Lucide Icons, Framer Motion, Sonner |
| **Database & ORM** | Neon Serverless PostgreSQL, Drizzle ORM |
| **Autentikasi** | Auth.js v5 (Google OAuth) |
| **AI, Email & Media** | Gemini API (`gemini-3.5-flash-lite`), Resend + React Email, Cloudinary |
| **Pengujian & Otomasi** | Playwright, Knip, GitHub Actions, Release Please, Renovate |

---

## Struktur Folder

* `.github/workflows` - Workflow CI quality gate, Playwright E2E, Lighthouse CI, Semantic PR, Release Please, dan health check.
* `scripts` - Script seeding database untuk E2E dan Lighthouse (`seed-test.ts`).
* `tests/e2e` - Suite pengujian Playwright E2E (`auth-and-admin`, `public-routes`, `projects-certificates`, `ai-chatbot`, `github-widget`, `i18n-toggle`).
* `src/app` - Halaman App Router (`(public)` dan `dashboard`), endpoint REST API (`/api/*`), SEO (`sitemap.ts`, `robots.ts`), `error.tsx`, dan `not-found.tsx`.
* `src/actions` - Server Actions untuk proyek, semester, sertifikat, blog, profil, dan moderasi.
* `src/components` - Komponen UI (`ui`), tata letak (`Navbar`, `Footer`, `LanguageToggle`, `ThemeToggle`), section beranda, widget profil/GitHub, widget chat, dan template React Email.
* `src/lib` - Klien database, kamus i18n & helper cookie server, modul Gemini RAG & translasi, agregator GitHub API, helper email, dan skema validasi.
* `src/db` - Definisi skema Drizzle ORM (`schema.ts`).
* `src/proxy.ts` - Proxy proteksi rute `/dashboard` (konvensi Next.js 16).
* `public` - Aset logo SVG, favicon, dan screenshot antarmuka.
* `docs` - Arsip dokumentasi dan spesifikasi fitur lokal (di-ignore di Git, tidak di-track di repo).

---

## Memulai Secara Lokal

### 1. Install Dependencies

```bash
pnpm install
```

### 2. Konfigurasi Environment Variables

Salin `.env.example` menjadi `.env` dan isi kredensial yang diperlukan:

```bash
# Database (Neon PostgreSQL)
DATABASE_URL="postgresql://neondb_owner:..."

# Auth.js v5 (Google OAuth)
AUTH_SECRET="your_secret_key_random_string"
AUTH_GOOGLE_ID="your_google_client_id"
AUTH_GOOGLE_SECRET="your_google_client_secret"

# Akses Admin & URL Publik Aplikasi
ADMIN_EMAIL="your_email@gmail.com"
NEXT_PUBLIC_APP_URL="http://localhost:3000"

# Layanan Email (Resend)
RESEND_API_KEY="re_123..."

# Cloudinary (Media Blog & Proyek)
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME="your_cloud_name"
NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET="your_unsigned_preset"

# AI RAG Chatbot & Translasi Dinamis (Opsional - Gemini)
GEMINI_API_KEY="AIza..."
GEMINI_MODEL="gemini-3.5-flash-lite"
AI_DAILY_QUOTA_LIMIT="250"

# GitHub Live Widget (Opsional - GraphQL Heatmap + 5.000 req/jam)
GITHUB_USERNAMES="Avin1731,Xte-1412"
GITHUB_TOKEN=""
```

### 3. Push Skema Database

```bash
npx drizzle-kit push
```

### 4. Jalankan Server Pengembangan

```bash
pnpm dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser.

### 5. Jalankan Pemeriksaan Kualitas

```bash
pnpm exec tsc --noEmit
pnpm lint
pnpm knip
pnpm build
pnpm test:e2e
```

---

## Rencana Pembaruan Potensial

Iterasi berikutnya yang direncanakan berfokus pada penyempurnaan visual dan pengalaman pengguna:

1. **Penyempurnaan Visual dan Tipografi**
   Menyelaraskan hierarki tipografi, ritme spasi, kontras warna, dan kepadatan kartu secara konsisten di halaman publik maupun admin.
2. **Penyempurnaan Interaksi dan Animasi**
   Memperhalus transisi halaman, micro-interactions, serta feedback state (`hover`, `focus`, `empty`, dan `loading` skeleton).
3. **Audit Pengalaman Pengguna Menyeluruh**
   Audit aksesibilitas (`a11y`), responsivitas mobile (`390x844`), dan performa Lighthouse sebelum rilis `v1.0`.
