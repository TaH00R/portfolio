"use client";

import { useEffect, useState } from "react";
import { FaGithub } from "react-icons/fa";
import { currentProject } from "@/data/projects";

interface Commit {
  message: string;
  url: string;
  date: string;
}

export default function CurrentlyWorkingOn() {
  const { title, description, tags, metrics, repo } = currentProject;
  const [commit, setCommit] = useState<Commit | null>(null);

  // Fetched in the browser so it stays current between deploys.
  // If GitHub is unavailable, the commit line is simply left out.
  useEffect(() => {
    const controller = new AbortController();

    fetch(`https://api.github.com/repos/${repo}/commits?per_page=1`, {
      signal: controller.signal,
    })
      .then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
      .then(([latest]) =>
        setCommit({
          message: latest.commit.message.split("\n")[0],
          url: latest.html_url,
          date: new Date(latest.commit.committer.date).toLocaleDateString(
            "en-US",
            { month: "short", day: "numeric", year: "numeric" }
          ),
        })
      )
      .catch(() => {});

    return () => controller.abort();
  }, [repo]);

  return (
    <section
      id="current"
      className="mx-auto mt-24 max-w-5xl px-6"
    >
      <h2 className="mb-10 font-mono text-3xl font-bold">
        currently working on
      </h2>

      <article
        className="
          rounded-xl
          border border-zinc-800
          bg-zinc-950/40
          p-5
        "
      >
        <h3 className="font-mono text-xl font-bold">{title}</h3>

        <p className="mt-2 text-sm leading-6 text-zinc-400">
          {description}
        </p>

        <p className="mt-3 font-mono text-xs leading-5 text-zinc-500">
          {metrics}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="
                rounded-md
                border border-zinc-800
                px-2.5
                py-1
                font-mono
                text-xs
                text-zinc-300
              "
            >
              {tag}
            </span>
          ))}
        </div>

        {commit && (
          <p className="mt-5 font-mono text-xs leading-5 text-zinc-500">
            latest commit ({commit.date}):{" "}
            <a
              href={commit.url}
              target="_blank"
              rel="noopener noreferrer"
              className="break-words text-zinc-300 transition hover:text-white"
            >
              {commit.message}
            </a>
          </p>
        )}

        <div className="pt-6 font-mono text-sm">
          <a
            href={`https://github.com/${repo}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-zinc-400 transition hover:text-white"
          >
            <FaGithub />
            GitHub
          </a>
        </div>
      </article>
    </section>
  );
}
