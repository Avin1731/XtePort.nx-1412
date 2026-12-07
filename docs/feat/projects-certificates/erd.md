# ERD & Rencana Migrasi Database

**Branch:** `feat/projects-certificates`  
**ORM:** Drizzle ORM (`src/db/schema.ts`) + PostgreSQL (Neon / `postgres:16` CI)

---

## 1. Entity Relationship Diagram

```mermaid
erDiagram
    semesters {
        uuid id PK
        integer number "UNIQUE, NOT NULL, CHECK >= 1"
        text label "NOT NULL (mis. Semester 3)"
        timestamp start_date "NOT NULL"
        timestamp end_date "NOT NULL, CHECK end_date >= start_date"
        timestamp created_at "NOT NULL, DEFAULT now()"
    }

    projects {
        text id PK
        text title "NOT NULL"
        text description "NOT NULL"
        text category "NOT NULL, DEFAULT 'Eksperimen', CHECK IN ('Kampus','Eksperimen','Lomba','Fork')"
        text image_url
        text demo_url
        text repo_url "Legacy fallback (nullable)"
        text tech_stack
        boolean is_featured "DEFAULT false"
        integer featured_order "Nullable (urutan tampil di Home)"
        timestamp sort_date "NOT NULL, DEFAULT now() (derived latest period)"
        timestamp created_at
    }

    project_semesters {
        text project_id PK,FK "-> projects.id (ON DELETE CASCADE)"
        uuid semester_id PK,FK "-> semesters.id (ON DELETE CASCADE)"
    }

    project_periods {
        uuid id PK
        text project_id FK "NOT NULL -> projects.id (ON DELETE CASCADE)"
        timestamp start_date "NOT NULL"
        timestamp end_date "Nullable, CHECK (end_date IS NULL OR end_date >= start_date)"
        integer sort_order "NOT NULL, DEFAULT 0"
    }

    project_repos {
        uuid id PK
        text project_id FK "NOT NULL -> projects.id (ON DELETE CASCADE)"
        text label "NOT NULL (mis. FE Web, FE Mobile, BE)"
        text url "NOT NULL"
        integer sort_order "NOT NULL, DEFAULT 0"
    }

    posts {
        uuid id PK
        text title "NOT NULL"
        text slug "UNIQUE, NOT NULL"
        text excerpt "NOT NULL"
        text content "NOT NULL"
        text project_id FK "Nullable -> projects.id (ON DELETE SET NULL)"
        boolean is_published "DEFAULT false"
        timestamp created_at
    }

    certificates {
        uuid id PK
        text title "NOT NULL"
        text issuer "NOT NULL"
        text category "NOT NULL, CHECK IN ('Lomba','Sertifikasi','Penghargaan')"
        timestamp issued_at "NOT NULL"
        text image_url
        text credential_url
        boolean is_featured "NOT NULL, DEFAULT false"
        integer featured_order "Nullable"
        text project_id FK "Nullable -> projects.id (ON DELETE SET NULL)"
        uuid post_id FK "Nullable -> posts.id (ON DELETE SET NULL)"
        timestamp created_at "NOT NULL, DEFAULT now()"
    }

    projects ||--o{ project_semesters : "has semesters"
    semesters ||--o{ project_semesters : "assigned to"
    projects ||--o{ project_periods : "has 1..N time ranges"
    projects ||--o{ project_repos : "has 0..N labeled repos"
    projects ||--o{ posts : "project_id (optional)"
    projects ||--o{ certificates : "project_id (optional)"
    posts ||--o{ certificates : "post_id (optional)"
```

---

## 2. Detail Tabel & Constraint Database

1. **`semesters` (Baru):**
   - `number` (`integer`, `NOT NULL`, `UNIQUE`, `CHECK (number >= 1)`).
   - `label` (`text`, `NOT NULL`), `start_date` (`timestamp`, `NOT NULL`), `end_date` (`timestamp`, `NOT NULL`, `CHECK (end_date >= start_date)`).
2. **`projects` (Update):**
   - `category` (`text`, `NOT NULL`, default `'Eksperimen'`, `CHECK (category IN ('Kampus', 'Eksperimen', 'Lomba', 'Fork'))`).
   - `featured_order` (`integer`, nullable) untuk mengatur prioritas Top 3 di Home `/`.
   - `sort_date` (`timestamp`, `NOT NULL`, default `now()`) selalu disinkronkan dari tanggal terbaru pada `project_periods` (atau `created_at` jika belum ada periode) agar query `ORDER BY sort_date DESC` cepat dan terindeks (`projects_category_sort_idx`).
3. **`project_semesters` (Baru — Many-to-Many):**
   - Composite Primary Key `(project_id, semester_id)`, keduanya `ON DELETE CASCADE`. Mendukung proyek multi-semester seperti PAD (Semester 3 & 4).
4. **`project_periods` (Baru):**
   - Mendukung 1 tanggal (`start_date` terisi, `end_date = NULL`), 1 rentang (`start_date`–`end_date`), atau lebih dari 1 rentang waktu per proyek.
   - Constraint: `CHECK (end_date IS NULL OR end_date >= start_date)`.
5. **`project_repos` (Baru):**
   - Mendukung >1 repository berlabel (`FE Web`, `FE Mobile`, `BE`, dll.) per proyek, `ON DELETE CASCADE`.
6. **`posts` (Update):**
   - `project_id` (`text`, nullable `REFERENCES projects(id) ON DELETE SET NULL`).
7. **`certificates` (Baru):**
   - `category` (`text`, `NOT NULL`, `CHECK (category IN ('Lomba', 'Sertifikasi', 'Penghargaan'))`), `is_featured` (`boolean`, `NOT NULL`, default `false`), `featured_order` (`integer`, nullable), `project_id` (`ON DELETE SET NULL`), `post_id` (`uuid`, `ON DELETE SET NULL`).

---

## 3. Rencana Migrasi

1. Update `src/db/schema.ts` dan verifikasi dengan `pnpm exec drizzle-kit check`.
2. Push skema ke database (`pnpm exec drizzle-kit push` / `--force` di CI).
3. Backfill proyek lama:
   - Set `sort_date = COALESCE(created_at, now())`.
   - Salin `repo_url` lama yang tidak kosong ke `project_repos` dengan label `'Repository'` (jika belum ada entri di `project_repos`).
