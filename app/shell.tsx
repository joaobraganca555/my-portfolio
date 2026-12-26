import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import type { ReactNode } from "react";
import { content, showPortuguese, type Lang } from "./content";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
});

export const metadataFor = (lang: Lang): Metadata => ({
  metadataBase: new URL("https://my-portfolio-one-kappa-69.vercel.app"),
  title: content[lang].title,
  description: content[lang].description,
  alternates: { canonical: lang === "en" ? "/" : "/pt", languages: showPortuguese ? { "en-GB": "/", "pt-PT": "/pt" } : undefined },
});

/** Each language has its own root layout, so <html lang> is right for both. */
export default function Shell({ lang, children }: { lang: string; children: ReactNode }) {
  return (
    <html lang={lang}>
      <body className={`${archivo.variable} antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
