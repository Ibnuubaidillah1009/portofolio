import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { fontClass } from "@/lib/fonts";
import { isLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import "../globals.css";

export const viewport: Viewport = {
  themeColor: "#000000",
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const { meta } = getDictionary(locale);

  return {
    metadataBase: new URL("https://ibnuubaidillah.com"),
    title: {
      default: meta.title,
      template: "%s | Ibnu Ubaidillah",
    },
    description: meta.description,
    openGraph: {
      title: meta.title,
      description: meta.ogDescription,
      url: "https://ibnuubaidillah.com",
      siteName: "Ibnu Ubaidillah",
      type: "website",
      locale: locale === "en" ? "en_US" : "id_ID",
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.ogDescription,
    },
    other: {
      "page-type": "software",
      "site-kind": "software",
    },
  };
}

export default async function RootLayout({
  children,
  params,
}: Readonly<{ children: ReactNode; params: Promise<{ locale: string }> }>) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return (
    <html lang={locale} data-type="software" className={fontClass}>
      <body className="bg-black font-body text-white antialiased">{children}</body>
    </html>
  );
}
