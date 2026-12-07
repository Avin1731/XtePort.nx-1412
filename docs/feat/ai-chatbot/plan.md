# Plan Implementasi — AI RAG Portfolio Chatbot (`feat/projects-certificates`)

Rencana dibagi menjadi **5 langkah independen**. Setiap langkah dapat diverifikasi berdiri sendiri dan menghasilkan **1 commit**.

> [!IMPORTANT]
> **Aturan Tes Dulu (Red → Green):** Tulis dan commit test penerimaan untuk API & UI ChatWidget terlebih dahulu dalam kondisi **MERAH**, baru tulis kode implementasi hingga **HIJAU** tanpa melonggarkan assertion test.

---

## Fase 1 — Database Guardrail & Env Setup

### Langkah 1: Skema `ai_chat_usage` & Seed Update
- **Target:** `src/db/schema.ts`, `src/lib/db.ts`, `.env.example`
- **Commit:** `feat(db): add ai_chat_usage table for chatbot rate limit and quota guard`
- **Checklist:**
  - [x] Tambah tabel `ai_chat_usage` (`clientHash`, `bucketDate`, `requestCount`, `windowStartedAt`, `windowCount`, `lastRequestAt`) dengan unique `(clientHash, bucketDate)` & `CHECK` constraints.
  - [x] Daftarkan `aiChatUsage` di `schemaMap` pada `src/lib/db.ts`.
  - [x] Tambah `GEMINI_API_KEY` (dan opsional `GEMINI_MODEL`, `AI_DAILY_QUOTA_LIMIT`) di `.env.example` & CI env placeholder.
- **Selesai / Gagal:** `drizzle-kit check` dan `tsc --noEmit` lulus.

---

## Fase 2 — Red-First Tests

### Langkah 2: Commit Acceptance Test Gagal (Red) untuk `/api/chat` & `ChatWidget`
- **Target:** `tests/e2e/ai-chatbot.spec.ts`
- **Commit:** `test(e2e): add failing tests for AI chatbot validation, rate limit, RAG, and admin escalation`
- **Checklist:**
  - [x] Tulis test API untuk: `400` pada input kosong/`> 350` karakter, `429` saat melebihi rate limit/kuota, respons terstruktur `200` (atau `503` terukur saat key placeholder) dengan `references` & `suggestContact`.
  - [x] Tulis test UI `ChatWidget` untuk template pertanyaan baru, input bebas, tampilan opsi **"Send directly to Avin"**, dan masuknya pesan ke tabel `messages`.
  - [x] Jalankan test sebelum implementasi dan konfirmasi status **MERAH** (`POST /api/chat` mengembalikan `404` sebelum endpoint dibuat).
- **Selesai / Gagal:** Test tercommit dalam kondisi gagal yang jelas.

---

## Fase 3 — RAG Context Builder, Anti-Abuse & Gemini Integration

### Langkah 3: Context Retrieval DB, Rate Limiter & Prompt Guardrail
- **Target:** `src/lib/ai-context.ts`, `src/lib/ai-rate-limit.ts`, `src/lib/ai-chatbot.ts`
- **Commit:** `feat(ai): add portfolio RAG context builder, prompt guardrails, and quota rate limiter`
- **Checklist:**
  - [x] Buat `getPortfolioRagContext()` yang merangkum `profile`, `experience`, `techStack`, `projects` (+ semesters/repos), `certificates`, dan `posts` published dalam format ringkas hemat token (dengan cache TTL).
  - [x] Buat rate limiter PostgreSQL (`ai_chat_usage`) untuk batas per-IP (`cooldown`, batas per-jam, batas per-hari) + batas kuota harian global.
  - [x] Buat modul Gemini (`fetch` ke Gemini API free tier, `maxOutputTokens` terbatasi, JSON structured output `{ reply, references, suggestContact, offTopic }`, serta pre-filter *prompt injection* / karakter spam).
- **Selesai / Gagal:** Modul lulus `tsc --noEmit` & `eslint` tanpa dependency tambahan yang berat.

---

## Fase 4 — API Route `/api/chat`

### Langkah 4: Implementasi Endpoint `POST /api/chat`
- **Target:** `src/app/api/chat/route.ts`
- **Commit:** `feat(api): add /api/chat endpoint with validation, rate limiting, and fallback`
- **Checklist:**
  - [x] Validasi body sesuai `openapi.yaml` (`message` `1..350` char, `history` maks `4` turn).
  - [x] Jalankan rate limiter + quota check → kembalikan `429` dengan `{ error, suggestContact: true }` bila terlampaui.
  - [x] Panggil `askPortfolioAssistant()` dan kembalikan `200` (`reply`, `references`, `suggestContact`, `offTopic`) atau `503` jika `GEMINI_API_KEY` tidak tersedia/error upstream.
- **Selesai / Gagal:** Endpoint lulus `tsc --noEmit` & `eslint` dan merespons sesuai kontrak `openapi.yaml`.

---

## Fase 5 — ChatWidget UI Upgrade & Verifikasi Hijau

### Langkah 5: Upgrade `ChatWidget` dengan AI Mode, Referensi Link & Eskalasi Admin
- **Target:** `src/components/chat/chat-widget.tsx`
- **Commit:** `feat(chat): upgrade ChatWidget with AI RAG responses, internal references, and admin forwarding`
- **Checklist:**
  - [x] Sesuaikan template pertanyaan cepat (`FAQ_DATA`) agar mencakup karya terbaru, lomba/sertifikat, tech stack, dan ketersediaan kerja.
  - [x] Hubungkan input chat ke `POST /api/chat` (dengan mode E2E/fallback aman bila AI unavailable), tampilkan badge link referensi internal (`/projects`, `/blog/...`, `/about#certificates`) yang bisa diklik.
  - [x] Sediakan tombol **"Send directly to Avin"** saat `suggestContact: true` atau kapan saja user ingin meneruskan pesan ke `sendMessage()` (Admin Inbox + Email alert).
  - [ ] Verifikasi `tsc --noEmit`, `eslint`, `knip`, `pnpm build`, dan Playwright test **HIJAU** (`tsc`, `eslint`, `drizzle-kit push`, dan cek live API lokal `/api/chat` sudah lulus; full browser Playwright & `pnpm build` akan berjalan di CI).
- **Selesai / Gagal:** Seluruh checklist terverifikasi lulus tanpa mengubah assertion test Langkah 2.
