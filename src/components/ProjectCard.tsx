"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import type { Project } from "@/data/portfolio";

export default function ProjectCard({
  project,
  flipped,
}: {
  project: Project;
  flipped: boolean;
}) {
  const frame = useRef<HTMLAnchorElement>(null);
  const raf = useRef(0);

  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  const onMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    const box = frame.current;
    if (!box) return;
    if (
      !window.matchMedia("(pointer: fine)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const r = box.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(() => {
      // the frame tilts toward the pointer (max +-5 degrees)
      box.style.transform = `perspective(900px) rotateX(${(-py * 5).toFixed(2)}deg) rotateY(${(px * 5).toFixed(2)}deg) translateY(-2px)`;
    });
  };

  const onLeave = () => {
    cancelAnimationFrame(raf.current);
    if (frame.current) frame.current.style.transform = "";
  };

  return (
    <article className="grid items-center gap-8 md:grid-cols-2 md:gap-16">
      <a
        ref={frame}
        href={project.link}
        target="_blank"
        rel="noopener noreferrer"
        className={`tilt border border-line bg-black p-2 md:p-3 ${flipped ? "md:order-2" : ""}`}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
      >
        <div className="tilt-inner">
          <Image
            src={project.image}
            alt={project.alt}
            width={project.width}
            height={project.height}
            sizes="(max-width: 768px) 100vw, 540px"
            className="h-auto w-full object-cover"
          />
        </div>
      </a>

      <div className={flipped ? "md:order-1" : ""}>
        <p className="text-sm text-gray-mid">{project.tags.join(" / ")}</p>
        <h3 className="mt-3 font-display text-[30px] font-bold leading-tight tracking-tight">
          {project.title}
        </h3>
        <p className="mt-4 max-w-[46ch] text-[17px] leading-[1.7] text-gray-light">
          {project.description}
        </p>
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="link-draw mt-4 inline-flex min-h-11 items-center gap-2 text-sm"
        >
          View on GitHub <span aria-hidden="true">&rarr;</span>
        </a>
      </div>
    </article>
  );
}
