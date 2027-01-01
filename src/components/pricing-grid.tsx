import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { pricingCatalog } from "@/data/pricing";
import { formatINR } from "@/lib/pricing";

export function PricingGrid({ preview = false }: { preview?: boolean }) {
  return (
    <div className={`grid gap-3 sm:grid-cols-2 ${preview ? "xl:grid-cols-3" : "xl:grid-cols-3"}`}>
      {pricingCatalog.map((category) => {
        const query = new URLSearchParams({
          service: category.service,
          stack: category.number,
        });
        const priceHref = `/contact?${query.toString()}#project`;
        const isFeatured = Boolean(category.featured);

        return (
          <article key={category.number} data-reveal className={`pricing-card ${isFeatured ? "pricing-card-featured" : ""}`}>
            <div>
              <h3 className="text-[1.18rem] font-medium leading-tight tracking-[-0.045em]">{category.title}</h3>
              <p className="mt-2 text-sm leading-5 text-muted">{category.description}</p>
            </div>

            <p className="mt-6 font-display text-[2.45rem] font-medium leading-none tracking-[-0.065em]">
              {formatINR(category.price.amount)}{category.price.suffix ?? ""}
            </p>

            <p className="mt-2 text-xs text-muted">{category.price.label} · {category.price.note}</p>

            <Link
              href={priceHref}
              aria-label={`Choose ${category.title}`}
              className={`${buttonVariants({ variant: isFeatured ? "primary" : "secondary", size: "sm" })} mt-7 w-full`}
            >
              Choose this package <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </article>
        );
      })}
    </div>
  );
}
