"use client";

import { projects } from "@/data/portfolio";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import ProjectCard from "./ProjectCard";
import useReveal from "./Reveal";

export default function Projects({ locale }: { locale: Locale }) {
  const ref = useReveal<HTMLElement>();
  const dict = getDictionary(locale);

  return (
    <section
      ref={ref}
      id="work"
      aria-labelledby="work-h"
      className="reveal py-24 md:py-30"
    >
      <div className="wrap">
        <h2
          id="work-h"
          className="font-display text-[clamp(32px,6vw,60px)] font-bold leading-[1.05] tracking-tight"
        >
          {dict.work.heading}
        </h2>

        <div className="mt-16 flex flex-col gap-24">
          {projects.map((project, i) => (
            <ProjectCard
              key={project.id}
              locale={locale}
              project={project}
              content={dict.projects[project.id]}
              cardLabels={dict.projectCard}
              flipped={i % 2 === 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
