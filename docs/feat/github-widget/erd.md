# Bentuk Data & Arsitektur Multi-Account — GitHub Live Widget

**Branch:** `feat/github-widget`

---

## 1. Keputusan Skema Database

- **Tidak ada perubahan tabel PostgreSQL** (`src/db/schema.ts` tetap tidak berubah).
- Fetch berjalan secara **realtime (`cache: "no-store"`)** ke GitHub GraphQL API (`GITHUB_TOKEN`) atau GitHub REST API publik sebagai fallback.

---

## 2. Bentuk Data Internal (`GitHubActivityPayload`)

```ts
export interface GitHubContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface GitHubAccountSummary {
  username: string;             // e.g. "Avin1731" | "Xte-1412"
  label: string;                // e.g. "Primary" | "Secondary"
  profileUrl: string;
  publicRepos: number;
  followers: number;
  totalContributions: number | null;
  contributionWeeks: Array<{ days: GitHubContributionDay[] }>;
}

export interface GitHubUpdatedRepo {
  name: string;                 // e.g. "AC-MyLaprak"
  fullName: string;             // Standardized "owner/repo", e.g. "AcademyCity-RND/AC-MyLaprak"
  owner: string;                // e.g. "AcademyCity-RND"
  description: string | null;
  language: string | null;
  stars: number;
  url: string;
  pushedAt: string;             // ISO-8601
}

export interface GitHubActivityPayload {
  available: boolean;
  accounts: GitHubAccountSummary[];
  updatedRepos: GitHubUpdatedRepo[];
  fetchedAt: string;
}
```

---

## 3. Environment Variables & Konfigurasi

- `GITHUB_USERNAMES`: Opsional, comma-separated, default `"Avin1731,Xte-1412"`.
- `GITHUB_USERNAME`: Backward-compatible fallback bila hanya 1 akun yang diset.
- `GITHUB_TOKEN`: Sangat disarankan untuk produksi (`read:user`), mengaktifkan Contribution Calendar 1 tahun untuk kedua akun + repo organisasi dan batas 5.000 req/jam.
- *(Catatan Email)*: `ADMIN_EMAIL` di `.env` & Vercel tetap dipertahankan di email operasional aktif (tidak perlu diubah); sedangkan alamat kontak publik di website diseragamkan ke `avinpaliling2004@gmail.com` lewat `src/lib/socials.ts`.
