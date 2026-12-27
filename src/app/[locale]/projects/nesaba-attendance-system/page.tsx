import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import RevealSection from "@/components/RevealSection";
import { nesabaAttendance } from "@/data/portfolio";
import { isLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { localizePath } from "@/i18n/paths";

const DETAIL_PATH = "/projects/nesaba-attendance-system";

type Params = Promise<{ locale: string }>;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const project = dict.projects.nesaba;

  return {
    title: project.title,
    description: project.description,
  };
}

function Section({
  id,
  index,
  title,
  children,
}: {
  id: string;
  index: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <RevealSection labelledBy={`${id}-h`}>
      <div className="wrap border-t border-line py-14 md:py-20">
        <p className="text-sm text-gray-mid">{index}</p>
        <h2
          id={`${id}-h`}
          className="mt-3 font-display text-[clamp(26px,4vw,40px)] font-bold leading-[1.05] tracking-tight"
        >
          {title}
        </h2>
        <div className="mt-8">{children}</div>
      </div>
    </RevealSection>
  );
}

export default async function NesabaProjectPage({ params }: { params: Params }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const dict = getDictionary(locale);
  const project = dict.projects.nesaba;
  const detail = dict.nesaba;
  const home = localizePath(locale, "/");
  const workHref = `${home}#work`;

  const sections = [
    { id: "overview", index: "01", title: detail.sections.overview },
    { id: "background", index: "02", title: detail.sections.background },
    { id: "features", index: "03", title: detail.sections.features },
    { id: "stack", index: "04", title: detail.sections.stack },
    { id: "architecture", index: "05", title: detail.sections.architecture },
    { id: "contributions", index: "06", title: detail.sections.contributions },
  ];

  return (
    <>
      <Navbar locale={locale} path={DETAIL_PATH} />
      <main id="main">
        <article>
          <header className="pb-4 pt-28 md:pt-36">
            <div className="wrap">
              <Link
                href={workHref}
                className="link-draw inline-flex min-h-11 items-center gap-2 text-sm text-gray-light"
              >
                <span aria-hidden="true">&larr;</span> {detail.back}
              </Link>

              <p className="mt-8 text-sm text-gray-mid">
                {nesabaAttendance.tags.join(" / ")} <span aria-hidden="true">&middot;</span>{" "}
                {project.status}
              </p>
              <h1 className="mt-4 font-display text-[clamp(34px,6vw,64px)] font-bold leading-[1.02] tracking-tight">
                {project.title}
              </h1>
              <p className="mt-6 max-w-[60ch] text-[17px] leading-[1.7] text-gray-light">
                {project.description}
              </p>

              <div className="mt-12 border border-line bg-black p-2 md:p-3">
                <Image
                  src={nesabaAttendance.image}
                  alt={project.alt}
                  width={nesabaAttendance.width}
                  height={nesabaAttendance.height}
                  sizes="(max-width: 1100px) 100vw, 1100px"
                  priority
                  className="h-auto w-full object-cover"
                />
              </div>
            </div>
          </header>

          <Section {...sections[0]}>
            <p className="max-w-[70ch] text-[17px] leading-[1.7] text-gray-light">
              {detail.overview}
            </p>
          </Section>

          <Section {...sections[1]}>
            <p className="max-w-[70ch] text-[17px] leading-[1.7] text-gray-light">
              {detail.background}
            </p>
          </Section>

          <Section {...sections[2]}>
            <ul className="grid gap-x-12 border-t border-line sm:grid-cols-2">
              {detail.features.map((feature, i) => (
                <li key={feature.title} className="border-b border-line py-6">
                  <p className="text-sm text-gray-mid">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-bold leading-tight tracking-tight">
                    {feature.title}
                  </h3>
                  <p className="mt-2 max-w-[46ch] text-[15px] leading-[1.7] text-gray-light">
                    {feature.body}
                  </p>
                </li>
              ))}
            </ul>
          </Section>

          <Section {...sections[3]}>
            <ul className="border-t border-line">
              {detail.stack.map((item) => (
                <li
                  key={item.name}
                  className="flex flex-col gap-1 border-b border-line py-5 md:flex-row md:items-baseline md:gap-10"
                >
                  <span className="font-display text-xl font-bold leading-tight tracking-tight md:w-56 md:shrink-0">
                    {item.name}
                  </span>
                  <span className="max-w-[60ch] text-[15px] leading-[1.7] text-gray-light">
                    {item.role}
                  </span>
                </li>
              ))}
            </ul>
          </Section>

          <Section {...sections[4]}>
            <ol className="border-t border-line">
              {detail.architecture.map((layer) => (
                <li
                  key={layer.step}
                  className="flex flex-col gap-2 border-b border-line py-6 md:flex-row md:gap-6"
                >
                  <span className="text-sm text-gray-mid md:w-10 md:shrink-0 md:pt-1">
                    {layer.step}
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-bold leading-tight tracking-tight">
                      {layer.title}
                    </h3>
                    <p className="mt-2 max-w-[60ch] text-[15px] leading-[1.7] text-gray-light">
                      {layer.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </Section>

          <Section {...sections[5]}>
            <ul className="border-t border-line">
              {detail.contributions.map((item) => (
                <li
                  key={item}
                  className="flex gap-4 border-b border-line py-5 text-[15px] leading-[1.7] text-gray-light"
                >
                  <span aria-hidden="true" className="shrink-0 text-gray-mid">
                    &mdash;
                  </span>
                  <span className="max-w-[70ch]">{item}</span>
                </li>
              ))}
            </ul>
          </Section>

          <RevealSection className="border-t border-line py-16 md:py-20">
            <div className="wrap">
              <div className="border border-line p-6 md:p-8">
                <p className="text-sm text-gray-mid">07</p>
                <h2 className="mt-3 font-display text-[clamp(26px,4vw,40px)] font-bold leading-[1.05] tracking-tight">
                  {detail.sections.ownership}
                </h2>
                <p className="mt-6 max-w-[70ch] text-[17px] leading-[1.7] text-gray-light">
                  {detail.ownershipNotice}
                </p>
                <Link
                  href={workHref}
                  className="btn-invert mt-8 inline-flex min-h-11 items-center gap-3 border border-white px-6 py-3 text-sm font-medium"
                >
                  {detail.backCta}
                  <span aria-hidden="true">&rarr;</span>
                </Link>
              </div>
            </div>
          </RevealSection>
        </article>
      </main>
      <Footer heading={dict.footer.heading} />
    </>
  );
}
