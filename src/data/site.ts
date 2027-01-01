export const navigation = [
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export const services = [
  {
    number: "01",
    title: "Digital direction",
    description: "A clear point of view for how your brand should show up online.",
    icon: "compass",
    accent: "lime",
  },
  {
    number: "02",
    title: "UI/UX design",
    description: "Thoughtful interfaces that feel simple from the very first click.",
    icon: "layout",
    accent: "coral",
  },
  {
    number: "03",
    title: "Portfolio websites",
    description: "A focused home for your work, story, and next opportunity.",
    icon: "panels",
    accent: "sage",
  },
  {
    number: "04",
    title: "Landing pages",
    description: "One sharp page built around a clear idea and a clear next step.",
    icon: "mouse",
    accent: "blue",
  },
  {
    number: "05",
    title: "Business websites",
    description: "A credible digital presence that makes it easier to get in touch.",
    icon: "building",
    accent: "lilac",
  },
  {
    number: "06",
    title: "Website redesigns",
    description: "A considered refresh for a site that no longer feels like you.",
    icon: "refresh",
    accent: "paper",
  },
  {
    number: "07",
    title: "Custom web apps",
    description: "Useful, tailored tools shaped around the way your work gets done.",
    icon: "code",
    accent: "ink",
  },
] as const;

export const processSteps = [
  { number: "01", title: "Discover", description: "We get clear on your goals, audience, and what success means to you." },
  { number: "02", title: "Design", description: "We shape the structure and visual direction before building begins." },
  { number: "03", title: "Develop", description: "We turn the approved design into a responsive, working website." },
  { number: "04", title: "Launch", description: "We prepare your site for handoff and help you get it online." },
  { number: "05", title: "Support", description: "Any ongoing updates or care can be scoped as a separate engagement." },
] as const;

export type ProjectCategory = "Portfolio" | "Landing Page" | "Business";
export type WorkCategory = "All Work" | ProjectCategory;

export const workCategories: readonly WorkCategory[] = ["All Work", "Portfolio", "Landing Page", "Business"];

export const projects = [
  {
    id: "editorial-portfolio",
    title: "Editorial portfolio",
    category: "Portfolio" as const,
    description: "A type-led portfolio concept with room for the work to breathe.",
    accent: "coral",
    eyebrow: "PORTFOLIO CONCEPT",
    mockTitle: "Less, but\nmore you.",
  },
  {
    id: "product-launch",
    title: "Product landing page",
    category: "Landing Page" as const,
    description: "A focused launch-page concept for a product worth noticing.",
    accent: "sage",
    eyebrow: "LANDING PAGE CONCEPT",
    mockTitle: "Make space\nfor better.",
  },
  {
    id: "neighborhood-studio",
    title: "Studio website",
    category: "Business" as const,
    description: "A warm, straightforward website concept for a local creative studio.",
    accent: "blue",
    eyebrow: "BUSINESS CONCEPT",
    mockTitle: "Good things\nstart here.",
  },
  {
    id: "wellness-booking",
    title: "Wellness booking page",
    category: "Business" as const,
    description: "A calm service-booking concept designed around an easy next step.",
    accent: "lilac",
    eyebrow: "SERVICE CONCEPT",
    mockTitle: "A little more\nbalance.",
  },
] as const;

export const faqItems = [
  {
    question: "How does a project get started?",
    answer: "Send a short brief through the enquiry form. We can then clarify the scope, priorities, and next steps before any work begins.",
  },
  {
    question: "What is included in the package prices?",
    answer: "Every package lists its itemized deliverables—including 1st-year domain and hosting and 30 days of free post-launch bug fixes for delivered features. The final pages, timeline, and scope are confirmed in a written proposal before work starts.",
  },
  {
    question: "Can you build a custom web application?",
    answer: "Yes, portals, dashboards, and MVPs start from ₹55,000+ under Web App / SaaS. Choose “Web App / SaaS” or “Custom web application” in the enquiry form to request a proposal.",
  },
  {
    question: "Do I need to have my content ready?",
    answer: "Yes—you provide your logo, text, images, and any required account login access. If something is still in progress, mention it in your brief so the timeline can account for it.",
  },
  {
    question: "Are domain and hosting included?",
    answer: "Domain and hosting are included for the first year in every package. Renewals from year two, premium domains, payment gateway fees, and external AI/API charges are billed separately.",
  },
  {
    question: "Can you help after launch?",
    answer: "Every launch includes 30 days of free bug fixes for delivered features. For ongoing updates, optional Monthly Care plans are available (Basic at ₹999/mo or Plus at ₹2,499/mo).",
  },
] as const;

export const serviceOptions = [
  "Portfolio website",
  "Landing page",
  "Business website",
  "Custom website",
  "Online store",
  "Web App / SaaS",
  "Website redesign",
  "UI/UX design",
  "Custom web application",
  "Not sure yet",
] as const;

export const timelineOptions = [
  "As soon as possible",
  "Within 2 weeks",
  "2–4 weeks",
  "4+ weeks",
  "Flexible",
] as const;

export const prefilledWhatsAppMessage = "Hi Profolio, I’d like to discuss a website project.";
export const instagramHandle = "@profolio.web";
export const instagramUrl = "https://www.instagram.com/profolio.web/";

export const publicRoutes = [
  { path: "/", title: "Home" },
  { path: "/services", title: "Services" },
  { path: "/work", title: "Work" },
  { path: "/pricing", title: "Pricing" },
  { path: "/about", title: "About" },
  { path: "/contact", title: "Contact" },
  { path: "/work-with-us", title: "Work With Us — Internship Opportunity" },
  { path: "/privacy", title: "Privacy Policy" },
  { path: "/terms", title: "Terms & Conditions" },
  { path: "/copyright", title: "Copyright Policy" },
  { path: "/refund-policy", title: "Refund & Cancellation Policy" },
] as const;
