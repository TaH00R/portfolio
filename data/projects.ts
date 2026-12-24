// lib/basePath.ts
export const BASE = "";

export interface Project {
  title: string;
  description: string;
  /** Cover image, also the poster frame when `video` is set. */
  image: string;
  /** Demo video, opened in a dialog when the card is clicked. */
  video?: string;
  tags: string[];
  /** Measured figures, taken from the project's own benchmark reports. */
  metrics?: string;
  inDevelopment?: boolean;
  github?: string;
  live?: string;
  liveLabel?: string;
  youtube?: string;
}

export const currentProject = {
  title: "YEET",
  description:
    "Autonomous gameplay intelligence engine combining computer vision, projectile physics, contextual memory and intelligent shot planning.",
  tags: ["Python", "PyTorch", "OpenCV", "CUDA"],
  metrics: "0.92 detection F1 @ IoU 0.50 (6-scene dev set)",
  /** GitHub "owner/name", also used to look up the latest commit. */
  repo: "TaH00R/YEET",
};

// Projects with a demo video come first.
export const projects: Project[] = [
  {
    title: "SearchGO",
    description:
      "High-performance search engine built from scratch with inverted indexing, BM25 ranking, compressed indexes and concurrent HTTP serving.",
    image: `${BASE}/projects/searchgo.jpg`,
    video: `${BASE}/projects/searchgo.mp4`,
    tags: ["Go", "Information Retrieval"],
    metrics: "3.3 ms median search over 60k docs · 72k req/s sustained",
    github: "https://github.com/TaH00R/searchGO",
  },
  {
    title: "PacketLens",
    description: "Network observability and performance monitoring tool.",
    image: `${BASE}/projects/packetlens.jpg`,
    video: `${BASE}/projects/packetlens.mp4`,
    tags: ["Go", "Networking"],
    github: "https://github.com/TaH00R/packetlens",
  },
  {
    title: "Chromatic",
    description:
      "Language-inspired VS Code themes powered by an OKLCH color engine, designed for readability and comfortable coding.",
    image: `${BASE}/projects/chromatic.jpg`,
    video: `${BASE}/projects/chromatic.mp4`,
    tags: ["TypeScript", "VS Code", "OKLCH"],
    metrics: "126 themes · 42 palette families",
    github: "https://github.com/TaH00R/chromatic",
    live: "https://marketplace.visualstudio.com/items?itemName=tah00r.chromatic-studio",
    liveLabel: "Marketplace",
  },
  {
    title: "PLEASE CLOSE THIS TAB",
    description:
      "Experimental psychological horror game exploring digital addiction through an interactive browser experience.",
    image: `${BASE}/projects/please-close-this-tab.jpg`,
    video: `${BASE}/projects/please-close-this-tab.mp4`,
    tags: ["TypeScript"],
    github: "https://github.com/TaH00R/please-close-this-tab",
    live: "https://itadaptsand.itremembers.live/",
    youtube: "https://youtu.be/bXYghW_hMoU",
  },
  {
    title: "BreakNet",
    description:
      "Lightweight network fault-injection proxy with programmable chaos scenarios and real-time traffic visualization.",
    image: `${BASE}/projects/breaknet.jpg`,
    tags: ["Java", "Networking"],
    metrics: "21.7k req/s · 0.78 ms added median latency",
    github: "https://github.com/TaH00R/breaknet",
  },
  {
    title: "ThreadStorm",
    description:
      "Custom concurrent task execution engine built entirely using core Java.",
    image: `${BASE}/projects/threadstorm.jpg`,
    tags: ["Java", "Concurrency"],
    metrics: "2.7× sequential throughput (2,000-task benchmark)",
    github: "https://github.com/TaH00R/threadstorm",
  },
  {
    title: "HTTP Servers Bench",
    description:
      "Implementation and comparative performance benchmarking of HTTP servers built from scratch.",
    image: `${BASE}/projects/http-bench.jpg`,
    tags: ["Networking", "Benchmarking"],
    metrics: "6 languages · up to 1,000 concurrent connections",
    github: "https://github.com/TaH00R/http-servers-bench",
  },
  {
    title: "Dev Setup",
    description:
      "Automated development environment setup tool for Windows and Linux.",
    image: `${BASE}/projects/devsetup.png`,
    tags: ["Python", "Shell"],
    inDevelopment: true,
    github: "https://github.com/TaH00R/dev_setup",
  },
  {
    title: "Mathematical Laboratory",
    description: "Collection of 50 interactive mathematical visualizations.",
    image: `${BASE}/projects/mathematical-laboratory.jpg`,
    tags: ["JavaScript", "Mathematics"],
    github: "https://github.com/TaH00R/mathematical-laboratory",
    live: "https://experiments.tahoor.dev/",
  },
];
