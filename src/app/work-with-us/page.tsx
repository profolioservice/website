import Link from "next/link";
import type { Metadata } from "next";
import { Award, CheckCircle2, Sparkles } from "lucide-react";
import { InternshipForm } from "@/components/internship-form";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata(
  "Work With Us — Internship Opportunity",
  "Apply for a free internship opportunity with Profolio, an MSME startup. Submit your contact details, resume, and optional portfolio link.",
  "/work-with-us",
);

const highlights = [
  "Free (unpaid) internship with hands-on website & UI/UX practice",
  "MSME startup experience working on modern Next.js, design, and client-ready workflows",
  "Optional verified completion certificate available after internship for ₹499/-",
] as const;

export default function WorkWithUsPage() {
  return (
    <main id="main">
      <section className="contact-stage border-b border-ink/15">
        <div className="container grid gap-10 py-12 sm:py-16 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16 lg:py-20">
          <div className="flex flex-col items-start" data-reveal>
            <p className="eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              WORK WITH US · INTERNSHIP
            </p>
            <h1 className="mt-7 text-[clamp(3rem,6.5vw,5.6rem)] font-medium leading-[0.9] tracking-[-0.08em]">
              Learn &amp; build<br />
              <span className="hero-gradient">with Profolio.</span>
            </h1>
            <p className="mt-6 max-w-[440px] text-sm leading-7 text-[#42443b]">
              Looking for real-world experience in web design, UI/UX, or frontend development? Apply for our free internship opportunity at Profolio (MSME startup).
            </p>

            <ul className="mt-8 space-y-3 text-sm leading-6 text-[#383a32]" aria-label="Internship details">
              {highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 size={16} className="mt-1 shrink-0 text-[#596d18]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 grid w-full max-w-[420px] gap-3 sm:grid-cols-2">
              <div className="border border-ink/15 bg-white/55 p-4">
                <p className="flex items-center gap-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-[#505247]">
                  <Sparkles size={13} aria-hidden="true" /> Internship Fee
                </p>
                <p className="mt-1.5 font-display text-2xl font-medium tracking-[-0.05em]">Free</p>
                <p className="mt-1 text-xs text-[#505247]">Unpaid learning track</p>
              </div>
              <div className="border border-ink/15 bg-white/55 p-4">
                <p className="flex items-center gap-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-[#505247]">
                  <Award size={13} aria-hidden="true" /> Certificate (Optional)
                </p>
                <p className="mt-1.5 font-display text-2xl font-medium tracking-[-0.05em]">₹499/-</p>
                <p className="mt-1 text-xs text-[#505247]">After completion · MSME startup</p>
              </div>
            </div>
          </div>

          <div id="apply" className="contact-form-card scroll-mt-24" data-reveal>
            <div className="mb-6 border-b border-line pb-5">
              <p className="section-kicker">Internship application</p>
              <h2 className="mt-2 text-2xl font-medium tracking-[-0.055em]">Apply to work with us.</h2>
              <p className="mt-2 text-sm leading-6 text-muted">
                Fields marked <span className="font-semibold text-[#596d18]">*</span> are required.
              </p>
            </div>
            <InternshipForm />
            <p className="mt-5 border-t border-line pt-4 text-xs leading-5 text-muted">
              Your application and resume are reviewed solely for internship selection. See our{" "}
              <Link className="underline underline-offset-2" href="/privacy">Privacy Policy</Link>.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
