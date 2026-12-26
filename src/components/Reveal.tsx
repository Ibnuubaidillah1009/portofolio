"use client";

import { useEffect, useRef } from "react";

/**
 * Fade + 40px rise, once, on first intersection.
 * The class is only armed from JS, so without scripts the content is fully visible.
 * A failsafe timer reveals it anyway if the observer never reports back.
 */
export default function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.classList.add("is-in");
      return;
    }

    el.classList.add("reveal-armed");

    const show = () => el.classList.add("is-in");
    const failsafe = window.setTimeout(show, 2500);

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            window.clearTimeout(failsafe);
            show();
            io.unobserve(el);
          }
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.05 },
    );
    io.observe(el);

    return () => {
      window.clearTimeout(failsafe);
      io.disconnect();
    };
  }, []);

  return ref;
}
