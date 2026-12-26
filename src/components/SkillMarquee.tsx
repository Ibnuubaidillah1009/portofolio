"use client";

import { useState } from "react";
import { skills } from "@/data/portfolio";

function Row({ reverse }: { reverse?: boolean }) {
  const items = [...skills, ...skills];
  return (
    <div className={reverse ? "marquee-track marquee-track--reverse" : "marquee-track"}>
      {items.map((skill, i) => (
        <span
          key={`${skill}-${i}`}
          className={
            reverse
              ? "outline-text shrink-0 px-6 font-display text-[clamp(24px,4vw,44px)] font-bold uppercase leading-none"
              : "shrink-0 px-6 font-display text-[clamp(24px,4vw,44px)] font-bold uppercase leading-none text-black"
          }
          aria-hidden={i >= skills.length}
        >
          {skill}
        </span>
      ))}
    </div>
  );
}

export default function SkillMarquee() {
  const [paused, setPaused] = useState(false);

  return (
    <section
      aria-label="Skills"
      className="marquee relative overflow-hidden"
      data-paused={paused}
    >
      <div className="bg-white py-8">
        <Row />
      </div>
      <div className="py-8">
        <Row reverse />
      </div>
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-pressed={paused}
        className="btn-invert absolute bottom-0 right-0 z-10 min-h-11 border-l border-t border-line bg-black px-3 text-xs uppercase tracking-widest text-white"
      >
        {paused ? "Play" : "Pause"}
      </button>
    </section>
  );
}
