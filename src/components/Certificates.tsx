"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { certificates, links, type CertificateId } from "@/data/portfolio";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import useReveal from "./Reveal";

type ActiveCert = { id: CertificateId };

export default function Certificates({ locale }: { locale: Locale }) {
  const [active, setActive] = useState<ActiveCert | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const ref = useReveal<HTMLElement>();
  const dict = getDictionary(locale);
  const t = dict.certificates;

  const open = (id: CertificateId) => {
    setActive({ id });
    dialog.current?.showModal();
  };

  const close = () => {
    dialog.current?.close();
    setActive(null);
  };

  const activeMedia = active ? certificates.find((cert) => cert.id === active.id) : undefined;
  const activeContent = active ? dict.certificateItems[active.id] : undefined;

  return (
    <section
      ref={ref}
      id="certificates"
      aria-labelledby="certificates-h"
      className="reveal py-24 md:py-30"
    >
      <div className="wrap">
        <h2
          id="certificates-h"
          className="font-display text-[clamp(32px,6vw,60px)] font-bold leading-[1.05] tracking-tight"
        >
          {t.heading}
        </h2>

        <ul className="mt-12">
          {certificates.map((cert) => {
            const content = dict.certificateItems[cert.id];
            return (
              <li key={cert.image} className="border-b border-line">
                <button
                  type="button"
                  onClick={() => open(cert.id)}
                  className="cert-row group flex w-full cursor-pointer items-center gap-6 px-4 py-6 text-left md:gap-10 md:px-6"
                >
                  <span className="block aspect-[3/2] w-24 shrink-0 overflow-hidden border border-line bg-black p-1.5 md:w-32">
                    <Image
                      src={cert.image}
                      alt=""
                      width={cert.width}
                      height={cert.height}
                      sizes="128px"
                      className="cert-thumb h-full w-full object-cover"
                    />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-display text-xl font-bold leading-tight md:text-2xl">
                      {content.title}
                    </span>
                    <span className="cert-meta mt-1 block text-sm text-gray-mid">
                      {content.issuer}
                    </span>
                  </span>
                  <span className="cert-meta shrink-0 pl-2 text-sm text-gray-mid md:pl-4">
                    {cert.year}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        <a
          href={links.github}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-invert mt-14 inline-flex min-h-11 items-center gap-3 border border-white px-7 py-3.5 text-sm font-medium"
        >
          {t.githubCta}
          <span aria-hidden="true">&rarr;</span>
        </a>
      </div>

      <dialog
        ref={dialog}
        onClose={() => setActive(null)}
        aria-label={activeContent ? activeContent.title : t.previewLabel}
        className="m-auto w-[min(92vw,900px)] bg-black p-0 text-white backdrop:bg-black/85"
      >
        {activeMedia && activeContent && (
          <div className="relative">
            <Image
              src={activeMedia.image}
              alt={activeContent.alt}
              width={activeMedia.width}
              height={activeMedia.height}
              sizes="92vw"
              className="h-auto w-full"
            />
            <button
              type="button"
              onClick={close}
              autoFocus
              className="btn-invert absolute right-3 top-3 cursor-pointer border border-white bg-black px-4 py-2 text-sm"
            >
              {t.close}
            </button>
          </div>
        )}
      </dialog>
    </section>
  );
}
