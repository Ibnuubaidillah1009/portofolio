import Link from "next/link";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { localizePath } from "@/i18n/paths";
import MobileMenu from "./MobileMenu";

export default function Navbar({
  locale,
  path = "/",
}: {
  locale: Locale;
  /** Path logis halaman saat ini tanpa prefiks bahasa, mis. "/" atau "/projects/x". */
  path?: string;
}) {
  const t = getDictionary(locale).nav;
  const home = localizePath(locale, "/");
  const anchor = (hash: string) => (path === "/" ? hash : `${home}${hash}`);

  const items = [
    { href: anchor("#work"), label: t.work },
    { href: anchor("#certificates"), label: t.certificates },
    { href: anchor("#contact"), label: t.contact },
  ];

  return (
    <header className="nav fixed inset-x-0 top-0 z-50 border-b border-line bg-black/90 backdrop-blur-sm">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-white focus:px-4 focus:py-3 focus:text-sm focus:text-black"
      >
        {t.skip}
      </a>
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Link
          href={home}
          className="flex min-h-11 shrink-0 items-center font-display text-lg font-bold tracking-tight"
        >
          Ubay
        </Link>

        <div className="flex items-center gap-5 sm:gap-6">
          <nav aria-label={t.mainLabel} className="hidden items-center gap-6 text-sm lg:flex">
            {items.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="nav-link flex min-h-11 items-center text-gray-light"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <span aria-hidden="true" className="hidden h-4 w-px bg-line lg:block" />

          {/* language switcher stays in the header, outside the hamburger menu */}
          <div
            role="group"
            aria-label={t.languageLabel}
            className="flex items-center gap-1.5 text-[13px]"
          >
            <Link
              href={localizePath("id", path)}
              hrefLang="id"
              lang="id"
              aria-label={t.langId}
              aria-current={locale === "id" ? "true" : undefined}
              className="lang-link relative inline-flex min-h-11 items-center"
            >
              ID
            </Link>
            <span aria-hidden="true" className="text-line">
              /
            </span>
            <Link
              href={localizePath("en", path)}
              hrefLang="en"
              lang="en"
              aria-label={t.langEn}
              aria-current={locale === "en" ? "true" : undefined}
              className="lang-link relative inline-flex min-h-11 items-center"
            >
              EN
            </Link>
          </div>

          <MobileMenu
            items={items}
            labels={{ open: t.openMenu, close: t.closeMenu, menu: t.menuLabel }}
          />
        </div>
      </div>
    </header>
  );
}
