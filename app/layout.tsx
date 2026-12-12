import "./globals.css";

import { GoogleAnalytics } from "@next/third-parties/google";
import { Analytics } from "@vercel/analytics/react";
import type { Metadata, Viewport } from "next";
import { DM_Mono, Inter_Tight, Playfair_Display, Press_Start_2P } from "next/font/google";

import { site } from "@/config/content";

const serif = Playfair_Display({ subsets: ["latin"], weight: ["400", "500", "700"], style: ["normal", "italic"], variable: "--font-serif" });
const sans = Inter_Tight({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-sans" });
const mono = DM_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono" });
const pixel = Press_Start_2P({ subsets: ["latin"], weight: "400", variable: "--font-pixel" });

const title = `${site.name} · AI, Systems & Research`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description: site.description,
  authors: [{ name: site.name, url: site.url }],
  openGraph: { type: "website", url: site.url, title, description: site.description, siteName: site.name, images: ["/agnik-img.jpg"] },
  twitter: { card: "summary", title, description: site.description, images: ["/agnik-img.jpg"] },
  alternates: { canonical: site.url },
  verification: { google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION },
};

export const viewport: Viewport = { themeColor: "#FBF6EE" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable} ${mono.variable} ${pixel.variable}`}>
      <body>
        {children}
        <Analytics />
      </body>
      <GoogleAnalytics gaId="88NHZ3CRSW" />
    </html>
  );
}
