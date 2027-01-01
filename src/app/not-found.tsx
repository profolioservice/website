import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

export const metadata = {
  title: "Page not found",
  description: "This page could not be found. Explore Profolio services, work, or contact the studio.",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <main id="main" className="container flex min-h-[68vh] items-center py-20">
      <div className="mx-auto max-w-[680px] text-center" data-reveal>
        <p className="eyebrow justify-center"><span className="eyebrow-dot" aria-hidden="true" />404 · PAGE NOT FOUND</p>
        <h1 className="mt-6 text-[clamp(3.5rem,10vw,7rem)] font-medium leading-[0.92] tracking-[-0.08em]">Wrong <span className="hero-gradient">turn.</span></h1>
        <p className="mx-auto mt-5 max-w-[420px] text-sm leading-7 text-muted">That page isn’t here. The next step is still easy.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className={buttonVariants({ variant: "primary", size: "lg" })}><ArrowLeft size={16} aria-hidden="true" /> Back home</Link>
          <Link href="/contact#project" className={buttonVariants({ variant: "secondary", size: "lg" })}>Start a project <ArrowUpRight size={16} aria-hidden="true" /></Link>
        </div>
      </div>
    </main>
  );
}
