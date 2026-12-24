const API = "https://api.github.com";

/**
 * Pull requests merged into other people's public repositories. My own repos,
 * organizations and team projects are left out.
 */
const MERGED_PULL_REQUESTS =
  "author:TaH00R type:pr is:merged is:public -user:TaH00R -org:TechnicalBoard-IIITG -org:Flare-Help -repo:kensh1ken/ReliefChain";

export interface Commit {
  message: string;
  url: string;
  date: string;
}

export interface PullRequest {
  title: string;
  url: string;
  repo: string;
}

/** Fetches and converts a response, or returns null if it's unavailable. */
async function request<T>(
  path: string,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  convert: (data: any) => T,
  init?: RequestInit
): Promise<T | null> {
  try {
    const res = await fetch(`${API}${path}`, init);
    return res.ok ? convert(await res.json()) : null;
  } catch {
    return null;
  }
}

/** `repo` is "owner/name". */
export function getLatestCommit(repo: string, init?: RequestInit) {
  return request<Commit>(
    `/repos/${repo}/commits?per_page=1`,
    ([latest]) => ({
      message: latest.commit.message.split("\n")[0],
      url: latest.html_url,
      date: new Date(latest.commit.committer.date).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        timeZone: "UTC",
      }),
    }),
    init
  );
}

/** Star counts keyed by repo URL. One request covers every repo. */
export function getStars(init?: RequestInit) {
  return request<Record<string, number>>(
    "/users/TaH00R/repos?per_page=100",
    (repos: { html_url: string; stargazers_count: number }[]) =>
      Object.fromEntries(
        repos.map((repo) => [repo.html_url, repo.stargazers_count])
      ),
    init
  );
}

/** Newest first. */
export function getMergedPullRequests(init?: RequestInit) {
  return request<PullRequest[]>(
    `/search/issues?per_page=100&q=${encodeURIComponent(MERGED_PULL_REQUESTS)}`,
    (data) =>
      data.items.map(
        (item: { title: string; html_url: string; repository_url: string }) => ({
          title: item.title,
          url: item.html_url,
          repo: item.repository_url.replace(`${API}/repos/`, ""),
        })
      ),
    init
  );
}
