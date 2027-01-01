import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

export function ClosingCTA({ compact = false }: { compact?: boolean }) {
  return (
    <section className={`relative overflow-hidden bg-lime text-ink ${compact ? "py-16 sm:py-20" : "py-20 sm:py-28"}`}>
      <div className="pointer-events-none absolute -right-20 -top-32 size-[360px] rounded-full border border-ink/10" aria-hidden="true" />
      <div className="container relative z-10 flex flex-col items-start justify-between gap-8 md:flex-row md:items-end" data-reveal>
        <div className="max-w-[760px]">
          <p className="eyebrow"><span className="eyebrow-dot" aria-hidden="true" />LET’S MAKE SOMETHING</p>
          <h2 className="mt-5 text-[clamp(2.8rem,7vw,6.1rem)] font-medium leading-[0.9] tracking-[-0.085em]">Have an idea?<br /><span className="hero-gradient">Let’s build it.</span></h2>
          <p className="mt-5 max-w-[460px] text-sm leading-6 text-[#44463d]">Tell us what you’re thinking. We’ll help turn the first brief into a clear next step.</p>
        </div>
        <Link href="/contact#project" className={`${buttonVariants({ variant: "primary", size: "lg" })} shrink-0`}>
          Start a project <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      </div>
      {!compact && <div className="container mt-12 flex items-center gap-3 text-xs text-[#515449]"><span className="h-px w-9 bg-ink/35" aria-hidden="true" />A clearer presence starts with a conversation <ArrowRight size={13} aria-hidden="true" /></div>}
    </section>
  );
}
