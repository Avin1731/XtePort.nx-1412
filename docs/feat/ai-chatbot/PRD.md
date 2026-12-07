# PRD — AI RAG Portfolio Chatbot (Free-Tier & Anti-Abuse)

**Target Branch:** `feat/projects-certificates` (implementasi lanjutan di branch aktif)  
**Scope:** Upgrade `ChatWidget` dari FAQ statis menjadi AI RAG assistant berbasis data lokal portfolio dengan proteksi anti-eksploitasi, kontrol kuota free-tier, dan eskalasi pesan ke Admin Inbox + Email.

---

## 1. Masalah

1. **FAQ statis terbatas:** `ChatWidget` saat ini hanya menjawab 6 chip pertanyaan statis; pertanyaan bebas dari user langsung masuk ke tabel `messages` tanpa jawaban instan.
2. **Data lokal web belum dimanfaatkan:** Informasi lengkap di PostgreSQL (`profile`, `experience`, `projects`, `semesters`, `certificates`, `posts`, `tech_stack`) belum dapat dikorelasikan secara otomatis untuk menjawab pertanyaan recruiter/pengunjung.
3. **Risiko pemborosan kuota & eksploitasi:** Tanpa pembatasan panjang input, rate-limiting per IP, batas kuota harian/bulanan, dan guardrail topik, API key free-tier berisiko habis oleh spammer, bot, atau pertanyaan di luar konteks portfolio (*prompt injection* / tanya hal umum).
4. **Butuh jalur eskalasi ke pemilik situs:** Jika pertanyaan berada di luar data web atau butuh kontak personal, pengunjung tetap harus bisa meneruskan pesan ke notif web admin + email admin dengan mulus.

---

## 2. Solusi & Ruang Lingkup Fitur

| Area | Perubahan yang Dilakukan |
| :--- | :--- |
| **RAG Context Builder** | Mengambil & merangkum data lokal PostgreSQL (`profile`, `experience`, `tech_stack`, `projects` + repos/semesters, `certificates`, `posts` published) dengan cache TTL agar hemat query DB dan hemat token LLM. |
| **AI Response Engine (Free Tier)** | Menggunakan **Gemini API Free Tier** (`GEMINI_API_KEY`) dengan `maxOutputTokens` terbatas dan instruksi sistem untuk **mengkorelasikan data**, memecah pertanyaan multi-bagian, menyertakan **referensi tautan internal** (`/projects`, `/blog/[slug]`, `/about#certificates`), serta **menolak halus & profesional** pertanyaan di luar topik portfolio. |
| **Anti-Eksploitasi & Quota Guard** | Validasi panjang input (`<= 350` karakter), riwayat chat dibatasi (`<= 4` turn terakhir), deteksi pola spam/prompt-injection dasar, **rate limit per IP** (per jam & per hari) + **batas kuota harian global** di database (`ai_usage_logs`), serta fallback aman saat kuota habis (`429`/`503`). |
| **Eskalasi Langsung ke Admin** | Setiap jawaban AI yang tidak menemukan data relevan (atau saat user menekan tombol **"Send directly to Avin"**) menyediakan opsi meneruskan pertanyaan ke `sendMessage()` → tersimpan di `/dashboard/messages` (notif web admin) dan mengirim email alert ke `ADMIN_EMAIL`. |
| **Widget UI & Prompt Templates** | Memperbarui template pertanyaan cepat di `ChatWidget` agar sesuai dengan karya, lomba, sertifikat, dan ketersediaan kerja, plus tampilan link referensi yang bisa diklik. |

---

## 3. Out of Scope

- **Streaming token WebSocket/SSE kompleks** — response JSON terstruktur (`reply`, `references`, `suggestContact`, `offTopic`) sudah cukup cepat dan mudah dikontrol outputnya.
- **Menjawab pengetahuan umum di luar portfolio** (coding PR user lain, soal matematika, berita umum, dll.).
- **Upload file/gambar di dalam chat widget** atau penyimpanan riwayat percakapan jangka panjang per user di database.

---

## 4. Acceptance Criteria

- [x] **AC-1 (Grounded RAG & Korelasi Data):** Pertanyaan yang relevan dengan data lokal (mis. proyek lomba, tech stack, sertifikat, atau artikel terkait) menghasilkan jawaban terolah yang mengkorelasikan data dan menyertakan tautan referensi internal yang valid.
- [x] **AC-2 (Penolakan Off-Topic Profesional):** Pertanyaan di luar konteks portfolio (atau percobaan *prompt injection*) ditolak dengan bahasa yang sopan, profesional, tidak kaku, dan diarahkan kembali ke topik portfolio tanpa membocorkan system prompt/env.
- [x] **AC-3 (Anti-Spam & Free-Tier Quota Guard):** Input kosong/`> 350` karakter ditolak (`400`); request melebihi batas per-IP atau batas kuota harian global mengembalikan `429` dengan fallback FAQ & opsi kontak admin.
- [x] **AC-4 (Eskalasi ke Admin Inbox + Email):** User dapat langsung meneruskan pertanyaannya ke admin dari widget (memicu insert `messages` + badge dashboard + email ke `ADMIN_EMAIL` via `sendEmail()`).
- [ ] **AC-5 (Graceful Fallback & Quality):** Jika `GEMINI_API_KEY` belum dikonfigurasi atau upstream gagal, endpoint mengembalikan status terkontrol (`503`) dan UI tetap berfungsi memakai FAQ statis + kontak langsung; `tsc`, `eslint`, `knip`, `pnpm build`, dan Playwright E2E lulus. *(Lokal `tsc`, `eslint`, & `/api/chat` sudah teruji; full Playwright CI menunggu push & PR.)*
