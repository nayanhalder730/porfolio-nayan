import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Nayan Halder — MERN Stack Developer",
    template: "%s | Nayan Halder",
  },
  description:
    "Portfolio of Nayan Halder, a MERN Stack Developer from Dhaka, Bangladesh, building modern full-stack web applications with React, Next.js, Node.js, Express.js, and MongoDB.",
  keywords: [
    "Nayan Halder",
    "MERN Stack Developer",
    "Full Stack Developer",
    "React",
    "Next.js",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Tailwind CSS",
    "Dhaka",
    "Bangladesh",
    "Portfolio",
  ],
  authors: [{ name: "Nayan Halder" }],
  creator: "Nayan Halder",
  category: "technology",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Nayan Halder",
    title: "Nayan Halder — MERN Stack Developer",
    description:
      "MERN Stack Developer from Dhaka, Bangladesh. Explore projects built with React, Next.js, Node.js, Express.js, and MongoDB.",
  },
  twitter: {
    card: "summary",
    title: "Nayan Halder — MERN Stack Developer",
    description:
      "MERN Stack Developer from Dhaka, Bangladesh. Explore projects built with React, Next.js, Node.js, Express.js, and MongoDB.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#08080c",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
