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

const title = "Nayan Halder — Full Stack Developer";
const description =
  "Junior Full Stack Developer from Dhaka, Bangladesh building responsive web applications with JavaScript, TypeScript, React.js, Next.js, Node.js, Express.js and MongoDB. Explore projects and download the resume.";

export const metadata: Metadata = {
  title: {
    default: `${title} | React, Next.js & Node.js`,
    template: "%s | Nayan Halder",
  },
  description,
  keywords: [
    "Nayan Halder",
    "Full Stack Developer",
    "Junior Full Stack Developer",
    "JavaScript",
    "TypeScript",
    "React.js",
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
    title,
    description,
  },
  twitter: {
    card: "summary",
    title,
    description,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#08080c",
  colorScheme: "dark",
};

/**
 * Applies the saved theme before the first paint so a light-mode visitor never
 * sees a dark flash. The server still renders the dark default, which keeps
 * hydration deterministic; the toggle below syncs React state after mount.
 */
const themeInitScript = `
(function () {
  try {
    var saved = localStorage.getItem('portfolio-theme');
    var theme = saved === 'light' || saved === 'dark' ? saved : 'dark';
    var root = document.documentElement;
    root.dataset.theme = theme;
    root.style.colorScheme = theme;
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'light' ? '#f6f7fb' : '#08080c');
  } catch (error) {}
})();
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        {children}
      </body>
    </html>
  );
}
