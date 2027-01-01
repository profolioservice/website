import { PageIntro } from "@/components/page-intro";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata(
  "Copyright Policy",
  "Copyright ownership, concept work notices, client deliverables, and permission requests for Profolio.",
  "/copyright",
);

export default function CopyrightPage() {
  return (
    <main id="main">
      <PageIntro
        eyebrow="Copyright Policy"
        title={<>Original work.<br /><span className="hero-gradient">Clear ownership.</span></>}
        description="Copyright ownership, concept showcase notices, client deliverables, and portfolio display rights for Profolio, operating online from Chennai, India."
      />
      <article className="container max-w-[850px] pb-20 sm:pb-28">
        <p className="mb-8 text-xs font-medium uppercase tracking-[0.12em] text-muted">Last updated: December 22, 2026</p>
        <div className="legal-copy space-y-8">
          <section>
            <h2>1. Ownership of website materials</h2>
            <p>All content published on this website—including the Profolio name, logo mark, text, page layouts, visual compositions, custom graphics, and source code—is the intellectual property of <strong>Profolio</strong> (operating online from Chennai, Tamil Nadu, India) unless explicitly stated otherwise, and is protected under applicable Indian and international copyright laws.</p>
          </section>
          <section>
            <h2>2. Concept projects and visual explorations</h2>
            <p>Items labeled <strong>“Concept Project”</strong> on the Home and Work pages are original studio explorations created by Profolio to demonstrate design direction. They are not client websites, do not claim endorsement by any third-party organization, and remain the copyright of Profolio.</p>
          </section>
          <section>
            <h2>3. Client deliverables, licensing, and portfolio showcase</h2>
            <p>For commissioned projects, ownership and usage rights for final, custom project deliverables transfer to the client only upon receipt of full agreed payment, unless otherwise specified in a written project agreement. Profolio retains rights to its underlying non-client-specific frameworks, reusable utilities, and general design techniques, while open-source libraries remain governed by their respective licenses.</p>
            <p className="mt-3">Unless the client requests confidentiality or a written non-disclosure agreement (NDA) prior to project commencement, Profolio retains the right to display completed client websites, screenshots, and brief project summaries in its portfolio and promotional materials.</p>
          </section>
          <section>
            <h2>4. Client-supplied and third-party materials</h2>
            <p>Clients are responsible for ensuring they hold valid rights or licenses for all brand assets, photographs, copy, fonts, videos, and third-party materials supplied for inclusion in a project. Profolio relies on client representations regarding ownership of supplied materials.</p>
          </section>
          <section>
            <h2>5. Permitted and prohibited use</h2>
            <p>You may browse this website and share links to its pages for informational or enquiry purposes. You may not copy, scrape, redistribute, mirror, resell, or use Profolio’s branding, concept mockups, or website content for commercial purposes without prior written consent.</p>
          </section>
          <section>
            <h2>6. Copyright concerns and permission requests</h2>
            <p>If you believe any material on this website infringes your copyright, or if you wish to request permission to use any content, email <a className="underline underline-offset-2" href="mailto:profolio.service@gmail.com">profolio.service@gmail.com</a> with a clear description of the work, the relevant URL, and your contact details.</p>
          </section>
        </div>
      </article>
    </main>
  );
}
