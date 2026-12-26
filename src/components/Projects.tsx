"use client";

import { projects } from "@/data/portfolio";
import ProjectCard from "./ProjectCard";
import useReveal from "./Reveal";

export default function Projects() {
  const ref = useReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      id="work"
      aria-labelledby="work-h"
      className="reveal flex min-h-svh flex-col justify-center py-24 md:py-30"
    >
      <div className="wrap">
        <h2
          id="work-h"
          className="font-display text-[clamp(32px,6vw,60px)] font-bold leading-[1.05] tracking-tight"
        >
          Selected work
        </h2>

        <div className="mt-16 flex flex-col gap-24">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} flipped={i % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  );
}
