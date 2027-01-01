import type { Metadata, Viewport } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Reveal } from "@/components/reveal";
import { siteOrigin } from "@/lib/site-origin";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit", display: "swap" });
const socialImage = "/profolio-social.png";

export const metadata: Metadata = {
  metadataBase: siteOrigin ? new URL(siteOrigin) : undefined,
  title: {
    default: "Profolio — Build Your Digital Identity",
    template: "%s — Profolio",
  },
  description: "We design and develop modern websites that help individuals, startups, and businesses stand out, build credibility, and grow online.",
  applicationName: "Profolio",
  keywords: ["web design", "website development", "UI/UX design", "portfolio websites", "digital studio"],
  openGraph: {
    type: "website",
    siteName: "Profolio",
    title: "Profolio — Build Your Digital Identity",
    description: "Modern websites designed to help individuals, startups, and businesses stand out, build credibility, and grow online.",
    images: [{ url: socialImage, width: 1200, height: 630, alt: "Profolio — Build Your Digital Identity" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Profolio — Build Your Digital Identity",
    description: "Modern websites designed to help people and businesses build a stronger digital presence.",
    images: [socialImage],
  },
};

export const viewport: Viewport = {
  themeColor: "#D8F35A",
  colorScheme: "light",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  // A browser extension was observed adding crxlauncher-* attributes to <html> before hydration.
  // Keep this documented escape hatch limited to that root node; nested hydration warnings remain visible.
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable}`} suppressHydrationWarning>
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <SiteHeader />
        {children}
        <SiteFooter />
        <Reveal />
      </body>
    </html>
  );
}
