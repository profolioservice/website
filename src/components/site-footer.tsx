import Link from "next/link";
import { ArrowUpRight, Instagram, Mail, MessageCircle } from "lucide-react";
import { BrandMark } from "@/components/brand-mark";
import { instagramHandle, instagramUrl } from "@/data/site";
import { contactEmail, mailtoUrl, whatsappUrl } from "@/lib/site-config";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container py-12 sm:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <Link href="/" className="brand-lockup" aria-label="Profolio home">
              <BrandMark className="h-8 w-8 invert" />
              <span className="font-display text-[18px] font-bold tracking-[-0.045em] text-white">PROFOLIO</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-6 text-white/60">Build Your Digital Identity.</p>
          </div>
          <div>
            <p className="footer-label">Explore</p>
            <div className="mt-4 grid gap-3 text-sm">
              <Link className="footer-link" href="/services">Services</Link>
              <Link className="footer-link" href="/work">Work</Link>
              <Link className="footer-link" href="/pricing">Pricing</Link>
              <Link className="footer-link" href="/about">About</Link>
              <Link className="footer-link" href="/work-with-us">Work with us</Link>
            </div>
          </div>
          <div>
            <p className="footer-label">Start a conversation</p>
            <div className="mt-4 grid gap-3 text-sm">
              <Link className="footer-contact-link" href={mailtoUrl ?? "/contact#project"} aria-label={contactEmail ? `Email ${contactEmail}` : "Email not configured; use the project form"}>
                <Mail size={15} aria-hidden="true" />
                {contactEmail ?? "Email · add [EMAIL]"}
                {!mailtoUrl && <span className="sr-only">Contact form fallback; email placeholder not configured.</span>}
              </Link>
              <Link className="footer-contact-link" href={whatsappUrl ?? "/contact#project"} target={whatsappUrl ? "_blank" : undefined} rel={whatsappUrl ? "noopener noreferrer" : undefined} aria-label={whatsappUrl ? "Open WhatsApp with a prefilled message" : "WhatsApp not configured; use the project form"}>
                <MessageCircle size={15} aria-hidden="true" />
                {whatsappUrl ? "WhatsApp" : "WhatsApp · add [NUMBER]"}
                {whatsappUrl && <ArrowUpRight size={13} aria-hidden="true" />}
              </Link>
              <Link className="footer-contact-link" href={instagramUrl} target="_blank" rel="noopener noreferrer" aria-label={`Instagram ${instagramHandle}`}>
                <Instagram size={15} aria-hidden="true" />
                {instagramHandle}
                <ArrowUpRight size={13} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
        <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-white/15 bg-white/[0.04] p-5 sm:flex-row sm:items-center">
          <div>
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.15em] text-lime">Work with us · Internship opportunity</p>
            <p className="mt-1 text-sm text-white/80">Free internship at Profolio (MSME startup). Optional completion certificate after internship for ₹499/-.</p>
          </div>
          <Link href="/work-with-us" className="inline-flex min-h-10 shrink-0 items-center gap-2 rounded-full bg-lime px-5 text-xs font-semibold text-ink transition hover:bg-white">
            Apply for internship <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-white/20 pt-5 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Profolio. All rights reserved.</p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <Link className="footer-link" href="/terms">Terms</Link>
            <Link className="footer-link" href="/privacy">Privacy</Link>
            <Link className="footer-link" href="/copyright">Copyright</Link>
            <Link className="footer-link" href="/refund-policy">Refund Policy</Link>
          </div>
          <p className="flex items-center gap-1.5">Made with intention <span className="inline-block size-1.5 rounded-full bg-lime" aria-hidden="true" /></p>
        </div>
      </div>
    </footer>
  );
}
