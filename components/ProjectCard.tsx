"use client";

import { useState } from "react";
import Image from "next/image";
import clsx from "clsx";
import { FaGithub, FaPlay, FaYoutube } from "react-icons/fa";
import { FiExternalLink } from "react-icons/fi";
import type { Project } from "@/data/projects";
import StarCount from "./StarCount";
import VideoDialog from "./VideoDialog";

interface Props extends Project {
  stars?: number;
}

export default function ProjectCard({
  title,
  description,
  image,
  video,
  tags,
  metrics,
  inDevelopment,
  github,
  live,
  liveLabel = "Live Demo",
  youtube,
  stars,
}: Props) {
  const [playing, setPlaying] = useState(false);

  const links = [
    { href: github, label: "GitHub", icon: FaGithub },
    { href: live, label: liveLabel, icon: FiExternalLink },
    { href: youtube, label: "YouTube", icon: FaYoutube },
  ];

  return (
    <>
      <article
        className={clsx(
          "relative flex flex-col overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950/40",
          video &&
            "group transition-all duration-300 hover:-translate-y-1 hover:border-zinc-600 hover:shadow-lg hover:shadow-black/30"
        )}
      >
        <div className="relative overflow-hidden">
          <Image
            src={image}
            alt={title}
            width={700}
            height={400}
            className={clsx(
              "aspect-video w-full object-cover object-top",
              video && "transition duration-300 group-hover:scale-105"
            )}
          />

          {video && (
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="rounded-full border border-zinc-600 bg-black/70 p-4 text-white transition group-hover:bg-black">
                <FaPlay size={16} />
              </span>
            </span>
          )}
        </div>

        {/* Covers the whole card; the links below sit above it. */}
        {video && (
          <button
            type="button"
            aria-label={`Play ${title} demo video`}
            onClick={() => setPlaying(true)}
            className="absolute inset-0 z-10 rounded-xl"
          />
        )}

        <div className="flex flex-1 flex-col p-5">
          {/* Title & Description */}
          <div>
            <h3 className="font-mono text-xl font-bold">{title}</h3>

            <p className="mt-2 text-sm leading-6 text-zinc-400">
              {description}
            </p>

            {metrics && (
              <p className="mt-3 font-mono text-xs leading-5 text-zinc-500">
                {metrics}
              </p>
            )}

            {inDevelopment && (
              <p className="mt-3 font-mono text-xs leading-5 text-zinc-500">
                in development
              </p>
            )}
          </div>

          {/* Tags */}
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

          {/* Links */}
          <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-2 pt-6 font-mono text-sm">
            {links.map(
              ({ href, label, icon: Icon }) =>
                href && (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative z-20 flex items-center gap-2 text-zinc-400 transition hover:text-white"
                  >
                    <Icon />
                    {label}
                    {href === github && <StarCount count={stars} />}
                  </a>
                )
            )}
          </div>
        </div>
      </article>

      {video && playing && (
        <VideoDialog
          title={title}
          video={video}
          poster={image}
          onClose={() => setPlaying(false)}
        />
      )}
    </>
  );
}
