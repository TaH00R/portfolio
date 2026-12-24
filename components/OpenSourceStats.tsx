"use client";

import { useEffect, useState } from "react";
import { getMergedPullRequests, type PullRequest } from "@/lib/github";

interface Props {
  /** The merged pull requests when the site was built. */
  initialPullRequests: PullRequest[] | null;
}

export default function OpenSourceStats({ initialPullRequests }: Props) {
  const [pullRequests, setPullRequests] = useState(initialPullRequests ?? []);

  // Refreshed in the browser so it stays current between deploys.
  useEffect(() => {
    const controller = new AbortController();

    getMergedPullRequests({ signal: controller.signal }).then((latest) => {
      if (latest?.length) setPullRequests(latest);
    });

    return () => controller.abort();
  }, []);

  if (pullRequests.length === 0) return null;

  const repositories = new Set(pullRequests.map((pr) => pr.repo)).size;

  return (
    <details className="group mt-3">
      <summary className="cursor-pointer font-mono text-xs leading-5 text-zinc-300 marker:text-zinc-500 hover:text-white">
        {pullRequests.length} merged pull requests across {repositories}{" "}
        repositories
      </summary>

      <ul className="mt-3 space-y-3 border-l border-zinc-800 pl-4">
        {pullRequests.map((pr) => (
          <li key={pr.url}>
            <a
              href={pr.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group/pr block text-sm leading-6"
            >
              <span className="text-zinc-300 transition group-hover/pr:text-white group-hover/pr:underline">
                {pr.title}
              </span>
              <span className="block font-mono text-xs text-zinc-500">
                {pr.repo}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}
