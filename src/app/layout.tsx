import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Hashim Khan — Full Stack Developer | Next.js & MERN",
  description:
    "I design and build high-performance web applications with Next.js and the MERN stack. Clean architecture, stunning interfaces, measurable results.",
  keywords: [
    "Full Stack Developer",
    "Next.js Developer",
    "MERN Stack",
    "React Developer",
    "Web Developer",
    "Node.js",
    "MongoDB",
    "TypeScript",
  ],
  authors: [{ name: "Muhammad Hashim Khan" }],
  openGraph: {
    title: "Hashim Khan — Full Stack Developer",
    description:
      "High-performance web apps with Next.js & MERN. Clean code, stunning UI.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
