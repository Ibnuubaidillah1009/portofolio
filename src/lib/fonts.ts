import { Manrope, Syne } from "next/font/google";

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

/** Kelas font bersama untuk <html> di setiap root layout. */
export const fontClass = `${syne.variable} ${manrope.variable}`;
