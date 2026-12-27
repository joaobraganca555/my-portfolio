import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { content, showPortuguese, type Lang } from "./content";
import "./globals.css";
import Wink from "./wink";

// Archivo from Google Fonts, latin only, cut to weights 500-800 and widths 100-125%.
const archivo = localFont({
  src: "./archivo.woff2",
  variable: "--font-archivo",
  weight: "500 800",
  declarations: [{ prop: "font-stretch", value: "100% 125%" }],
});

export const metadataFor = (lang: Lang): Metadata => ({
  metadataBase: new URL("https://www.joaobraganca.dev"),
  title: content[lang].title,
  description: content[lang].description,
  openGraph: { images: { url: "/share.png", width: 1200, height: 630, alt: "João Bragança, software engineer in Porto, driving a black BMW cabrio through the snow" } },
  alternates: { canonical: lang === "en" ? "/" : "/pt", languages: showPortuguese ? { "en-GB": "/", "pt-PT": "/pt" } : undefined },
});

/** Each language has its own root layout, so <html lang> is right for both. */
export default function Shell({ lang, children }: { lang: string; children: ReactNode }) {
  return (
    <html lang={lang}>
      <body className={`${archivo.variable} antialiased`}>
        {children}
        <Analytics />
        <Wink />
      </body>
    </html>
  );
}
