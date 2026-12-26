import type { Metadata, Viewport } from "next";
import { Manrope, Syne } from "next/font/google";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-syne",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-manrope",
});

export const metadata: Metadata = {
  title: "Ibnu Ubaidillah: Web Apps, Clean Code, Easy Interfaces",
  description:
    "Software Engineering student at SMKN 1 Bangil building web apps with clean code and interfaces that are easy to use.",
  openGraph: {
    title: "Ibnu Ubaidillah: Web Apps, Clean Code, Easy Interfaces",
    description:
      "Software Engineering student at SMKN 1 Bangil. Projects, certificates, and contact.",
    url: "https://ibnuubaidillah.com",
    siteName: "Ibnu Ubaidillah",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ibnu Ubaidillah: Web Apps, Clean Code, Easy Interfaces",
    description:
      "Software Engineering student at SMKN 1 Bangil. Projects, certificates, and contact.",
  },
  other: {
    "page-type": "software",
    "site-kind": "software",
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-type="software" className={`${syne.variable} ${manrope.variable}`}>
      <body className="bg-black font-body text-white antialiased">{children}</body>
    </html>
  );
}
