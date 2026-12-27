"use client";

import { useEffect, useRef } from "react";
import { name } from "@/data/portfolio";

export default function Hero({
  intro,
  cta,
}: {
  intro: string;
  cta: string;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let raf = 0;
    const isTouch = (e: PointerEvent) => e.pointerType === "touch";

    const place = (clientX: number, clientY: number) => {
      const r = el.getBoundingClientRect();
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.setProperty("--mx", `${clientX - r.left}px`);
        el.style.setProperty("--my", `${clientY - r.top}px`);
      });
    };

    const move = (e: PointerEvent) => {
      if (isTouch(e) && e.buttons === 0) return;
      place(e.clientX, e.clientY);
      if (isTouch(e)) el.style.setProperty("--spot", "1");
    };
    const down = (e: PointerEvent) => {
      if (!isTouch(e)) return;
      place(e.clientX, e.clientY);
      el.style.setProperty("--spot", "1");
    };
    const up = (e: PointerEvent) => {
      if (!isTouch(e)) return;
      el.style.setProperty("--spot", "0");
    };
    const enter = (e: PointerEvent) => {
      if (!isTouch(e)) el.style.setProperty("--spot", "1");
    };
    const leave = (e: PointerEvent) => {
      if (!isTouch(e)) el.style.setProperty("--spot", "0");
    };

    el.addEventListener("pointermove", move);
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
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
        className="hero-spotlight pointer-events-none absolute left-[var(--mx,50%)] top-[var(--my,50%)] z-20 block -translate-x-1/2 -translate-y-1/2 rounded-full bg-white opacity-[var(--spot,0)] mix-blend-difference transition-opacity duration-300"
      />

      <div className="wrap py-24">
        <h1
          id="hero-h"
          className="hero-name font-display font-extrabold leading-[0.88] tracking-[-0.04em]"
        >
          <span className="name-line">
            <span>{name.first}</span>
          </span>
          <span className="name-line">
            <span className="name-outline">
              <span>{name.last}</span>
              <span className="name-outline-fill" aria-hidden="true">
                {name.last}
              </span>
            </span>
          </span>
        </h1>

        <div className="hero-text">
          <p className="mt-8 max-w-[46ch] text-[17px] leading-[1.7] text-gray-light">{intro}</p>

          <a
            href="#work"
            className="btn-invert mt-10 inline-flex items-center gap-3 border border-white px-7 py-3.5 text-sm font-medium"
          >
            {cta}
            <span aria-hidden="true">&rarr;</span>
          </a>
        </div>
      </div>
    </section>
  );
}
