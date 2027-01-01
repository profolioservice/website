import Link from "next/link";
import { ArrowUpRight, MoveRight } from "lucide-react";
import { ClosingCTA } from "@/components/closing-cta";
import { PageIntro } from "@/components/page-intro";
import { SectionHeading } from "@/components/section-heading";
import { buttonVariants } from "@/components/ui/button";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata("About", "A digital studio focused on clear design, useful websites, and thoughtful development.", "/about");

const principles = [
  { number: "01", title: "Clarity over noise", description: "Every page should make it easier to understand what you do and what to do next." },
  { number: "02", title: "Design with a purpose", description: "Visual choices should help the experience feel distinct, focused, and easy to use." },
  { number: "03", title: "Built to move forward", description: "A website should be a useful foundation for wherever your work goes next." },
];

export default function AboutPage() {
  return (
    <main id="main">
      <PageIntro eyebrow="About Profolio" title={<>Digital presence,<br /><span className="hero-gradient">made personal.</span></>} description="Profolio is a web development and UI/UX studio for individuals, startups, and businesses ready to build a more confident online presence.">
        <Link href="/contact#project" className={buttonVariants({ variant: "primary" })}>Let’s talk about your project <ArrowUpRight size={15} aria-hidden="true" /></Link>
      </PageIntro>
      <section className="border-y border-line bg-soft py-20 sm:py-24">
        <div className="container grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
          <SectionHeading eyebrow="What we believe" title={<>Make the digital<br />feel <span className="hero-gradient">like you.</span></>} description="A considered website can create a more confident first impression without making things complicated." />
          <div className="space-y-0">
            {principles.map((principle) => <article key={principle.number} data-reveal className="grid gap-4 border-b border-line py-6 first:border-t sm:grid-cols-[56px_1fr] sm:gap-5"><span className="text-xs font-semibold tracking-[0.12em] text-violet">{principle.number}</span><div><h3 className="text-xl font-medium tracking-[-0.04em]">{principle.title}</h3><p className="mt-2 max-w-[540px] text-sm leading-6 text-muted">{principle.description}</p></div></article>)}
          </div>
        </div>
      </section>
      <section className="container py-20 sm:py-24" aria-label="Studio positioning">
        <div className="mx-auto max-w-[800px] py-4 text-center" data-reveal>
          <p className="eyebrow justify-center"><span className="eyebrow-dot" aria-hidden="true" />OUR POINT OF VIEW</p>
          <h2 className="mt-6 text-[clamp(2rem,4.6vw,3.8rem)] font-medium leading-[1.05] tracking-[-0.065em]">A calmer, clearer way to build a <span className="hero-gradient">stronger digital identity.</span></h2>
          <p className="mx-auto mt-5 max-w-[600px] text-sm leading-7 text-muted">We keep the work focused: understand the brief, shape a purposeful experience, and build it with care. No invented case studies or borrowed success stories—just a clear place to start.</p>
          <Link href="/services" className="mt-7 inline-flex items-center gap-2 text-sm font-semibold transition hover:text-violet">See what we do <MoveRight size={15} aria-hidden="true" /></Link>
        </div>
      </section>
      <ClosingCTA compact />
    </main>
  );
}
