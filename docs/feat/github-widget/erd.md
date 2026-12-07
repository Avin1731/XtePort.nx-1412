# Bentuk Data & Arsitektur Cache — GitHub Live Widget

**Branch:** `feat/github-widget`

---

## 1. Keputusan Skema Database

Fitur **GitHub Live Widget** bersifat **read-only external API aggregation** dari GitHub REST API (`https://api.github.com/users/{username}` dan `/users/{username}/events/public`).

- **Tidak ada perubahan / penambahan tabel PostgreSQL** (`src/db/schema.ts` tidak perlu dimodifikasi maupun dimigrasi).
- Data di-cache di layer server Next.js (`fetch(..., { next: { revalidate: 300 } })` + in-memory stale cache fallback selama proses server hidup) sehingga bebas dari tambahan query DB maupun beban migrasi.

---

## 2. Bentuk Data Internal (`GitHubActivityPayload`)

```ts
export interface GitHubCommitItem {
  sha: string;          // 7-char short SHA
  message: string;      // First line of commit message (max 100 chars)
  repo: string;         // owner/repo
  repoUrl: string;      // https://github.com/owner/repo
  commitUrl: string;    // https://github.com/owner/repo/commit/<sha>
  createdAt: string;    // ISO-8601 timestamp
}

export interface GitHubActivityPayload {
  available: boolean;
  username: string;
  profileUrl: string;
  publicRepos: number;
  followers: number;
  commits: GitHubCommitItem[];
  fetchedAt: string;    // ISO-8601 timestamp
}
```

---

## 3. Environment Variables

- `GITHUB_USERNAME`: Opsional, default `"Avin1731"`.
- `GITHUB_TOKEN`: Opsional (Personal Access Token read-only public scope) untuk menaikkan rate limit dari 60 req/jam ke 5.000 req/jam.
