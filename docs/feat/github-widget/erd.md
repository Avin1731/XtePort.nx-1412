# Bentuk Data & Arsitektur Fetch — GitHub Live Widget

**Branch:** `feat/github-widget`

---

## 1. Keputusan Skema Database

- **Tidak ada perubahan / penambahan tabel PostgreSQL** (`src/db/schema.ts` tidak berubah).
- Pengambilan data dilakukan secara **realtime (`cache: "no-store"`)** langsung ke GitHub GraphQL API (dengan `GITHUB_TOKEN`) atau GitHub REST API publik sebagai fallback tanpa `GITHUB_TOKEN`.

---

## 2. Bentuk Data Internal (`GitHubActivityPayload`)

```ts
export interface GitHubContributionDay {
  date: string;           // YYYY-MM-DD
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface GitHubUpdatedRepo {
  name: string;           // e.g. XtePort.nx-1412
  fullName: string;       // e.g. Avin1731/XtePort.nx-1412
  description: string | null;
  language: string | null;
  stars: number;
  url: string;
  pushedAt: string;       // ISO-8601 timestamp
}

export interface GitHubActivityPayload {
  available: boolean;
  username: string;
  profileUrl: string;
  publicRepos: number;
  followers: number;
  totalContributions: number | null;
  contributionWeeks: Array<{ days: GitHubContributionDay[] }>;
  updatedRepos: GitHubUpdatedRepo[];
  fetchedAt: string;
}
```

---

## 3. Environment Variables

- `GITHUB_USERNAME`: Opsional, default `"Avin1731"`.
- `GITHUB_TOKEN`: Sangat disarankan untuk produksi (Personal Access Token read-only `read:user`), dibutuhkan untuk **GitHub GraphQL Contribution Calendar** dan menaikkan batas realtime ke **5.000 req/jam**.
