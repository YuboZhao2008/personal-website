import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { site } from "@/data/site";
import "./globals.css";

const display = localFont({
  src: [
    { path: "../fonts/barlow-condensed-500-latin.woff2", weight: "500" },
    { path: "../fonts/barlow-condensed-600-latin.woff2", weight: "600" },
    { path: "../fonts/barlow-condensed-700-latin.woff2", weight: "700" },
  ],
  variable: "--font-display",
  display: "swap",
});

const body = localFont({
  src: [
    { path: "../fonts/barlow-400-latin.woff2", weight: "400" },
    { path: "../fonts/barlow-400-italic-latin.woff2", weight: "400", style: "italic" },
    { path: "../fonts/barlow-500-latin.woff2", weight: "500" },
    { path: "../fonts/barlow-600-latin.woff2", weight: "600" },
  ],
  variable: "--font-body",
  display: "swap",
});

// Code, HTTP lines and measurements only.
const mono = localFont({
  src: [{ path: "../fonts/jetbrains-mono-latin.woff2", weight: "100 800" }],
  variable: "--font-mono",
  display: "swap",
  preload: false,
});

const JS_FLAG = "document.documentElement.dataset.js='1'";

const shareImage = site.url
  ? [
      {
        url: `${site.url}/share-image`,
        width: 1200,
        height: 630,
        alt: "Yubo Zhao — Software Engineering, AI & Intelligent Systems",
      },
    ]
  : undefined;

export const metadata: Metadata = {
  title: site.title,
  description: site.description,
  authors: [{ name: "Yubo Zhao" }],
  creator: "Yubo Zhao",
  ...(site.url
    ? { metadataBase: new URL(site.url), alternates: { canonical: "/" } }
    : {}),
  openGraph: {
    title: site.title,
    description: site.description,
    siteName: "Yubo Zhao",
    type: "website",
    locale: "en_CA",
    ...(site.url ? { url: site.url, images: shareImage } : {}),
  },
  twitter: {
    card: site.url ? "summary_large_image" : "summary",
    title: site.title,
    description: site.description,
    ...(shareImage ? { images: shareImage } : {}),
  },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#e5edd9",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Static flag: lets CSS hold the gate run until the client writes it out. */}
        <script dangerouslySetInnerHTML={{ __html: JS_FLAG }} />
      </head>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
