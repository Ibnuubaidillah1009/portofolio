"use client";

import { useEffect, useRef } from "react";
import { heroText, name } from "@/data/portfolio";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (
      !window.matchMedia("(pointer: fine)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    let raf = 0;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.setProperty("--mx", `${e.clientX - r.left}px`);
        el.style.setProperty("--my", `${e.clientY - r.top}px`);
      });
    };
    const enter = () => el.style.setProperty("--spot", "1");
    const leave = () => el.style.setProperty("--spot", "0");

    el.addEventListener("pointermove", move);
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <section
      ref={ref}
      aria-labelledby="hero-h"
      className="hero relative isolate flex min-h-svh items-center overflow-hidden pt-16"
      data-enter=""
      style={{ ["--spot" as string]: 0 }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[var(--mx,50%)] top-[var(--my,50%)] z-20 hidden h-[280px] w-[280px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white mix-blend-difference opacity-[var(--spot,0)] transition-opacity duration-300 [@media(pointer:fine)]:block"
      />

      <div className="wrap py-24">
        <h1
          id="hero-h"
          className="hero-name font-display font-extrabold leading-[0.88] tracking-[-0.04em]"
        >
          <span className="name-line">
            <span>{name.first}</span>
          </span>
            <span className="name-outline">
              <span>{name.last}</span>
              <span className="name-outline-fill" aria-hidden="true">
                {name.last}
              </span>
            </span>
        </h1>

        <div className="hero-text">
          <p className="mt-8 max-w-[46ch] text-[17px] leading-[1.7] text-gray-light">
            {heroText}
          </p>

          <a
            href="#work"
            className="btn-invert mt-10 inline-flex items-center gap-3 border border-white px-7 py-3.5 text-sm font-medium"
          >
            See my work
            <span aria-hidden="true">&rarr;</span>
          </a>
        </div>

      </div>
    </section>
  );
}
