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

export default function SkillMarquee({ label }: { label: string }) {
  return (
    <section aria-label={label} className="marquee relative overflow-hidden">
      <div className="bg-white py-8">
        <Row />
      </div>
      <div className="py-8">
        <Row reverse />
      </div>
    </section>
  );
}
