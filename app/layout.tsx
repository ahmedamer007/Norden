import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import type { ReactNode } from "react";

import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { ThemeProvider } from "@/components/providers/ThemeProvider";

import "@/styles/globals.css";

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
  metadataBase: new URL("https://norden.digital"),
  title: {
    default: "Norden — Digital Architecture for the Modern Web",
    template: "%s · Norden",
  },
  description:
    "High-performance web experiences, engineered for speed, clarity, and conversion. Web design, development, and growth for ambitious teams.",
  openGraph: {
    title: "Norden — Digital Architecture for the Modern Web",
    description:
      "Premium web development agency building fast, accessible, conversion-focused products.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Norden",
    description: "Digital architecture for the modern web.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafafc" },
    { media: "(prefers-color-scheme: dark)", color: "#050507" },
  ],
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Norden",
  description:
    "Web development agency specializing in high-performance Next.js experiences, design systems, and conversion-focused interfaces.",
  url: "https://norden.digital",
  areaServed: "Worldwide",
  serviceType: ["Web Design", "Web Development", "SEO", "E-commerce"],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-screen font-sans`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ThemeProvider>
          <SmoothScroll />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
