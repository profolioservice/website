export type PricingLineItem = {
  name: string;
  amount: number;
};

export type PricingAddOn = {
  id: string;
  name: string;
  amount: number;
  suffix?: "+";
};

export type MonthlyCarePlan = {
  id: string;
  name: string;
  amount: number;
  period: string;
  description: string;
};

export type PricingCategory = {
  number: string;
  label: string;
  title: string;
  description: string;
  featured?: boolean;
  includedItems: readonly PricingLineItem[];
  included: readonly string[];
  addOns: readonly PricingAddOn[];
  service: string;
  note?: string;
  price: {
    kind: "listed" | "starting";
    amount: number;
    suffix?: "+";
    label: string;
    note: string;
  };
  example?: { label: string; addOnIds: readonly string[] };
};

export const pricingCatalog: readonly PricingCategory[] = [
  {
    number: "01",
    label: "PERSONAL & CLUB",
    title: "Portfolio",
    description: "For students, professionals and clubs",
    includedItems: [
      { name: "Portfolio design", amount: 800 },
      { name: "1 responsive page", amount: 400 },
      { name: "Social media links", amount: 1000 },
      { name: "Domain & hosting (1st year)", amount: 1000 },
      { name: "Testing & launch", amount: 300 },
    ],
    included: [
      "Portfolio design",
      "1 responsive page",
      "Social media links",
      "Domain & hosting (1st year)",
      "Testing & launch",
    ],
    addOns: [],
    service: "Portfolio website",
    price: { kind: "listed", amount: 3500, label: "Package total", note: "Includes 1st yr domain & hosting" },
  },
  {
    number: "02",
    label: "SINGLE-PAGE SITES",
    title: "Landing Page",
    description: "For shops, gyms, clinics and symposiums",
    includedItems: [
      { name: "Page design", amount: 1500 },
      { name: "1 responsive page", amount: 500 },
      { name: "Enquiry form", amount: 500 },
      { name: "Social media links", amount: 1000 },
      { name: "Google Map", amount: 500 },
      { name: "WhatsApp button", amount: 1000 },
      { name: "Domain & hosting (1st year)", amount: 1000 },
    ],
    included: [
      "Page design",
      "1 responsive page",
      "Enquiry form",
      "Social media links",
      "Google Map",
      "WhatsApp button",
      "Domain & hosting (1st year)",
    ],
    addOns: [],
    service: "Landing page",
    price: { kind: "listed", amount: 6000, label: "Package total", note: "Includes 1st yr domain & hosting" },
  },
  {
    number: "03",
    label: "MULTI-PAGE SITES",
    title: "Business Website",
    description: "For growing businesses",
    featured: true,
    includedItems: [
      { name: "5–10 pages", amount: 2000 },
      { name: "UI design", amount: 3000 },
      { name: "Mobile-friendly layout", amount: 1000 },
      { name: "Enquiry form", amount: 1000 },
      { name: "Social media links", amount: 1000 },
      { name: "Google Map", amount: 500 },
      { name: "WhatsApp button", amount: 1000 },
      { name: "Domain & hosting (1st year)", amount: 1000 },
      { name: "Basic SEO", amount: 1000 },
      { name: "Testing & launch", amount: 500 },
    ],
    included: [
      "5–10 pages",
      "UI design",
      "Mobile-friendly layout",
      "Enquiry form",
      "Social media links",
      "Google Map",
      "WhatsApp button",
      "Domain & hosting (1st year)",
      "Basic SEO",
      "Testing & launch",
    ],
    addOns: [],
    service: "Business website",
    price: { kind: "listed", amount: 12000, label: "Package total", note: "Includes 1st yr domain & hosting" },
  },
  {
    number: "04",
    label: "BOOKING & ADMIN",
    title: "Custom Website",
    description: "With registration or appointment booking",
    includedItems: [
      { name: "Registration / appointment in website", amount: 5000 },
      { name: "5–10 pages", amount: 2000 },
      { name: "Custom UI design", amount: 5000 },
      { name: "Admin panel & database", amount: 5000 },
      { name: "Social media links", amount: 1000 },
      { name: "Google Map", amount: 500 },
      { name: "WhatsApp button", amount: 1000 },
      { name: "Domain & hosting (1st year)", amount: 1000 },
      { name: "Basic SEO", amount: 1000 },
      { name: "Testing & launch", amount: 1500 },
    ],
    included: [
      "Registration / appointment in website",
      "5–10 pages",
      "Custom UI design",
      "Admin panel & database",
      "Social media links",
      "Google Map",
      "WhatsApp button",
      "Domain & hosting (1st year)",
      "Basic SEO",
      "Testing & launch",
    ],
    addOns: [],
    service: "Custom website",
    note: "Booking through Google Form instead: ₹2,000 in place of ₹5,000 (total ₹20,000).",
    price: { kind: "listed", amount: 23000, label: "Package total", note: "Or ₹20,000 with Google Form" },
  },
  {
    number: "05",
    label: "E-COMMERCE",
    title: "Online Store",
    description: "Sell your products online",
    includedItems: [
      { name: "Store design", amount: 7000 },
      { name: "Product setup (up to 50)", amount: 5000 },
      { name: "Cart & checkout", amount: 7000 },
      { name: "Payment gateway setup", amount: 4000 },
      { name: "Order dashboard", amount: 6000 },
      { name: "Shipping setup", amount: 2000 },
      { name: "WhatsApp button", amount: 1000 },
      { name: "Social media links", amount: 1000 },
      { name: "Domain & hosting (1st year)", amount: 1000 },
      { name: "Testing & launch", amount: 1000 },
    ],
    included: [
      "Store design",
      "Product setup (up to 50)",
      "Cart & checkout",
      "Payment gateway setup",
      "Order dashboard",
      "Shipping setup",
      "WhatsApp button",
      "Social media links",
      "Domain & hosting (1st year)",
      "Testing & launch",
    ],
    addOns: [],
    service: "Online store",
    price: { kind: "listed", amount: 35000, label: "Package total", note: "Includes 1st yr domain & hosting" },
  },
  {
    number: "06",
    label: "CUSTOM SOFTWARE",
    title: "Web App / SaaS",
    description: "Portals, dashboards and MVPs",
    includedItems: [
      { name: "UI/UX design", amount: 10000 },
      { name: "Login & user roles", amount: 8000 },
      { name: "Database", amount: 8000 },
      { name: "Admin panel", amount: 10000 },
      { name: "One core workflow", amount: 10000 },
      { name: "One API integration", amount: 5000 },
      { name: "Domain & hosting (1st year)", amount: 1000 },
      { name: "Testing & launch", amount: 3000 },
    ],
    included: [
      "UI/UX design",
      "Login & user roles",
      "Database",
      "Admin panel",
      "One core workflow",
      "One API integration",
      "Domain & hosting (1st year)",
      "Testing & launch",
    ],
    addOns: [],
    service: "Web App / SaaS",
    price: { kind: "starting", amount: 55000, suffix: "+", label: "Starting from", note: "Scope-led build" },
  },
];

export const pricingAddOns = [
  { id: "extra-page", name: "Extra page", amount: 1000 },
  { id: "registration-google-form", name: "Registration / appointment via Google Form", amount: 2000 },
  { id: "registration-in-website", name: "Registration / appointment in website", amount: 5000 },
  { id: "payment-gateway", name: "Payment gateway", amount: 4000 },
  { id: "blog-editable", name: "Blog / editable content", amount: 3000 },
  { id: "extended-seo", name: "Extended SEO", amount: 3000 },
  { id: "faq-chatbot", name: "FAQ chatbot", amount: 5000 },
] as const satisfies readonly PricingAddOn[];

export const monthlyCarePlans = [
  {
    id: "care-basic",
    name: "Basic",
    amount: 999,
    period: "/ mo",
    description: "Uptime and backup check, up to 1 hour of small edits.",
  },
  {
    id: "care-plus",
    name: "Plus",
    amount: 2499,
    period: "/ mo",
    description: "Priority support, form checks, up to 3 hours of updates.",
  },
] as const satisfies readonly MonthlyCarePlan[];

export const pricingTerms = [
  "50% advance to start, 50% before final handover.",
  "You provide logo, text, images and login access.",
  "Domain and hosting included for year one; renewals, premium domains and gateway / AI fees extra.",
  "Changes beyond the agreed scope or revisions are quoted separately.",
  "30 days of free bug fixes after launch for delivered features.",
  "GST / taxes extra. Final price and timeline are confirmed in a written proposal.",
] as const;

export const budgetOptions = [
  "Up to ₹5,000",
  "₹5,001–₹10,000",
  "₹10,001–₹25,000",
  "₹25,001–₹45,000",
  "₹45,001+",
  "Custom app / not sure",
] as const;

export function budgetForEstimate(amount: number) {
  if (amount <= 5000) return budgetOptions[0];
  if (amount <= 10000) return budgetOptions[1];
  if (amount <= 25000) return budgetOptions[2];
  if (amount <= 45000) return budgetOptions[3];
  return budgetOptions[4];
}
