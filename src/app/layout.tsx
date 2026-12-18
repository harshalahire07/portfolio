import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://harshal-ahire.vercel.app"),
  title: {
    default: "Harshal Ahire | Full-Stack Developer",
    template: "%s | Harshal Ahire",
  },
  description:
    "Final-year Computer Science Engineering student and Full-Stack Developer building practical web applications using Python, Django, React and Next.js.",
  keywords: [
    "Harshal Ahire",
    "Full-Stack Developer",
    "Python Developer",
    "Django Developer",
    "Next.js Developer",
    "Computer Science Engineering",
    "Portfolio",
  ],
  authors: [{ name: "Harshal Ahire" }],
  creator: "Harshal Ahire",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://harshal-ahire.vercel.app",
    title: "Harshal Ahire | Full-Stack Developer",
    description:
      "Final-year Computer Science Engineering student and Full-Stack Developer working with Python, Django, React and Next.js.",
    siteName: "Harshal Ahire",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Harshal Ahire | Full-Stack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Harshal Ahire | Full-Stack Developer",
    description:
      "Final-year Computer Science Engineering student and Full-Stack Developer working with Python, Django, React and Next.js.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)] font-sans antialiased flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
