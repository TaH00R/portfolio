export const BLOG_URL = "https://arch.tahoor.dev/blogs/";

export interface Blog {
  /** The post's path under BLOG_URL. */
  slug: string;
  title: string;
  date: string;
  description: string;
}

/**
 * Shown until the live list loads, or if it can't be. Newest first.
 * Posts listed here also keep these titles and descriptions, which are
 * fuller than the ones on the listing page.
 */
export const blogs: Blog[] = [
  {
    slug: "searchgo",
    title: "Build a Search Engine in 10 Days in GoLang",
    date: "Dec 9, 2026",
    description:
      "A hands-on guide to crawling, ranking, SGIDX and benchmarking a million-document search engine.",
  },
  {
    slug: "packetlens",
    title:
      "I Built a Network Monitoring Platform Because College Wi-Fi Was Driving Me Insane",
    date: "Nov 7, 2026",
    description:
      "Investigating unstable college Wi-Fi with a network observability platform in Go.",
  },
  {
    slug: "threadstorm",
    title:
      "I Built My Own Java Concurrency Engine. It Got a Little Out of Hand.",
    date: "Nov 4, 2026",
    description:
      "Worker threads, priority scheduling, retries, cancellation, metrics and a terminal dashboard.",
  },
  {
    slug: "mathematical-experiments",
    title:
      "I Built a Mathematical Laboratory Because Equations Deserve Better Than a Whiteboard",
    date: "Oct 31, 2026",
    description:
      "50 interactive experiments that turn abstract equations into things you can see, change and break.",
  },
  {
    slug: "http-bench",
    title: "I Made Six Languages Fight Over an HTTP Server",
    date: "Oct 4, 2026",
    description:
      "Roughly the same HTTP server in C, C++, Go, Java, JavaScript and Python, under the same workload.",
  },
];
