# A-1412 Project

> 🌐 **Bahasa:** [English](./README.md) | **Bahasa Indonesia**

Sistem Portofolio Interaktif Dinamis.  
Dibangun dengan Next.js 16, Tailwind v4, dan Shadcn UI.

## 🗺️ Progres Roadmap

### 📦 Phase 0: Init Setup (Completed)
Goal: Pondasi project, repo ready, deployment sukses.
- [x] **Init Project:** Create Next.js app, setup TypeScript, ESLint.
- [x] **UI Base:** Install Tailwind CSS v4, utility, setup Shadcn/UI.
- [x] **Assets & Fonts:** Setup folder `public`, import font (Geist).
- [x] **Deployment:** Push ke GitHub & Connect ke Vercel (Production Ready).

### 🎨 Phase 1: UI & Animation (Completed)
Goal: Tampilan visual, layouting, dark mode, dan animasi "PPT".
- [x] **Theme System:** Dark/Light mode toggle (`next-themes`).
- [x] **Global Layout:** Responsive Navbar (Sticky) & Footer.
- [x] **Animation Engine:** Framer Motion setup & `FadeIn` wrapper.
- [x] **Landing Page:** Hero Section with text reveal animation.
- [x] **Highlights:** Scrollable Tech Stack & About sections.
- [x] **CTA:** Download CV & Contact section.

### 🧠 Phase 2: Auth & Database (Completed)
Goal: Otak backend, koneksi database, sistem login, dan CMS Schema.
- [x] **DB Setup:** Setup Neon (PostgreSQL) & Connection String.
- [x] **ORM Config:** Install Drizzle ORM & Schema setup (Projects, Tech, Profile).
- [x] **Auth:** Setup Auth.js (v5) dengan Google OAuth.
- [x] **Migrations:** Push schema database pertama & Login UI.

### 🛡️ Phase 3: Dashboard & Content Control (Completed)
Goal: Dashboard admin, CMS Portfolio, dan Tracking Pengunjung.
- [x] **Role Setup:** Set role 'admin' manual di database (Drizzle Studio).
- [x] **Middleware:** Proteksi route `/dashboard` (Hanya email owner yang boleh akses).
- [x] **Admin Layout:** Buat Sidebar dan Layout khusus Dashboard admin (No Scrollbars).
- [x] **Visitor Tracking:** Server action untuk catat IP dan User Agent saat page load.
- [x] **Dashboard Stats:** UI kartu statistik (Total Visitors, Total Projects) & Tabel Visitor Log.
- [x] **CMS Project:** CRUD tabel `projects` (Tambah/Edit portfolio dari UI).
- [x] **CMS Tech Stack:** CRUD tabel `tech_stack` (Manage skill icon).

### 💬 Phase 4: Interactive & Community (Completed)
Goal: Chatbot widget, Guestbook, dan Message System.
- [x] **Guestbook:** Fitur komentar publik sederhana (Buku Tamu) dengan auth.
- [x] **Admin Guestbook:** Moderasi pesan masuk (Hapus pesan spam/kasar).
- [x] **Chat Widget UI:** Floating Action Button, Animations, & Glassmorphism UI.
- [x] **FAQ Logic:** Logic chatbot sederhana (pilih pertanyaan -> muncul jawaban).
- [x] **Message System:** Server Action untuk User post pesan privat ke database.
- [x] **Admin Inbox:** Dashboard UI untuk membaca dan menghapus pesan masuk.

### 🔔 Phase 5: Advanced Features & Engagement (Completed)
Goal: Upgrade Guestbook jadi Forum (Sidebar), Notifikasi, dan Email.
- [x] **Guestbook V2 (Forum UI):** Implementasi Topic Tags, Filtering, dan Sidebar Kanan.
- [x] **Admin Notif System:** Lonceng Header & Sidebar Badges (Inbox & Guestbook).
- [x] **Navigation UX:** Home link & Smart Admin Trigger di Navbar.
- [x] **Email Setup:** Setup Resend SDK & Domain verification.
- [x] **Reply System:** Admin balas pesan inbox -> Masuk email user (via Resend).

### 🚀 Phase 6: Guestbook V3 (Social Style) (Completed)
Goal: Interaksi 2 Arah, Like, Threaded Replies, & User Notifications.
- [x] **Database Upgrade:** Buat tabel `GuestbookReplies`, `GuestbookLikes`, & `UserNotifications`.
- [x] **Social UI (Frontend):** Tombol Like (Optimistic), Reply (Nested), & Thread View.
- [x] **User Notification Center:** Lonceng Notifikasi di Navbar User & Realtime updates.
- [x] **Email Loop:** Notifikasi email saat user lain membalas komentar (Fixed via Manual Query).

### 🛡️ Phase 7: Admin Social Management (Completed)
Goal: Kontrol penuh Admin terhadap fitur sosial baru & Interaksi Official.
- [x] **Admin Dashboard Integration:** Integrasi tab khusus & Thread Sheet UI dengan Post Highlight.
- [x] **Moderation:** Admin bisa menghapus balasan toxic tanpa menghapus induk postingan.
- [x] **Thread View:** Admin bisa melihat konteks percakapan penuh (Parent Post + Replies).
- [x] **Official Reply:** Admin reply via Dashboard -> Mengirim email "Official Response" ke user.
- [x] **UX Polish:** Hide Chatbot di Dashboard & Perbaikan layout email templates.

### 📝 Phase 8: Dynamic Content Engine (Feature-Based) (Completed)
Branch: `feat/dynamic-content` | Goal: Migrasi konten statis menjadi dinamis (Database) secara bertahap per fitur.

#### A. The Blog Engine (First Priority)
- [x] **DB Schema:** Membuat tabel `posts` (Title, Slug, Content, Tags, Published Status).
- [x] **Server Actions:** Membuat `src/actions/blog.ts` untuk Create, Read, Update, Delete artikel.
- [x] **Admin CMS:** Membuat halaman Dashboard `/dashboard/blog` (List) dan `/dashboard/blog/new` (Editor).
- [x] **Public Page (List):** Membuat halaman `/blog` untuk menampilkan daftar artikel terbaru dari DB.
- [x] **Public Page (Detail):** Membuat halaman `/blog/[slug]` untuk membaca artikel full.

#### B. The Profile & About Engine (Second Priority)
- [x] **DB Schema:** Tabel `profile` (Bio, Avatar, Headline, dll) dan `experience` (Work History) sudah ditambahkan.
- [x] **Server Actions:** `src/actions/profile.ts` sudah tersedia untuk update profile dan CRUD Experience.
- [x] **Admin CMS:** Halaman Dashboard `/dashboard/profile` sudah tersedia untuk form profile dan timeline manager.
- [x] **Public Page:** Halaman `/about` sudah merender data profile + timeline dari database.

#### C. Projects Dynamic Integration (Third Priority)
- [x] **Refactor Frontend:** Implementasi halaman publik Projects di `src/app/(public)/projects/page.tsx` tanpa data statis.
- [x] **Data Fetching:** Render data memakai server action `getPublicProjects()` dengan `db.query.projects.findMany()`.
- [x] **Final Check:** Card project, fallback image, dan link demo/repo sudah tampil dari database.

#### D. Global Search Engine (Fourth Priority)
- [x] **Search Contract:** Query parameter `q` sudah distandarkan pada halaman `/blog` dan `/projects`.
- [x] **Server Actions:** Keyword search di `src/actions/blog.ts` dan `src/actions/projects.ts` sudah aktif berbasis `ilike`.
- [x] **Public UI:** Search Bar reusable sudah terintegrasi pada halaman publik Blog dan Projects.
- [x] **Search UX:** Result count, empty-state, clear filter, dan persist query pada pagination sudah berjalan.
- [x] **Final Check:** Hasil pencarian lintas konten sudah konsisten, URL shareable, dan type-check aman.

### ✨ Phase 9: Polish & SEO (Completed)
Branch: `feat/polish-seo` | Goal: Finishing touches, SEO, dan performa sebelum rilis.
- [x] **SEO Meta:** Setup Metadata API (Title, Desc, OpenGraph/Twitter Cards, `sitemap.xml`, `robots.txt`) dinamis per halaman.
- [x] **Loading States:** Skeleton Loading untuk UX lebih halus saat fetch data (About/Projects/Blog/Guestbook).
- [x] **Error Handling:** Custom 404 (Not Found) dan Global Error (`500`) pages yang konsisten.
- [x] **Mobile Check:** Final verification responsiveness lintas rute publik (`390x844` via Playwright).
- [x] **Final Release:** Merge semua ke `main` dan production deploy (`v0.4.0`).

### ✨ Phase 9.5: Showcase, Multi-Semester Projects, Certificates & Email Alerts
Branch: `feat/projects-certificates` | Goal: Kurasi Home Showcase, proyek multi-semester/multi-repo, galeri sertifikat, relasi Blog ↔ Project, dan alert email admin.
- [x] **Master Semesters:** Tabel `semesters` + CRUD di `/dashboard/projects` agar tanggal semester aktual dapat dikelola dari dashboard.
- [x] **Projects Fleksibel:** Kategori (`Kampus`, `Eksperimen`, `Lomba`, `Fork`), multi-semester, multi-periode (`startDate` / rentang), multi-repo berlabel (`FE Web`, `BE API`, dll.), mode **Edit Project**, dan filter URL di `/projects`.
- [x] **Certificates & Story Link:** Tabel `certificates` (`Lomba`, `Sertifikasi`, `Penghargaan`), CRUD `/dashboard/certificates`, modal preview di `/about#certificates`, dan relasi Blog ↔ Project (`"Read Story"` ↔ `"Related Project"`).
- [x] **Home Showcase:** Curated Top 3 Featured Projects, Certifications, dan Competitions beserta tombol redirect ke halaman penuh.
- [x] **Admin Email Alerts:** Notifikasi email otomatis ke `ADMIN_EMAIL` via Resend saat ada pesan ChatWidget atau entri Guestbook baru.

### 🔮 Phase 10: Future Expansion
Goal: Upgrade kecerdasan (AI), Integrasi API Pihak Ketiga, Internationalization, & Skalabilitas.
- [x] **AI RAG Chatbot:** Upgrade `ChatWidget` dengan Gemini Free Tier berbasis data lokal portfolio, rate-limit/anti-eksploitasi, link referensi otomatis, dan eskalasi ke Admin Inbox + Email.
- [x] **GitHub Live Widget:** Multi-account realtime GitHub activity (`Avin1731` & `Xte-1412`), 1-year contribution heatmap, recently updated repositories (`owner/repo`), dan unified social links.
- [x] **Internationalization (i18n):** Dukungan dua bahasa (**English** default / **Bahasa Indonesia**) dengan toggle persisten di Navbar dan README bilingual.
- [x] **Testing Suite:** E2E Testing (Playwright) terintegrasi di CI dengan Postgres terisolasi.

### 🎨 Phase 11: Polish Appearance & Experience (Final Iteration)
Goal: Penyempurnaan visual, tipografi, animasi, micro-interactions, responsivitas, dan audit final UX/UI (`/impeccable`).
- [ ] **Visual & Typography Polish:** Penyelarasan hierarki visual, spacing, contrast, dan konsistensi komponen di seluruh halaman.
- [ ] **Interaction & Motion Refinement:** Peningkatan transisi halaman, micro-interactions, dan feedback state (`hover`, `focus`, `empty`, `loading`).
- [ ] **Final Experience Audit:** Audit aksesibilitas, mobile responsiveness, dan performa lintas viewport.

## 🛠️ Tech Stack
* **Framework:** Next.js 16 (App Router)
* **Language:** TypeScript
* **Styling:** Tailwind CSS v4
* **UI Library:** shadcn/ui, Lucide React, Sonner (Toast)
* **Animation:** Framer Motion
* **Database:** PostgreSQL (Neon) + Drizzle ORM
* **Auth:** Auth.js (NextAuth v5)
* **Email & Media:** Resend API + React Email, Cloudinary
* **Testing & CI/CD:** Playwright, Knip, GitHub Actions, Release Please, Renovate
* **Utils:** Date-fns

## 📂 Struktur Folder
* `.github/workflows` - CI Quality Gate, Playwright E2E, Lighthouse CI, Semantic PR, Release Please, & Health Check.
* `docs` - Arsip dokumentasi historis (`docs/Rekap.md`) & dokumen perencanaan fitur (`docs/feat/*`).
* `scripts` - Database seeding script untuk E2E & Lighthouse (`seed-test.ts`).
* `tests/e2e` - Suite Playwright E2E test (`auth-and-admin`, `public-routes`, `projects-certificates`, `ai-chatbot`, `github-widget`, `i18n-toggle`).
* `src/app` - Pages, App Router, REST API (`/api/*`), SEO (`sitemap.ts`/`robots.ts`), `error.tsx`, `not-found.tsx`.
* `src/actions` - Server Actions (Backend Logic).
* `src/components/ui` - Shadcn atomic components, skeleton loaders, & status view.
* `src/components/layout` - Navbar, Footer, Sidebar, Toggle Bahasa & Tema.
* `src/components/dashboard` - Admin specific components (Forms, Tables).
* `src/components/emails` - React Email templates.
* `src/components/home` - Landing page sections.
* `src/components/animation` - Reusable motion wrappers.
* `src/lib` - Utilities, DB config, Mail helper (`mail.ts`), i18n (`i18n.ts`), & Site config (`site.ts`).
* `src/db` - Drizzle schema (`schema.ts`).
* `src/proxy.ts` - Route guard `/dashboard` (Next.js 16 proxy convention).

## 🚀 Memulai Secara Lokal

### 1. Install Dependencies
```bash
pnpm install
# atau
npm install
```

### 2. Konfigurasi Environment Variables
Buat file `.env` di root direktori dan tambahkan variabel berikut:

```bash
# Database (Neon PostgreSQL)
DATABASE_URL="postgresql://neondb_owner:..."

# Auth Secret (Generate random string untuk enkripsi)
AUTH_SECRET="your_secret_key_random_string"

# Google OAuth (Untuk Login)
AUTH_GOOGLE_ID="your_google_client_id"
AUTH_GOOGLE_SECRET="your_google_client_secret"

# Admin Access
ADMIN_EMAIL="your_email@gmail.com"

# Email Service (Resend)
RESEND_API_KEY="re_123..."

# NEXT_PUBLIC_APP_URL untuk konfigurasi URL aplikasi
NEXT_PUBLIC_APP_URL="http://localhost:3000"

# Cloudinary (Upload Gambar Blog)
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME="your_cloud_name"
NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET="your_unsigned_preset"

# AI RAG Chatbot (Gemini Free Tier - Optional)
GEMINI_API_KEY="AIza..."
GEMINI_MODEL="gemini-3.5-flash-lite"
AI_DAILY_QUOTA_LIMIT="250"

# GitHub Live Widget (Optional - GraphQL Heatmap + 5000 req/hr)
GITHUB_USERNAMES="Avin1731,Xte-1412"
GITHUB_TOKEN=""
```

### 3. Migrasi Database
Push skema ke database Neon untuk membuat tabel:

```bash
npx drizzle-kit push
```

### 4. Jalankan Development Server
Jalankan server lokal:

```bash
pnpm dev
# atau
npm run dev
```
Buka http://localhost:3000 di browser untuk melihat hasilnya.
