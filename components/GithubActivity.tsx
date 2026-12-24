"use client";

import dynamic from "next/dynamic";

// The calendar's prerendered markup doesn't match its first client render,
// which causes a hydration error, so it is only rendered in the browser.
const GitHubCalendar = dynamic(
  () => import("react-github-calendar").then((mod) => mod.GitHubCalendar),
  { ssr: false }
);

export default function GithubActivity() {
  return (
    <section className="mx-auto mt-12 max-w-5xl px-6">
      <GitHubCalendar
        username="TaH00R"
        colorScheme="dark"
        blockSize={13}
        blockMargin={4}
        fontSize={14}
      />
    </section>
  );
}