"use client";

import { useEffect, useRef } from "react";

/**
 * Fade + 40px rise, once, on first intersection.
 * The class is only armed from JS, so without scripts the content is fully visible.
 */
export default function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      el.classList.add("is-in");
      return;
    }

    el.classList.add("reveal-armed");

    const show = () => el.classList.add("is-in");
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            show();
            io.unobserve(el);
          }
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.05 },
    );
    io.observe(el);

    return () => {
      io.disconnect();
    };
  }, []);

  return ref;
}
