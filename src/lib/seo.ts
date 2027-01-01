import type { Metadata } from "next";
import { siteOrigin } from "@/lib/site-origin";

const socialImage = "/profolio-social.png";

export function createPageMetadata(title: string, description: string, path: string): Metadata {
  const canonical = siteOrigin ? new URL(path, siteOrigin).toString() : undefined;

  return {
    title,
    description,
    keywords: ["web design", "website development", "UI/UX design", "portfolio websites", "digital studio"],
    alternates: canonical ? { canonical } : undefined,
    openGraph: {
      type: "website",
      siteName: "Profolio",
      title,
      description,
      url: canonical,
      images: [{ url: socialImage, width: 1200, height: 630, alt: "Profolio — Build Your Digital Identity" }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [socialImage],
    },
  };
}
