"use client";

import { useEffect, useState } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import { BLOG_URL, blogs, type Blog } from "@/data/blogs";

const MAX_POSTS = 5;

/** Reads the posts from the blog's listing page, which has no feed. */
function parseListing(html: string): Blog[] {
  const page = new DOMParser().parseFromString(html, "text/html");

  return [...page.querySelectorAll(".ls-row")]
    .map((row) => {
      const text = (selector: string) =>
        row.querySelector(selector)?.textContent?.trim() ?? "";

      return {
        slug: (row.querySelector("a.ls-dir")?.getAttribute("href") ?? "")
          .replace(/\/$/, ""),
        title: text(".ls-title"),
        date: text(".ls-date"),
        description: text(".ls-desc"),
      };
    })
    .filter(
      ({ slug, title, date }) =>
        /^[\w-]+$/.test(slug) && title && /^\d{4}-\d{2}-\d{2}$/.test(date)
    )
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, MAX_POSTS)
    .map(
      (post) =>
        blogs.find((known) => known.slug === post.slug) ?? {
          ...post,
          date: new Date(post.date).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
            timeZone: "UTC",
          }),
        }
    );
}

export default function Blogs() {
  const [posts, setPosts] = useState(blogs.slice(0, MAX_POSTS));

  useEffect(() => {
    const controller = new AbortController();

    fetch(BLOG_URL, { signal: controller.signal })
      .then((res) => (res.ok ? res.text() : Promise.reject(res.status)))
      .then((html) => {
        const latest = parseListing(html);
        if (latest.length > 0) setPosts(latest);
      })
      .catch(() => {});

    return () => controller.abort();
  }, []);

  return (
    <section
      id="blogs"
      className="mx-auto mt-24 max-w-5xl px-6"
    >
      <h2 className="mb-10 font-mono text-3xl font-bold">
        blogs
      </h2>

      {/* Styled as a terminal window, like the blog it links to. */}
      <div className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950/40">
        <div className="flex items-center justify-between border-b border-zinc-800 bg-zinc-900/40 px-5 py-3 font-mono text-xs text-zinc-500">
          <div className="flex items-center gap-4">
            <span aria-hidden="true" className="flex gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
            </span>
            ~/blog
          </div>

          <a
            href={BLOG_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-zinc-400 transition hover:text-white"
          >
            all blogs
            <FiArrowUpRight size={14} />
          </a>
        </div>

        <ul className="divide-y divide-zinc-800/70">
          {posts.map((blog) => (
            <li key={blog.slug}>
              <a
                href={`${BLOG_URL}${blog.slug}/`}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col gap-2 p-5 sm:flex-row sm:gap-6"
              >
                <span className="shrink-0 font-mono text-xs leading-6 text-zinc-500 sm:w-24">
                  {blog.date}
                </span>

                <span className="flex-1">
                  <span className="block font-mono font-semibold text-zinc-200 transition group-hover:text-white">
                    {blog.title}
                  </span>

                  <span className="mt-1 block text-sm leading-6 text-zinc-500">
                    {blog.description}
                  </span>
                </span>

                <FiArrowUpRight
                  aria-hidden="true"
                  className="mt-1 hidden shrink-0 text-zinc-600 transition group-hover:text-white sm:block"
                />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
