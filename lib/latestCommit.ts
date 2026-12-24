export interface Commit {
  message: string;
  url: string;
  date: string;
}

/** Latest commit of a public repo ("owner/name"), or null if unavailable. */
export async function getLatestCommit(
  repo: string,
  init?: RequestInit
): Promise<Commit | null> {
  try {
    const res = await fetch(
      `https://api.github.com/repos/${repo}/commits?per_page=1`,
      init
    );
    if (!res.ok) return null;

    const [latest] = await res.json();

    return {
      message: latest.commit.message.split("\n")[0],
      url: latest.html_url,
      date: new Date(latest.commit.committer.date).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        timeZone: "UTC",
      }),
    };
  } catch {
    return null;
  }
}
