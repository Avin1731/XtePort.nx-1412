import { GITHUB_ACCOUNTS } from "@/lib/socials";

export interface GitHubContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface GitHubAccountSummary {
  username: string;
  label: string;
  profileUrl: string;
  publicRepos: number;
  followers: number;
  totalContributions: number | null;
  contributionWeeks: Array<{ days: GitHubContributionDay[] }>;
  updatedRepos: GitHubUpdatedRepo[];
}

export interface GitHubUpdatedRepo {
  name: string;
  fullName: string;
  owner: string;
  description: string | null;
  language: string | null;
  languages: string[];
  stars: number;
  url: string;
  pushedAt: string;
}

export interface GitHubActivityPayload {
  available: boolean;
  accounts: GitHubAccountSummary[];
  updatedRepos: GitHubUpdatedRepo[];
  fetchedAt: string;
}

const REQUEST_TIMEOUT_MS = 5000;

function resolveConfiguredAccounts(): Array<{ username: string; label: string }> {
  const multi = process.env.GITHUB_USERNAMES?.trim();
  const single = process.env.GITHUB_USERNAME?.trim();
  const rawList = multi
    ? multi
        .split(",")
        .map((u) => u.trim())
        .filter(Boolean)
    : single
      ? [single]
      : GITHUB_ACCOUNTS.map((a) => a.username);

  return rawList.map((username, idx) => {
    const known = GITHUB_ACCOUNTS.find(
      (a) => a.username.toLowerCase() === username.toLowerCase()
    );
    return {
      username,
      label: known?.label ?? (idx === 0 ? "Primary" : `Account ${idx + 1}`),
    };
  });
}

function mapContributionLevel(level: string): 0 | 1 | 2 | 3 | 4 {
  switch (level) {
    case "FIRST_QUARTILE":
      return 1;
    case "SECOND_QUARTILE":
      return 2;
    case "THIRD_QUARTILE":
      return 3;
    case "FOURTH_QUARTILE":
      return 4;
    default:
      return 0;
  }
}

async function fetchAccountGraphQL(
  username: string,
  label: string,
  token: string
): Promise<{
  account: GitHubAccountSummary;
  repos: GitHubUpdatedRepo[];
} | null> {
  const query = `
    query($login: String!) {
      user(login: $login) {
        login
        url
        followers { totalCount }
        repositories(
          first: 10
          privacy: PUBLIC
          isFork: false
          ownerAffiliations: [OWNER, COLLABORATOR]
          orderBy: { field: PUSHED_AT, direction: DESC }
        ) {
          totalCount
          nodes {
            name
            nameWithOwner
            description
            url
            stargazerCount
            pushedAt
            isPrivate
            isFork
            owner { login }
            primaryLanguage { name }
            languages(first: 10, orderBy: { field: SIZE, direction: DESC }) {
              nodes { name }
            }
          }
        }
        contributionsCollection {
          contributionCalendar {
            totalContributions
            weeks {
              contributionDays {
                date
                contributionCount
                contributionLevel
              }
            }
          }
          commitContributionsByRepository(maxRepositories: 20) {
            repository {
              name
              nameWithOwner
              description
              url
              stargazerCount
              pushedAt
              isPrivate
              isFork
              owner { login }
              primaryLanguage { name }
              languages(first: 10, orderBy: { field: SIZE, direction: DESC }) {
                nodes { name }
              }
            }
          }
          pullRequestContributionsByRepository(maxRepositories: 20) {
            repository {
              name
              nameWithOwner
              description
              url
              stargazerCount
              pushedAt
              isPrivate
              isFork
              owner { login }
              primaryLanguage { name }
              languages(first: 10, orderBy: { field: SIZE, direction: DESC }) {
                nodes { name }
              }
            }
          }
        }
      }
    }
  `;

  const response = await fetch("https://api.github.com/graphql", {
    method: "POST",
    cache: "no-store",
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
      "User-Agent": "a-1412-portfolio",
    },
    body: JSON.stringify({ query, variables: { login: username } }),
  });

  if (!response.ok) return null;

  type GraphQLRepoNode = {
    name: string;
    nameWithOwner: string;
    description: string | null;
    url: string;
    stargazerCount: number;
    pushedAt: string;
    isPrivate?: boolean;
    isFork?: boolean;
    owner: { login: string };
    primaryLanguage: { name: string } | null;
    languages?: { nodes: Array<{ name: string }> } | null;
  };

  const json = (await response.json()) as {
    data?: {
      user?: {
        login: string;
        url: string;
        followers: { totalCount: number };
        repositories: {
          totalCount: number;
          nodes: GraphQLRepoNode[];
        };
        contributionsCollection: {
          contributionCalendar: {
            totalContributions: number;
            weeks: Array<{
              contributionDays: Array<{
                date: string;
                contributionCount: number;
                contributionLevel: string;
              }>;
            }>;
          };
          commitContributionsByRepository: Array<{
            repository: GraphQLRepoNode;
          }>;
          pullRequestContributionsByRepository: Array<{
            repository: GraphQLRepoNode;
          }>;
        };
      };
    };
  };

  const user = json.data?.user;
  if (!user) return null;

  const contributedNodes: GraphQLRepoNode[] = [
    ...user.contributionsCollection.commitContributionsByRepository.map(
      (item) => item.repository
    ),
    ...user.contributionsCollection.pullRequestContributionsByRepository.map(
      (item) => item.repository
    ),
  ];

  // Prioritize repos the account actually contributed to (commits/PRs);
  // fall back to direct OWNER/COLLABORATOR repos if no recent contributions exist.
  const sourceNodes =
    contributedNodes.length > 0
      ? [...contributedNodes, ...user.repositories.nodes]
      : user.repositories.nodes;

  const uniqueRepos = new Map<string, GitHubUpdatedRepo>();
  for (const repo of sourceNodes) {
    if (repo.isPrivate || repo.isFork) continue;
    if (!uniqueRepos.has(repo.nameWithOwner)) {
      const languageList =
        repo.languages?.nodes.map((lang) => lang.name).filter(Boolean) ?? [];
      const primary = repo.primaryLanguage?.name ?? languageList[0] ?? null;
      const languages =
        languageList.length > 0 ? languageList : primary ? [primary] : [];

      uniqueRepos.set(repo.nameWithOwner, {
        name: repo.name,
        fullName: repo.nameWithOwner,
        owner: repo.owner.login,
        description: repo.description,
        language: primary,
        languages,
        stars: repo.stargazerCount,
        url: repo.url,
        pushedAt: repo.pushedAt,
      });
    }
  }

  const repos: GitHubUpdatedRepo[] = Array.from(uniqueRepos.values()).sort(
    (a, b) => new Date(b.pushedAt).getTime() - new Date(a.pushedAt).getTime()
  );

  const account: GitHubAccountSummary = {
    username: user.login,
    label,
    profileUrl: user.url,
    publicRepos: user.repositories.totalCount,
    followers: user.followers.totalCount,
    totalContributions:
      user.contributionsCollection.contributionCalendar.totalContributions,
    contributionWeeks:
      user.contributionsCollection.contributionCalendar.weeks.map((week) => ({
        days: week.contributionDays.map((day) => ({
          date: day.date,
          count: day.contributionCount,
          level: mapContributionLevel(day.contributionLevel),
        })),
      })),
    updatedRepos: repos,
  };

  return { account, repos };
}

async function fetchAccountRest(
  username: string,
  label: string
): Promise<{
  account: GitHubAccountSummary;
  repos: GitHubUpdatedRepo[];
} | null> {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "a-1412-portfolio",
  };

  const [userRes, reposRes] = await Promise.all([
    fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, {
      cache: "no-store",
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      headers,
    }),
    fetch(
      `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=pushed&per_page=10&type=all`,
      {
        cache: "no-store",
        signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
        headers,
      }
    ),
  ]);

  if (!userRes.ok) return null;

  const userData = (await userRes.json()) as {
    login: string;
    html_url: string;
    public_repos: number;
    followers: number;
  };

  const reposData = reposRes.ok
    ? ((await reposRes.json()) as Array<{
        name: string;
        full_name: string;
        description: string | null;
        language: string | null;
        stargazers_count: number;
        html_url: string;
        pushed_at: string;
        fork: boolean;
        owner: { login: string };
      }>)
    : [];

  const repos = reposData
    .filter((r) => !r.fork)
    .map((r) => ({
      name: r.name,
      fullName: r.full_name,
      owner: r.owner?.login || r.full_name.split("/")[0] || userData.login,
      description: r.description,
      language: r.language,
      languages: r.language ? [r.language] : [],
      stars: r.stargazers_count,
      url: r.html_url,
      pushedAt: r.pushed_at,
    }));

  return {
    account: {
      username: userData.login,
      label,
      profileUrl: userData.html_url,
      publicRepos: userData.public_repos,
      followers: userData.followers,
      totalContributions: null,
      contributionWeeks: [],
      updatedRepos: repos,
    },
    repos,
  };
}

export async function getGitHubActivity(
  limit = 6
): Promise<GitHubActivityPayload> {
  const configured = resolveConfiguredAccounts();
  const token = process.env.GITHUB_TOKEN?.trim();

  const results = await Promise.all(
    configured.map(async ({ username, label }) => {
      try {
        if (token) {
          const gql = await fetchAccountGraphQL(username, label, token);
          if (gql) return gql;
        }
        return await fetchAccountRest(username, label);
      } catch {
        return null;
      }
    })
  );

  const successful = results.filter(
    (item): item is NonNullable<typeof item> => item !== null
  );

  if (successful.length === 0) {
    return {
      available: false,
      accounts: configured.map(({ username, label }) => ({
        username,
        label,
        profileUrl: `https://github.com/${username}`,
        publicRepos: 0,
        followers: 0,
        totalContributions: null,
        contributionWeeks: [],
        updatedRepos: [],
      })),
      updatedRepos: [],
      fetchedAt: new Date().toISOString(),
    };
  }

  const repoMap = new Map<string, GitHubUpdatedRepo>();
  for (const entry of successful) {
    for (const repo of entry.repos) {
      const existing = repoMap.get(repo.fullName);
      if (
        !existing ||
        new Date(repo.pushedAt).getTime() >
          new Date(existing.pushedAt).getTime()
      ) {
        repoMap.set(repo.fullName, repo);
      }
    }
  }

  const updatedRepos = Array.from(repoMap.values())
    .sort(
      (a, b) =>
        new Date(b.pushedAt).getTime() - new Date(a.pushedAt).getTime()
    )
    .slice(0, limit);

  return {
    available: true,
    accounts: successful.map((s) => ({
      ...s.account,
      updatedRepos: s.account.updatedRepos
        .slice()
        .sort(
          (a, b) =>
            new Date(b.pushedAt).getTime() - new Date(a.pushedAt).getTime()
        )
        .slice(0, limit),
    })),
    updatedRepos,
    fetchedAt: new Date().toISOString(),
  };
}
