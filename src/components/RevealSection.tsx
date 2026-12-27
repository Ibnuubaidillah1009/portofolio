"use client";

import type { ReactNode } from "react";
import useReveal from "./Reveal";

/** Same fade + rise reveal as the home sections, for standalone pages. */
export default function RevealSection({
  children,
  className = "",
  labelledBy,
}: {
  children: ReactNode;
  className?: string;
  labelledBy?: string;
}) {
  const ref = useReveal<HTMLElement>();

  return (
    <section ref={ref} aria-labelledby={labelledBy} className={`reveal ${className}`}>
      {children}
    </section>
  );
}
