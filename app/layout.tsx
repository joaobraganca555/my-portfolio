import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
});

export const metadata: Metadata = {
  title: "João Bragança — Frontend & full-stack engineer in Porto",
  description:
    "Software engineer building data-heavy web applications in React, Angular and TypeScript. Currently at Critical TechWorks (BMW Group).",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${archivo.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
