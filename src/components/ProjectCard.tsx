"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import type { ProjectMedia } from "@/data/portfolio";
import type { Locale } from "@/i18n/config";
import { localizePath } from "@/i18n/paths";
import type { Dictionary, ProjectContent } from "@/i18n/types";

export default function ProjectCard({
  locale,
  project,
  content,
  cardLabels,
  flipped,
}: {
  locale: Locale;
  project: ProjectMedia;
  content: ProjectContent;
  cardLabels: Dictionary["projectCard"];
  flipped: boolean;
}) {
  const frame = useRef<HTMLAnchorElement>(null);
  const raf = useRef(0);

  const detailHref = project.detailHref ? localizePath(locale, project.detailHref) : undefined;
  const href = project.live ?? project.link ?? detailHref ?? "#";
  const external = Boolean(project.live ?? project.link);

  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  const reducedMotion = () =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const setTilt = (clientX: number, clientY: number) => {
    const box = frame.current;
    if (!box) return;
    const r = box.getBoundingClientRect();
    const px = (clientX - r.left) / r.width - 0.5;
    const py = (clientY - r.top) / r.height - 0.5;
    cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(() => {
      // the frame tilts toward the pointer or touch (max +-5 degrees)
      box.style.transform = `perspective(900px) rotateX(${(-py * 5).toFixed(2)}deg) rotateY(${(px * 5).toFixed(2)}deg) translateY(-2px)`;
    });
  };

  const onMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (reducedMotion()) return;
    if (e.pointerType === "touch" && e.buttons === 0) return;
    setTilt(e.clientX, e.clientY);
  };

  const onDown = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (e.pointerType !== "touch" || reducedMotion()) return;
    frame.current?.classList.add("is-tilting");
    setTilt(e.clientX, e.clientY);
  };

  const reset = () => {
    cancelAnimationFrame(raf.current);
    if (frame.current) {
      frame.current.style.transform = "";
      frame.current.classList.remove("is-tilting");
    }
  };

  const onUp = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (e.pointerType === "touch") reset();
  };

  const frameClass = `tilt border border-line bg-black p-2 md:p-3 ${flipped ? "md:order-2" : ""}`;
  const frameHandlers = {
    onPointerMove: onMove,
    onPointerDown: onDown,
    onPointerUp: onUp,
    onPointerCancel: onUp,
    onPointerLeave: reset,
  };
  const preview = (
    <div className="tilt-inner">
      <Image
        src={project.image}
        alt={content.alt}
        width={project.width}
        height={project.height}
        sizes="(max-width: 768px) 100vw, 540px"
        draggable={false}
        className="h-auto w-full object-cover"
      />
    </div>
  );

  return (
    <article className="grid items-center gap-8 md:grid-cols-2 md:gap-16">
      {external ? (
        <a
          ref={frame}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={frameClass}
          {...frameHandlers}
        >
          {preview}
        </a>
      ) : (
        <Link ref={frame} href={href} className={frameClass} {...frameHandlers}>
          {preview}
        </Link>
      )}

      <div className={flipped ? "md:order-1" : ""}>
        <p className="text-sm text-gray-mid">
          {project.tags.join(" / ")}
          {content.status && (
            <>
              {" "}
              <span aria-hidden="true">&middot;</span>{" "}
              <span className="whitespace-nowrap">{content.status}</span>
            </>
          )}
        </p>
        <h3 className="mt-3 font-display text-[30px] font-bold leading-tight tracking-tight">
          {content.title}
        </h3>
        <p className="mt-4 max-w-[46ch] text-[17px] leading-[1.7] text-gray-light">
          {content.description}
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-4">
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-invert inline-flex min-h-11 items-center gap-3 border border-white px-6 py-3 text-sm font-medium"
            >
              {content.liveLabel ?? cardLabels.liveFallback}
              <span aria-hidden="true">&rarr;</span>
            </a>
          )}
          {detailHref && (
            <Link
              href={detailHref}
              className="btn-invert inline-flex min-h-11 items-center gap-3 border border-white px-6 py-3 text-sm font-medium"
            >
              {content.detailCta ?? cardLabels.details}
              <span aria-hidden="true">&rarr;</span>
            </Link>
          )}
          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="link-draw inline-flex min-h-11 items-center gap-2 text-sm"
            >
              {cardLabels.github} <span aria-hidden="true">&rarr;</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
