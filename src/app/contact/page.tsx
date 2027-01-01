import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight, Instagram, Mail, MessageCircle } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { createPageMetadata } from "@/lib/seo";
import { contactEmail, mailtoUrl, whatsappUrl } from "@/lib/site-config";
import { budgetForEstimate, pricingCatalog } from "@/data/pricing";
import { instagramHandle, instagramUrl, prefilledWhatsAppMessage, serviceOptions } from "@/data/site";
import { formatINR, type PricingStackQuotePrefill } from "@/lib/pricing";

export const metadata: Metadata = createPageMetadata("Start a Project", "Tell Profolio about your project. Share your service, budget, timeline, and the idea you want to bring to life.", "/contact");

type ContactPageProps = { searchParams: Promise<{ service?: string | string[]; stack?: string | string[]; plan?: string | string[] }> };

function firstParam(value?: string | string[]) {
  return Array.isArray(value) ? value[0] : value;
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const params = await searchParams;
  const requestedService = firstParam(params.service);
  const requestedStackNumber = firstParam(params.stack);
  const selectedStackCard = pricingCatalog.find((card) => card.number === requestedStackNumber);
  const stackPrice = selectedStackCard?.price.amount;
  const stackPriceType: PricingStackQuotePrefill["priceType"] | undefined = selectedStackCard?.price.kind;
  const stackPriceText = selectedStackCard
    ? `${selectedStackCard.price.label}: ${formatINR(selectedStackCard.price.amount)}${selectedStackCard.price.suffix ?? ""} · ${selectedStackCard.price.note}`
    : undefined;
  const initialStackQuote: PricingStackQuotePrefill | undefined = selectedStackCard && stackPriceText && stackPriceType
    ? {
        packageName: selectedStackCard.title,
        priceText: stackPriceText,
        priceType: stackPriceType,
        ...(stackPrice !== undefined ? { estimatedTotal: stackPrice } : {}),
      }
    : undefined;
  const requestedServiceOption = requestedService
    ? serviceOptions.find((service) => service.toLowerCase() === requestedService.toLowerCase())
    : undefined;
  const selectedStackService = selectedStackCard?.service;
  const selectedStackServiceOption = selectedStackService
    ? serviceOptions.find((service) => service.toLowerCase() === selectedStackService.toLowerCase())
    : undefined;
  const initialService = selectedStackServiceOption ?? requestedServiceOption;
  const initialBudget = stackPrice !== undefined ? budgetForEstimate(stackPrice) : undefined;
  const formKey = [initialService ?? "default", selectedStackCard?.number ?? ""].join("|");

  return (
    <main id="main">
      <section className="contact-stage border-b border-ink/15">
        <div className="container grid gap-10 py-12 sm:py-16 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16 lg:py-20">
          <div className="flex flex-col items-start" data-reveal>
            <p className="eyebrow"><span className="eyebrow-dot" aria-hidden="true" />07 / LET’S MAKE SOMETHING</p>
            <h1 className="mt-7 text-[clamp(3rem,7vw,6.2rem)] font-medium leading-[0.88] tracking-[-0.085em]">Have an idea?<br /><span className="hero-gradient">Let’s build it.</span></h1>
            <p className="mt-6 max-w-[430px] text-sm leading-7 text-[#42443b]">A few details help us understand what you need. Share your brief and we’ll take it from there.</p>

            <div className="mt-10 w-full max-w-[390px]">
              <p className="text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-[#52554a]">Start a conversation</p>
              <Link href={mailtoUrl ?? "/contact#project"} className="contact-detail-link" aria-label={contactEmail ? `Email ${contactEmail}` : "Email address not configured; use the project enquiry form"}>
                <Mail size={16} aria-hidden="true" />
                <span>{contactEmail ?? <><span className="font-mono">[EMAIL]</span><span className="ml-1.5 text-xs font-normal">placeholder</span></>}</span>
                <ArrowUpRight size={14} className="ml-auto" aria-hidden="true" />
              </Link>
              <Link href={whatsappUrl ?? "/contact#project"} target={whatsappUrl ? "_blank" : undefined} rel={whatsappUrl ? "noopener noreferrer" : undefined} className="contact-detail-link" aria-label={whatsappUrl ? "Open WhatsApp with a prefilled project message" : "WhatsApp number not configured; use the project enquiry form"}>
                <MessageCircle size={16} aria-hidden="true" />
                <span>{whatsappUrl ? "WhatsApp" : <><span className="font-mono">[NUMBER]</span><span className="ml-1.5 text-xs font-normal">placeholder</span></>}</span>
                <ArrowUpRight size={14} className="ml-auto" aria-hidden="true" />
              </Link>
              <Link href={instagramUrl} target="_blank" rel="noopener noreferrer" className="contact-detail-link" aria-label={`Instagram ${instagramHandle}`}>
                <Instagram size={16} aria-hidden="true" />
                <span>Instagram · {instagramHandle}</span>
                <ArrowUpRight size={14} className="ml-auto" aria-hidden="true" />
              </Link>
              {!contactEmail && <p className="mt-2 text-xs leading-5 text-[#505247]">Add <code className="bg-white/50 px-1 py-0.5">NEXT_PUBLIC_CONTACT_EMAIL</code> before launch.</p>}
              {!whatsappUrl && <p className="mt-1 text-xs leading-5 text-[#505247]">Add <code className="bg-white/50 px-1 py-0.5">NEXT_PUBLIC_WHATSAPP_NUMBER</code> with international digits only.</p>}
              <p className="mt-3 text-xs leading-5 text-[#505247]">When enabled, WhatsApp opens with: “{prefilledWhatsAppMessage}”</p>
            </div>
          </div>

          <div id="project" className="contact-form-card scroll-mt-24" data-reveal>
            <div className="mb-6 border-b border-line pb-5">
              <p className="section-kicker">Tell us a little about it</p>
              <h2 id="project-form-heading" className="mt-2 text-2xl font-medium tracking-[-0.055em]">Your project, in a few words.</h2>
              <p className="mt-2 text-sm leading-6 text-muted">Fields marked <span className="font-semibold text-[#596d18]">*</span> are required.</p>
            </div>
            <ContactForm key={formKey} initialService={initialService} initialBudget={initialBudget} initialStackQuote={initialStackQuote} />
            <p className="mt-5 border-t border-line pt-4 text-xs leading-5 text-muted">When configured, this form sends your project details through Resend. It will report clearly if delivery is not configured or confirmed. See our <Link className="underline underline-offset-2" href="/privacy">Privacy Policy</Link>.</p>
          </div>
        </div>
      </section>
    </main>
  );
}
