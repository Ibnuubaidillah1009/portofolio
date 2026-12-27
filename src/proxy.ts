import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, locales } from "@/i18n/config";

/**
 * URL publik: bahasa default (id) tanpa prefiks, bahasa lain berprefiks.
 *   /                     -> direwrite ke /id
 *   /projects/x           -> direwrite ke /id/projects/x
 *   /en, /en/projects/x   -> dipakai apa adanya
 *   /id, /id/projects/x   -> dialihkan ke URL tanpa prefiks (kanonik)
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname === `/${defaultLocale}` || pathname.startsWith(`/${defaultLocale}/`)) {
    const url = request.nextUrl.clone();
    const stripped = pathname.slice(defaultLocale.length + 1);
    url.pathname = stripped === "" ? "/" : stripped;
    return NextResponse.redirect(url);
  }

  const hasLocale = locales.some(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`),
  );
  if (hasLocale) return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = `/${defaultLocale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // lewati aset internal, file statis (mengandung titik), dan api
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)"],
};
