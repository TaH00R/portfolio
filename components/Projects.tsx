"use client";

import { useRef, useState } from "react";
import { projects } from "@/data/projects";
import { useStars, type Stars } from "@/lib/useStars";
import ProjectCard from "./ProjectCard";

const INITIAL_COUNT = 6;

interface Props {
  /** GitHub stars by repo URL when the site was built. */
  initialStars: Stars | null;
}

export default function Projects({ initialStars }: Props) {
  const [expanded, setExpanded] = useState(false);
  const stars = useStars(initialStars);
  const sectionRef = useRef<HTMLElement>(null);

  const visibleProjects = expanded
    ? projects
    : projects.slice(0, INITIAL_COUNT);

  function toggle() {
    // Collapsing removes the cards above the button, so return to the heading.
    if (expanded) sectionRef.current?.scrollIntoView();
    setExpanded(!expanded);
  }

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="mx-auto mt-24 max-w-5xl px-6"
    >
      <h2 className="mb-10 font-mono text-3xl font-bold">
        projects
      </h2>

      <div
        id="project-list"
        className="grid gap-8 md:grid-cols-2 lg:grid-cols-3"
      >
        {visibleProjects.map((project) => (
          <ProjectCard
            key={project.title}
            {...project}
            stars={project.github ? stars[project.github] : undefined}
          />
        ))}
      </div>

      {projects.length > INITIAL_COUNT && (
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={toggle}
            aria-expanded={expanded}
            aria-controls="project-list"
            className="
              rounded-lg
              border border-zinc-800
              px-4 py-3
              font-mono text-sm
              text-zinc-300
              transition
              hover:border-zinc-600
              hover:bg-zinc-900/40
              hover:text-white
            "
          >
            {expanded ? "Show Less" : "Show More"}
          </button>
        </div>
      )}
    </section>
  );
}
