import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { siteUrl } from "@/lib/env";
import "./globals.css";

const display = localFont({ src: "../fonts/funnel-display.woff2", variable: "--font-funnel-display", weight: "300 800", display: "swap" });
const text = localFont({ src: "../fonts/funnel-sans.woff2", variable: "--font-funnel-sans", weight: "300 800", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Anchored Walls Interiors Nigeria", template: "%s | Anchored Walls Interiors" },
  description:
    "Interior design and decoration in Nigeria: walls, light, furniture and finishes, planned around the one thing that anchors the room.",
  openGraph: {
    siteName: "Anchored Walls Interiors Nigeria",
    type: "website",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "The AWIN logo of Anchored Walls Interiors Nigeria beside a bedroom with a dark wall" }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#14183d" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${text.variable}`} suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
