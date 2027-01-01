import { PageIntro } from "@/components/page-intro";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata("Privacy Policy", "Privacy policy, data protection practices, and user rights for the Profolio website and enquiry form.", "/privacy");

export default function PrivacyPage() {
  return (
    <main id="main">
      <PageIntro eyebrow="Privacy Policy" title={<>Your details.<br /><span className="hero-gradient">Handled with care.</span></>} description="Privacy Policy, including Data Protection and User Rights, for Profolio operating online from Chennai, India." />
      <article className="container max-w-[850px] pb-20 sm:pb-28">
        <p className="mb-8 text-xs font-medium uppercase tracking-[0.12em] text-muted">Last updated: December 22, 2026</p>
        <div className="legal-copy space-y-8">
          <section><h2>1. Who is responsible</h2><p>This website is operated by <strong>Profolio</strong> (“we”, “us”), an independent digital design and development studio operating online from Chennai, Tamil Nadu, India (with no physical office). Our contact address for privacy and data-protection requests is <a className="underline underline-offset-2" href="mailto:profolio.service@gmail.com">profolio.service@gmail.com</a>. This Privacy Policy explains how personal information is collected, protected, and used on this website.</p></section>
          <section><h2>2. Information you provide</h2><p>The project enquiry form asks for your name, email address, selected service, budget, preferred timeline, and project description. The internship application form on our Work With Us page asks for your name, contact number, email address, resume file, and an optional portfolio link. If you contact us directly by email, WhatsApp, or Instagram, we also receive the contact details and messages you choose to share. Please do not include sensitive financial, health, or account credentials.</p></section>
          <section><h2>3. How enquiries and applications are handled</h2><p>When the email destination is configured, project enquiries and internship applications (including uploaded resumes) are transmitted through Resend to Profolio’s inbox (<a className="underline underline-offset-2" href="mailto:profolio.service@gmail.com">profolio.service@gmail.com</a>) so we can review and respond. This website does not maintain an application database for storing submissions. Resend processes email delivery and may retain delivery logs under its own privacy terms.</p></section>
          <section><h2>4. Data Protection</h2><p>We collect only the minimum details required to understand, scope, and respond to your enquiry, and we do not sell, rent, or trade your personal information. Form inputs are validated and sanitized server-side, transmitted over encrypted HTTPS connections, and accessible only to Profolio for project communication. Enquiry emails are kept only as long as needed to respond, manage active or prospective project discussions, or meet applicable legal and accounting obligations.</p></section>
          <section><h2>5. Cookies and analytics</h2><p>This website does not use advertising trackers or third-party behavioral analytics cookies. If analytics or additional third-party tools are introduced in the future, this policy will be updated beforehand.</p></section>
          <section><h2>6. User Rights</h2><p>Under applicable Indian data-protection law (including India’s Digital Personal Data Protection framework) and relevant local laws, you have rights regarding your personal information, including the right to:</p><ul className="mt-3 list-disc space-y-1.5 pl-5"><li>Request access to a summary of the personal details you have shared with us.</li><li>Request correction or updating of inaccurate or incomplete contact details.</li><li>Request deletion or erasure of your enquiry correspondence when no longer needed for an active project or legal obligation.</li><li>Withdraw consent for ongoing follow-up communications at any time.</li><li>Raise a privacy concern or grievance directly with us at <a className="underline underline-offset-2" href="mailto:profolio.service@gmail.com">profolio.service@gmail.com</a>.</li></ul></section>
          <section><h2>7. Updates</h2><p>We will update this Privacy Policy whenever our data-handling practices or legal obligations change and reflect the updated date at the top of this page.</p></section>
        </div>
      </article>
    </main>
  );
}
