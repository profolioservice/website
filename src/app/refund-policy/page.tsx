import { PageIntro } from "@/components/page-intro";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata(
  "Refund & Cancellation Policy",
  "Project cancellation terms, milestone refunds, and third-party expense rules for Profolio.",
  "/refund-policy",
);

export default function RefundPolicyPage() {
  return (
    <main id="main">
      <PageIntro
        eyebrow="Refund & Cancellation Policy"
        title={<>Fair terms.<br /><span className="hero-gradient">Every step.</span></>}
        description="Advance payments, cancellation terms, milestone billing, and refund timelines for Profolio, operating online from Chennai, India."
      />
      <article className="container max-w-[850px] pb-20 sm:pb-28">
        <p className="mb-8 text-xs font-medium uppercase tracking-[0.12em] text-muted">Last updated: December 22, 2026</p>
        <div className="legal-copy space-y-8">
          <section>
            <h2>1. Scope and advance payments</h2>
            <p>This Refund &amp; Cancellation Policy applies to website design, UI/UX, development, and custom software engagements agreed with <strong>Profolio</strong> (operating online from Chennai, Tamil Nadu, India). Standard payment terms are a <strong>50% upfront advance payment to start and 50% before final handover</strong>. Additional work beyond the advance-covered value ordinarily requires the next milestone payment before proceeding. Where a signed project agreement specifies different milestone terms, that written agreement takes precedence.</p>
          </section>
          <section>
            <h2>2. Cancellations before work begins</h2>
            <p>If a confirmed project is cancelled in writing before discovery, design, or development work has started, Profolio provides a full refund of the advance payment, except for any disclosed non-refundable third-party charges actually incurred on your behalf.</p>
          </section>
          <section>
            <h2>3. Cancellations after work begins</h2>
            <p>If a project is cancelled after work has begun, refunds are calculated transparently based on the approved project quotation and actual work completed, with a deduction based on the agreed value of completed work. If the value of completed work exceeds the advance payment received, the client is responsible for paying the agreed outstanding amount.</p>
          </section>
          <section>
            <h2>4. Delivered work and third-party charges</h2>
            <p>Fees for completed, delivered, or launched websites and approved milestones are non-refundable. Disclosed third-party expenses actually incurred—such as domain registrations, hosting plans, SSL certificates, paid plugins, stock assets, licensed fonts, and external API subscriptions—are non-refundable once purchased or activated.</p>
          </section>
          <section>
            <h2>5. Project pauses and inactivity</h2>
            <p>If a project is delayed because required content, feedback, or approvals are pending, Profolio may place the project on hold and reschedule delivery rather than treating it as cancelled, subject to the terms of your written agreement.</p>
          </section>
          <section>
            <h2>6. How to request a cancellation or refund</h2>
            <p>To request a cancellation or refund review, email <a className="underline underline-offset-2" href="mailto:profolio.service@gmail.com">profolio.service@gmail.com</a> from the email address associated with your project, including your name, project quotation reference, and reason for the request. Approved refunds are processed back to the original payment method within <strong>3–4 business days</strong>.</p>
          </section>
        </div>
      </article>
    </main>
  );
}
