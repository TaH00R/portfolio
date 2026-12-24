"use client";

import { useEffect, useState } from "react";

// Merged pull requests to other people's public repositories. My own repos,
// organizations and team projects are left out.
const QUERY =
  "author:TaH00R type:pr is:merged is:public -user:TaH00R -org:TechnicalBoard-IIITG -org:Flare-Help -repo:kensh1ken/ReliefChain";

/** Shown until the live numbers load, or if they can't be. */
const FALLBACK = { pullRequests: 9, repositories: 7 };

export default function OpenSourceStats() {
  const [stats, setStats] = useState(FALLBACK);

  useEffect(() => {
    const controller = new AbortController();

    fetch(
      `https://api.github.com/search/issues?per_page=100&q=${encodeURIComponent(QUERY)}`,
      { signal: controller.signal }
    )
      .then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
      .then((data: { total_count: number; items: { repository_url: string }[] }) => {
        if (data.total_count === 0) return;

        setStats({
          pullRequests: data.total_count,
          repositories: new Set(data.items.map((pr) => pr.repository_url)).size,
        });
      })
      .catch(() => {});

    return () => controller.abort();
  }, []);

  return (
    <a
      href={`https://github.com/search?type=pullrequests&q=${encodeURIComponent(QUERY)}`}
      target="_blank"
      rel="noopener noreferrer"
      className="mt-3 inline-block font-mono text-xs leading-5 text-zinc-300! underline! underline-offset-4 transition hover:text-white!"
    >
      {stats.pullRequests} merged pull requests across {stats.repositories}{" "}
      repositories
    </a>
  );
}
