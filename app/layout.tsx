import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { CookieBanner } from "@/components/cookie-banner";
import { BackToTop } from "@/components/back-to-top";
import { ScrollProgress } from "@/components/scroll-progress";
import { GoogleAnalytics } from "@/components/google-analytics";
import { AdSense } from "@/components/adsense";
import { siteUrl, StructuredData } from "@/lib/structured-data";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: {
    default: "Byte-Kit — Free Private Developer Tools",
    template: "%s · Byte-Kit",
  },
  description:
    "Free online developer tools for JSON, CSS, JWT, Base64, regex, color and image workflows — format, encode, decode, generate and convert, privately in your browser.",
  applicationName: "Byte-Kit",
  metadataBase: new URL(siteUrl),
  keywords: [
    "developer tools",
    "JSON formatter",
    "JSON validator",
    "PX to REM converter",
    "JWT decoder",
    "Base64 encoder",
    "URL encoder",
    "regex tester",
    "password generator",
    "color converter",
    "image converter",
    "CSS tools",
    "developer utilities",
    "online developer utilities",
    "privacy-first tools",
  ],
  authors: [{ name: "Byte-Kit" }],
  creator: "Byte-Kit",
  publisher: "Byte-Kit",
  referrer: "origin-when-cross-origin",
  other: {
    "google-adsense-account": "ca-pub-2166178232991943",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    siteName: "Byte-Kit",
    title: "Byte-Kit — Free Private Developer Tools",
    description:
      "Free online developer tools for JSON, CSS, JWT, Base64, regex, color and image workflows — format, encode, decode, generate and convert, privately in your browser.",
    images: [
      {
        url: `${siteUrl}/og-image.png`,
        width: 1200,
        height: 630,
        alt: "Byte-Kit — Free Private Developer Tools",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Byte-Kit — Free Private Developer Tools",
    description:
      "Free browser-based developer tools for formatting, encoding, decoding, conversion and generation. No uploads, no sign-up — everything runs locally in your browser.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} min-h-[100dvh] bg-canvas text-ink antialiased`}>
        <GoogleAnalytics />
        <AdSense />
        <ScrollProgress />
        {children}
        <CookieBanner />
        <BackToTop />
      </body>
    </html>
  );
}
