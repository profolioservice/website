import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CapabilitiesList } from "@/components/capabilities-list";
import { ClosingCTA } from "@/components/closing-cta";
import { PageIntro } from "@/components/page-intro";
import { ProcessSteps } from "@/components/process-steps";
import { SectionHeading } from "@/components/section-heading";
import { ServicesGrid } from "@/components/services-grid";
import { buttonVariants } from "@/components/ui/button";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata("Services", "Digital direction, UI/UX design, portfolio websites, landing pages, business websites, redesigns, and custom web applications.", "/services");

export default function ServicesPage() {
  return (
    <main id="main">
      <PageIntro eyebrow="02 / Our services" title={<>Everything your idea<br /><span className="hero-gradient">needs.</span></>} description="Digital design and development for people, startups, and businesses ready to show up with confidence.">
        <Link href="/contact#project" className={buttonVariants({ variant: "primary" })}>Start a project <ArrowUpRight size={15} aria-hidden="true" /></Link>
      </PageIntro>
      <section className="container pb-20 sm:pb-28" aria-label="Studio services">
        <ServicesGrid />
      </section>
      <CapabilitiesList />
      <section className="border-y border-line bg-soft py-20 sm:py-24" aria-labelledby="how-heading">
        <div className="container"><SectionHeading eyebrow="How we work" title={<span id="how-heading">A little structure.<br /><span className="hero-gradient">A lot more clarity.</span></span>} description="We keep the process collaborative, focused, and easy to follow." /><ProcessSteps /></div>
      </section>
      <ClosingCTA compact />
    </main>
  );
}
