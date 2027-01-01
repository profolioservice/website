import type { Metadata } from "next";
import { ClosingCTA } from "@/components/closing-cta";
import { PricingStack } from "@/components/pricing-stack";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata(
  "Pricing",
  "Explore 2026–27 Portfolio, Landing Page, Business Website, Custom Website, Online Store, and Web App / SaaS packages from Profolio.",
  "/pricing",
);

export default function PricingPage() {
  return (
    <main id="main">
      <PricingStack />
      <ClosingCTA compact />
    </main>
  );
}
