import type { Metadata, Viewport } from "next";
import { Inter, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-instrument",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-mono-jb",
});

const siteUrl = "https://example.com";
const ownerName = "Krishna Shewaramani";
const description =
  "Personal portfolio of Krishna Shewaramani — full-stack engineer building production-grade web products, platforms, and dashboards.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${ownerName}`,
    template: `%s · ${ownerName}`,
  },
  description,
  keywords: [
    "Krishna Shewaramani",
    "full-stack engineer",
    "Next.js",
    "React",
    "TypeScript",
    "software portfolio",
    "web development",
  ],
  authors: [{ name: ownerName }],
  creator: ownerName,
  openGraph: {
    type: "website",
    url: siteUrl,
    title: `${ownerName} — Full-stack engineer & product builder`,
    description,
    siteName: ownerName,
  },
  twitter: {
    card: "summary_large_image",
    title: `${ownerName} — Full-stack engineer & product builder`,
    description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#160f29",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${instrument.variable} ${jetbrains.variable}`}
    >
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
