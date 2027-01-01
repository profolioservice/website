import Link from "next/link";
import { PageIntro } from "@/components/page-intro";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata("Terms & Conditions", "Terms & Conditions for the Profolio website and digital studio services.", "/terms");

export default function TermsPage() {
  return (
    <main id="main">
      <PageIntro eyebrow="Terms & Conditions" title={<>Clear expectations.<br /><span className="hero-gradient">Better work.</span></>} description="Terms & Conditions governing use of the Profolio website and studio enquiries, operating online from Chennai, India." />
      <article className="container max-w-[850px] pb-20 sm:pb-28">
        <p className="mb-8 text-xs font-medium uppercase tracking-[0.12em] text-muted">Last updated: December 22, 2026</p>
        <div className="legal-copy space-y-8">
          <section><h2>1. About these Terms &amp; Conditions</h2><p>This website is operated by <strong>Profolio</strong> (“we”, “us”), an online digital design and development studio based in Chennai, Tamil Nadu, India (with no physical office). Contact <a className="underline underline-offset-2" href="mailto:profolio.service@gmail.com">profolio.service@gmail.com</a> with questions about the site. By accessing this website, you agree to these Terms &amp; Conditions. These website terms do not replace a signed or written project quotation and agreement.</p></section>
          <section><h2>2. Website information and package scope</h2><p>Service descriptions and listed package prices are provided to explain the intended scope. Final deliverables, timelines, fees, payment stages, revisions, and any project-specific terms must be agreed in a written proposal before work starts. Listed packages include domain and hosting for the first year and 30 days of free bug fixes after launch for delivered features. Domain/hosting renewals from year two, premium domains, payment gateway or AI/API fees, scope changes beyond agreed revisions, and applicable GST/taxes are extra unless stated otherwise in writing.</p></section>
          <section><h2>3. Project booking and milestone payments</h2><p>Submitting an enquiry form or contacting Profolio does not create a client contract or guarantee availability. Standard payment terms are <strong>50% advance to start and 50% before final handover</strong>, with clients providing their logo, text, images, and required login access. Additional work beyond the advance-covered value ordinarily requires the next milestone payment before proceeding.</p></section>
          <section><h2>4. Cancellations and refunds</h2><p>Cancellation and refund requests are governed by our <Link className="underline underline-offset-2" href="/refund-policy">Refund &amp; Cancellation Policy</Link>, including transparent calculation against the approved project quotation and actual work completed.</p></section>
          <section><h2>5. Intellectual property and copyright</h2><p>Ownership of website content, concept showcases, client deliverables, and portfolio display rights are governed by our <Link className="underline underline-offset-2" href="/copyright">Copyright Policy</Link> and your written project agreement.</p></section>
          <section><h2>6. Privacy and data protection</h2><p>Personal information submitted through our enquiry form or email is handled in accordance with our <Link className="underline underline-offset-2" href="/privacy">Privacy Policy</Link>.</p></section>
          <section><h2>7. Acceptable use and third-party services</h2><p>You agree not to misuse this website, attempt unauthorized access, or submit automated spam through the enquiry form. The site may rely on third-party providers for hosting, fonts, or enquiry email delivery, which remain subject to their own terms and availability.</p></section>
          <section><h2>8. Limitation of liability</h2><p>This website and its informational content are provided on an “as is” basis. To the fullest extent permitted by law, Profolio is not liable for indirect or consequential losses arising from use of this website or temporary unavailability of third-party services.</p></section>
          <section><h2>9. Governing law and changes</h2><p>These Terms &amp; Conditions are governed by the laws of India, with courts in <strong>Chennai, Tamil Nadu, India</strong> having jurisdiction, subject to any mandatory consumer protections applicable to you. We may update these terms as our services evolve and will update the effective date above when changes are published.</p></section>
        </div>
      </article>
    </main>
  );
}
