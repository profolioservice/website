export type PricingStackQuotePrefill = {
  packageName: string;
  priceText: string;
  priceType: "listed" | "starting" | "custom";
  estimatedTotal?: number;
};

export function formatINR(amount: number) {
  return `₹${new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(amount)}`;
}
