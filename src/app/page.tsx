import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, ArrowUpRight, Award, ShieldCheck, Zap } from "lucide-react";
import { BrowserMockup } from "@/components/browser-mockup";
import { ClosingCTA } from "@/components/closing-cta";
import { FAQ } from "@/components/faq";
import { PricingGrid } from "@/components/pricing-grid";
import { ProcessSteps } from "@/components/process-steps";
import { SectionHeading } from "@/components/section-heading";
import { ServicesGrid } from "@/components/services-grid";
import { WorkGallery } from "@/components/work-gallery";
import { HeroActions } from "@/components/hero-actions";
import { buttonVariants } from "@/components/ui/button";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata(
  "Build Your Digital Identity",
  "We design and develop modern websites that help individuals, startups, and businesses stand out, build credibility, and grow online.",
  "/",
);

export default function HomePage() {
  return (
    <main id="main">
      <section className="hero-section -mt-[68px] pt-[84px] sm:-mt-[72px] sm:pt-[96px]">
        <svg className="hero-bg-curves" viewBox="0 0 1440 720" fill="none" preserveAspectRatio="none" aria-hidden="true">
          <path d="M-40 310 C 310 190, 560 95, 920 -20" stroke="rgba(130, 185, 36, 0.28)" strokeWidth="1.2" />
          <path d="M620 480 C 600 660, 960 730, 1280 560" stroke="rgba(255, 255, 255, 0.48)" strokeWidth="1.4" />
        </svg>
        <div className="container relative z-10 grid items-center gap-6 pb-10 pt-6 sm:pb-12 sm:pt-8 lg:min-h-[600px] lg:grid-cols-[0.95fr_1.05fr] lg:gap-4 lg:pb-12 lg:pt-8">
          <div className="relative z-10 max-w-[580px]" data-reveal>
            <p className="hero-eyebrow-pill">
              <span className="hero-eyebrow-dot" aria-hidden="true" />
              01 / DIGITAL SOLUTION STUDIO
            </p>
            <h1 className="hero-title mt-5">
              Build Your<br />
              <span className="hero-title-serif">
                Digital
                <svg className="hero-title-underline" viewBox="0 0 260 16" fill="none" aria-hidden="true">
                  <path d="M2 12 C 78 4, 178 4, 256 9" stroke="#D8F35A" strokeWidth="3" strokeLinecap="round" />
                </svg>
              </span>
              <br />
              <span className="hero-title-identity">
                Identity<span className="hero-title-dot" aria-hidden="true">.</span>
              </span>
            </h1>
            <p className="mt-5 max-w-[465px] text-[0.92rem] leading-[1.6] text-[#3c3f34] sm:text-[0.95rem]">
              We design and develop modern websites that help individuals, startups, and businesses stand out, build credibility, and grow online.
            </p>
            <HeroActions />

            <div className="hero-metrics" aria-label="Studio highlights">
              <div className="hero-metric">
                <ShieldCheck size={18} strokeWidth={1.9} className="shrink-0 text-ink" aria-hidden="true" />
                <div>
                  <p className="hero-metric-value">Trustable</p>
                  <p className="hero-metric-label">Transparent &amp; Reliable</p>
                </div>
              </div>
              <span className="hero-metric-divider" aria-hidden="true" />
              <div className="hero-metric">
                <Award size={18} strokeWidth={1.9} className="shrink-0 text-ink" aria-hidden="true" />
                <div>
                  <p className="hero-metric-value">Quality</p>
                  <p className="hero-metric-label">Clean Design &amp; Code</p>
                </div>
              </div>
              <span className="hero-metric-divider" aria-hidden="true" />
              <div className="hero-metric">
                <Zap size={17} fill="currentColor" strokeWidth={1.5} className="shrink-0 text-ink" aria-hidden="true" />
                <div>
                  <p className="hero-metric-value">10x</p>
                  <p className="hero-metric-label">Faster Delivery</p>
                </div>
              </div>
            </div>
          </div>
          <div className="-mx-2 mt-2 sm:mx-0 sm:mt-4 lg:mt-0" data-reveal><BrowserMockup /></div>
        </div>
      </section>

      <section className="container py-20 sm:py-28" aria-labelledby="services-heading">
        <SectionHeading eyebrow="02 / Our services" title={<span id="services-heading">Everything your idea<br /><span className="hero-gradient">needs.</span></span>} description="From a first portfolio to a full business website, thoughtful digital work for your next step." />
        <ServicesGrid compact />
        <div className="mt-7" data-reveal><Link href="/services" className="inline-flex min-h-11 items-center gap-2 border-b border-ink/50 text-sm font-semibold transition hover:border-ink">Explore all services <ArrowRight size={15} aria-hidden="true" /></Link></div>
      </section>

      <section className="border-y border-line bg-soft py-20 sm:py-28" aria-labelledby="work-heading">
        <div className="container">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div><SectionHeading eyebrow="03 / Selected concepts" title={<span id="work-heading">Digital ideas,<br /><span className="hero-gradient">made visible.</span></span>} description="Original visual explorations, clearly labeled as concepts—not client work." /></div>
            <Link href="/work" className={`${buttonVariants({ variant: "secondary", size: "sm" })} mb-8 shrink-0`}>See all concepts <ArrowUpRight size={14} aria-hidden="true" /></Link>
          </div>
          <WorkGallery />
        </div>
      </section>

      <section className="container py-20 sm:py-28" aria-labelledby="process-heading">
        <SectionHeading eyebrow="04 / Our approach" title={<span id="process-heading">Good work gets attention.<br /><span className="hero-gradient">Great work earns belief.</span></span>} description="A straightforward path from the first conversation to a website ready to meet the world." />
        <ProcessSteps />
      </section>

      <section className="border-y border-line bg-soft py-20 sm:py-28" aria-labelledby="pricing-heading">
        <div className="container">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div><SectionHeading eyebrow="05 / Straightforward pricing" title={<span id="pricing-heading">A clear place<br /><span className="hero-gradient">to begin.</span></span>} description="Six focused website packages for 2026–27, with itemized deliverables." /></div>
            <Link href="/pricing" className={`${buttonVariants({ variant: "secondary", size: "sm" })} mb-8 shrink-0`}>View full pricing <ArrowUpRight size={14} aria-hidden="true" /></Link>
          </div>
          <PricingGrid preview />
          <div className="mt-6 flex flex-col items-start justify-between gap-3 border-t border-line pt-5 sm:flex-row sm:items-center">
            <p className="text-sm text-muted">Need something bespoke? Custom apps and portals are scoped from ₹55,000+.</p>
            <Link href="/contact?service=Web%20App%20%2F%20SaaS#project" className="inline-flex min-h-10 items-center gap-2 border-b border-ink/50 text-sm font-semibold transition hover:border-ink">Request a Quote <ArrowUpRight size={14} aria-hidden="true" /></Link>
          </div>
          <p className="mt-5 text-xs leading-5 text-muted">1st year domain &amp; hosting and 30 days of free bug fixes are included. GST / taxes extra; final price and timeline are confirmed in a written proposal.</p>
        </div>
      </section>

      <section className="container py-20 sm:py-28" aria-labelledby="faq-heading">
        <SectionHeading eyebrow="06 / A few answers" title={<span id="faq-heading">Good to know<br /><span className="hero-gradient">before we begin.</span></span>} description="A little clarity goes a long way." />
        <FAQ />
        <div className="mt-6"><Link href="/contact#project" className="inline-flex min-h-11 items-center gap-2 border-b border-ink/50 text-sm font-semibold transition hover:border-ink">Ask us something else <ArrowRight size={15} aria-hidden="true" /></Link></div>
      </section>

      <ClosingCTA />
    </main>
  );
}
