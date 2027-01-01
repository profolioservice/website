import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PageIntro } from "@/components/page-intro";
import { WorkGallery } from "@/components/work-gallery";
import { ClosingCTA } from "@/components/closing-cta";
import { createPageMetadata } from "@/lib/seo";
import { projects } from "@/data/site";

export const metadata = createPageMetadata("Work", "Explore concept website designs across portfolio, landing page, and business categories.", "/work");

const leadConcept = projects[0];

export default function WorkPage() {
  return (
    <main id="main">
      <PageIntro eyebrow="03 / Selected concepts" title={<>Considered in every<br /><span className="hero-gradient">detail.</span></>} description="These original mockups are concept projects—not client engagements. They show a visual direction, not a claim about completed work." />

      <section className="bg-ink py-10 text-paper sm:py-16" aria-labelledby="featured-concept-heading">
        <div className="container grid items-center gap-8 lg:grid-cols-[0.72fr_1.28fr] lg:gap-14">
          <div data-reveal>
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.15em] text-white/55">01 / 04 · Concept Project</p>
            <h2 id="featured-concept-heading" className="mt-5 font-display text-[clamp(2.5rem,5.5vw,4.5rem)] font-medium leading-[0.9] tracking-[-0.08em]">{leadConcept.title}</h2>
            <p className="mt-4 text-xs uppercase tracking-[0.1em] text-white/55">{leadConcept.category} · visual concept</p>
            <p className="mt-6 max-w-[360px] text-sm leading-6 text-white/65">{leadConcept.description} This is an original studio exploration, not a client project.</p>
            <Link href="#concept-gallery" className="mt-7 inline-flex min-h-11 items-center gap-2 rounded-full bg-paper px-5 text-xs font-semibold text-ink transition hover:bg-lime">View all concepts <ArrowUpRight size={14} aria-hidden="true" /></Link>
          </div>
          <div className="work-feature-canvas" role="img" aria-label={`Website mockup for ${leadConcept.title}, clearly marked as a concept project`} data-reveal>
            <div className="work-feature-window">
              <div className="flex items-center justify-between border-b border-black/15 pb-3"><span className="text-[0.62rem] font-bold tracking-[-0.03em]">CONCEPT</span><span className="text-[0.55rem] uppercase tracking-[0.13em]">PORTFOLIO / 01</span></div>
              <div className="grid gap-5 py-6 sm:grid-cols-[1fr_0.8fr] sm:items-end">
                <div><p className="text-[0.52rem] font-semibold tracking-[0.16em]">A DIGITAL HOME</p><p className="mt-4 font-display text-[clamp(2rem,4vw,3.6rem)] font-medium leading-[0.88] tracking-[-0.08em]">Less, but<br /><span className="hero-gradient">more you.</span></p><div className="mt-4 h-px w-24 bg-black/40" /></div>
                <div className="work-feature-art"><span className="sr-only">Abstract color field</span></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="concept-gallery" className="container py-16 sm:py-24" aria-label="Filter and explore concept projects">
        <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div><p className="section-kicker">A few visual directions</p><h2 className="mt-2 font-display text-3xl font-medium tracking-[-0.06em]">Explore the concepts.</h2></div>
          <p className="flex items-center gap-2 text-xs text-muted">Original explorations, not client work <ArrowRight size={14} aria-hidden="true" /></p>
        </div>
        <WorkGallery />
      </section>
      <ClosingCTA compact />
    </main>
  );
}
