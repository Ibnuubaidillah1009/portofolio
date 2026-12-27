import { links } from "@/data/portfolio";

const socials = [
  { label: "WhatsApp", href: links.whatsapp },
  { label: "GitHub", href: links.github },
  { label: "Instagram", href: links.instagram },
];

export default function Footer({ heading }: { heading: string }) {
  return (
    <footer id="contact" className="closing bg-white text-black">
      <div className="wrap flex flex-col gap-10 py-20 md:flex-row md:items-end md:justify-between md:py-24">
        <h2 className="font-display text-[clamp(32px,6vw,60px)] font-bold leading-[1.05] tracking-tight">
          {heading}
        </h2>

        <ul className="flex flex-wrap gap-x-8 gap-y-3 text-sm">
          {socials.map((s) => (
            <li key={s.label}>
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="link-draw inline-flex min-h-11 items-center"
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
