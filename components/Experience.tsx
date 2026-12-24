import type { PullRequest } from "@/lib/github";
import OpenSourceStats from "./OpenSourceStats";

interface ExperienceItem {
  role: string;
  company: string;
  duration: string;
  description?: string;
  showOpenSourceStats?: boolean;
  highlights?: {
    text: string;
    links?: { label: string; href: string }[];
  }[];
}

const experience: ExperienceItem[] = [
  {
    role: "Programming Club Coordinator",
    company: "IIIT Guwahati",
    duration: "Aug 2026 — Dec 2026",
    highlights: [
      {
        text: "Took sessions on Python, Docker, Redis and PostgreSQL for juniors, with 100+ listeners.",
      },
      {
        text: "Guided juniors and helped them get started with programming.",
      },
      {
        text: "Created the Technical Board's GitHub organization for IIIT Guwahati.",
        links: [
          { label: "GitHub", href: "https://github.com/TechnicalBoard-IIITG" },
        ],
      },
      {
        text: "Built IIITG Index, a webring for IIITG students.",
        links: [
          { label: "Website", href: "https://iiitg-index.vercel.app/" },
        ],
      },
      {
        text: "Built IIITG Solve, a daily problem and contest platform for IIITG (in development).",
        links: [
          {
            label: "GitHub",
            href: "https://github.com/TechnicalBoard-IIITG/IIITG_Solve",
          },
        ],
      },
      {
        text: "Created a hands-on JavaScript and React curriculum for beginners.",
        links: [
          {
            label: "GitHub",
            href: "https://github.com/TechnicalBoard-IIITG/js-react-curriculum",
          },
        ],
      },
      {
        text: "Tech Head for Yuvaan, the cultural fest. Mentored and guided 7 juniors to build its website.",
        links: [
          { label: "Website", href: "https://yuvaan.org.in" },
          {
            label: "GitHub",
            href: "https://github.com/TechnicalBoard-IIITG/yuvaan_2k27",
          },
        ],
      },
      {
        text: "Core member of the technical team for Entropy, the technical fest.",
      },
    ],
  },

  {
    role: "Mavericks - The AI/ML Club Coordinator",
    company: "IIIT Guwahati",
    duration: "Jan 2026 — May 2026",
    description:
      "Organized technical events, mentored juniors and helped grow the developer community.",
  },

  {
    role: "Open Source Contributor",
    company: "Various Projects",
    duration: "2025 — Present",
    description:
      "Contributing bug fixes, documentation improvements and feature implementations.",
    showOpenSourceStats: true,
  },
];

const education = [
  {
    school: "IIIT Guwahati",
    degree: "B.Tech in Computer Science",
    duration: "2025 — 2029",
    description:
      "Coursework focused on algorithms, software engineering and systems.",
  },
];

interface Props {
  pullRequests: PullRequest[] | null;
}

export default function Experience({ pullRequests }: Props) {
  return (
    <section
      id="experience"
      className="mx-auto mt-24 max-w-5xl px-6"
    >
      <h2 className="mb-10 font-mono text-3xl font-bold">
        journey so far
      </h2>

      <div className="grid gap-16 md:grid-cols-2">

        {/* Experience */}

        <div>

          <h3 className="mb-6 font-mono text-lg text-zinc-400">
            experience
          </h3>

          <div className="space-y-8">
            {experience.map((item) => (
              <div key={item.role}>

                <div className="flex items-center justify-between">

                  <h4 className="font-mono text-lg font-semibold">
                    {item.role}
                  </h4>

                  <span className="font-mono text-sm text-zinc-500">
                    {item.duration}
                  </span>

                </div>

                <p className="mt-1 font-mono text-sm text-zinc-400">
                  {item.company}
                </p>

                {item.description && (
                  <p className="mt-3 text-sm leading-6 text-zinc-500">
                    {item.description}
                  </p>
                )}

                {item.showOpenSourceStats && (
                  <OpenSourceStats initialPullRequests={pullRequests} />
                )}

                {item.highlights && (
                  <ul className="mt-3 list-disc space-y-2 pl-4 text-sm leading-6 text-zinc-500 marker:text-zinc-700">
                    {item.highlights.map(({ text, links }) => (
                      <li key={text}>
                        {text}
                        {links?.map(({ label, href }) => (
                          <a
                            key={href}
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="ml-2 font-mono text-xs text-zinc-300! underline! underline-offset-4 transition hover:text-white!"
                          >
                            {label}
                          </a>
                        ))}
                      </li>
                    ))}
                  </ul>
                )}

              </div>
            ))}
          </div>

        </div>

        {/* Education */}

        <div>

          <h3 className="mb-6 font-mono text-lg text-zinc-400">
            education
          </h3>

          <div className="space-y-8">
            {education.map((item) => (
              <div key={item.school}>

                <div className="flex items-center justify-between">

                  <h4 className="font-mono text-lg font-semibold">
                    {item.school}
                  </h4>

                  <span className="font-mono text-sm text-zinc-500">
                    {item.duration}
                  </span>

                </div>

                <p className="mt-1 font-mono text-sm text-zinc-400">
                  {item.degree}
                </p>

                <p className="mt-3 text-sm leading-6 text-zinc-500">
                  {item.description}
                </p>

              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}