# ERD & Rencana Migrasi Database — AI Chatbot Guardrails

**Branch:** `feat/projects-certificates`  
**ORM:** Drizzle ORM (`src/db/schema.ts`) + PostgreSQL

---

## 1. Sumber Data RAG (Read-Only) + Tabel Guardrail Baru

AI RAG membaca (read-only) dari tabel portfolio yang sudah ada (`profile`, `experience`, `tech_stack`, `projects` + relasinya, `certificates`, `posts` published), serta mencatat pemakaian kuota & rate limit di tabel baru **`ai_chat_usage`** agar pembatasan per-IP dan kuota harian tetap akurat di lingkungan serverless (Vercel).

```mermaid
erDiagram
    ai_chat_usage {
        uuid id PK
        text client_hash "NOT NULL (SHA-256 IP + UA/salt)"
        text bucket_date "NOT NULL (YYYY-MM-DD UTC)"
        integer request_count "NOT NULL, DEFAULT 1, CHECK >= 1"
        timestamp last_request_at "NOT NULL, DEFAULT now()"
        timestamp window_started_at "NOT NULL, DEFAULT now()"
        integer window_count "NOT NULL, DEFAULT 1, CHECK >= 1"
    }

    messages {
        uuid id PK
        text user_id "Nullable"
        text content "NOT NULL"
        boolean is_read "DEFAULT false"
        timestamp created_at
    }
```

---

## 2. Detail Tabel & Constraint Database

### `ai_chat_usage` (Baru)

| Kolom | Tipe PostgreSQL | Constraint | Keterangan |
| :--- | :--- | :--- | :--- |
| `id` | `uuid` | `PRIMARY KEY DEFAULT gen_random_uuid()` | Primary key |
| `client_hash` | `text` | `NOT NULL` | Hash SHA-256 IP pengunjung (tanpa menyimpan IP mentah demi privasi) |
| `bucket_date` | `text` | `NOT NULL` | Tanggal UTC `YYYY-MM-DD` untuk kuota harian |
| `request_count` | `integer` | `NOT NULL DEFAULT 1, CHECK (request_count >= 1)` | Total request client pada hari tersebut |
| `window_started_at` | `timestamp` | `NOT NULL DEFAULT now()` | Awal window rate-limit per menit/jam |
| `window_count` | `integer` | `NOT NULL DEFAULT 1, CHECK (window_count >= 1)` | Jumlah request dalam window singkat |
| `last_request_at` | `timestamp` | `NOT NULL DEFAULT now()` | Timestamp request terakhir (untuk cooldown minimal) |

- **Unique Index:** `UNIQUE (client_hash, bucket_date)` — memastikan 1 baris per pengunjung per hari dan atomic upsert (`ON CONFLICT DO UPDATE`).
- **Index:** `ai_chat_usage_bucket_date_idx` pada `(bucket_date)` — mempercepat agregasi total request harian global (proteksi kuota free tier).

---

## 3. Rencana Migrasi

1. Tambah definisi `aiChatUsage` di `src/db/schema.ts` dan daftarkan di `schemaMap` pada `src/lib/db.ts`.
2. Verifikasi dengan `pnpm exec drizzle-kit check`.
3. Sinkronkan ke Neon & CI test DB dengan `pnpm exec drizzle-kit push`.
