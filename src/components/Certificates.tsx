"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { certificates, links, type Certificate } from "@/data/portfolio";
import useReveal from "./Reveal";

export default function Certificates() {
  const [active, setActive] = useState<Certificate | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const ref = useReveal<HTMLElement>();

  const open = (cert: Certificate) => {
    setActive(cert);
    dialog.current?.showModal();
  };

  const close = () => {
    dialog.current?.close();
    setActive(null);
  };

  return (
    <section
      ref={ref}
      id="certificates"
      aria-labelledby="certificates-h"
      className="reveal flex min-h-svh flex-col justify-center py-24 md:py-30"
    >
      <div className="wrap">
        <h2
          id="certificates-h"
          className="font-display text-[clamp(32px,6vw,60px)] font-bold leading-[1.05] tracking-tight"
        >
          Certificates
        </h2>

        <ul className="mt-12">
          {certificates.map((cert) => (
            <li key={cert.image} className="border-b border-line">
              <button
                type="button"
                onClick={() => open(cert)}
                className="cert-row flex w-full items-baseline justify-between gap-6 px-2 py-6 text-left"
              >
                <span className="min-w-0">
                  <span className="block font-display text-xl font-bold leading-tight md:text-2xl">
                    {cert.title}
                  </span>
                  <span className="cert-meta mt-1 block text-sm text-gray-mid">
                    {cert.issuer}
                  </span>
                </span>
                <span className="cert-meta shrink-0 text-sm text-gray-mid">
                  {cert.year}
                </span>
              </button>
            </li>
          ))}
        </ul>

        <a
          href={links.github}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-invert mt-14 inline-flex min-h-11 items-center gap-3 border border-white px-7 py-3.5 text-sm font-medium"
        >
          See all projects on GitHub
          <span aria-hidden="true">&rarr;</span>
        </a>
      </div>

      <dialog
        ref={dialog}
        onClose={() => setActive(null)}
        aria-label={active ? active.title : "Certificate preview"}
        className="m-auto w-[min(92vw,900px)] bg-black p-0 text-white backdrop:bg-black/85"
      >
        {active && (
          <div className="relative">
            <Image
              src={active.image}
              alt={active.alt}
              width={active.width}
              height={active.height}
              sizes="92vw"
              className="h-auto w-full"
            />
            <button
              type="button"
              onClick={close}
              autoFocus
              className="btn-invert absolute right-3 top-3 border border-white bg-black px-4 py-2 text-sm"
            >
              Close
            </button>
          </div>
        )}
      </dialog>
    </section>
  );
}
