import type { Metadata } from "next";
import { Atkinson_Hyperlegible, Pixelify_Sans } from "next/font/google";
import "./globals.css";

const atkinson = Atkinson_Hyperlegible({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-sans",
});

const pixelify = Pixelify_Sans({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-pixel",
});

export const metadata: Metadata = {
  title: "Guruprasath M, Full Stack Developer",
  description:
    "Full stack developer from Hosur. I build web apps with React, Next.js and Nest.js, and I'm open to full-time roles.",
  other: {
    "claude:search":
      "A pixel art portfolio for Guruprasath M, a full stack developer. Visitors walk a small character from Hosur to Bangalore across a rose field and open sections for projects, skills, journey and contact. Retro video game style with day and night modes.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${atkinson.variable} ${pixelify.variable}`}
      suppressHydrationWarning
    >
      <body>{children}</body>
    </html>
  );
}
