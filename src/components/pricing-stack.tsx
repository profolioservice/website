"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { Fragment, useRef } from "react";
import { buttonVariants } from "@/components/ui/button";
import {
  monthlyCarePlans,
  pricingAddOns,
  pricingCatalog,
  pricingTerms,
  type PricingCategory,
} from "@/data/pricing";
import { formatINR } from "@/lib/pricing";

function mapProgress(value: number, start: number, end: number, from: number, to: number) {
  const progress = Math.max(0, Math.min(1, (value - start) / (end - start)));
  return from + (to - from) * progress;
}

type StackCardProps = {
  card: PricingCategory;
  index: number;
  total: number;
  progress: MotionValue<number>;
  reduceMotion: boolean;
};

function PricingStackCard({
  card,
  index,
  total,
  progress,
  reduceMotion,
}: StackCardProps) {
  const isFirst = index === 0;
  const isLast = index === total - 1;
  const entranceStart = Math.max(0, index / total - 0.12);
  const entranceEnd = Math.min(1, index / total + 0.06);
  const nextEntranceStart = Math.max(0, (index + 1) / total - 0.12);
  const nextEntranceEnd = Math.min(1, (index + 1) / total + 0.06);

  const y = useTransform(progress, (value) => {
    if (!isFirst && value < entranceEnd) {
      return `${mapProgress(value, entranceStart, entranceEnd, 100, 0)}vh`;
    }
    if (isLast || value <= nextEntranceStart) return "0px";
    return `${mapProgress(value, nextEntranceStart, nextEntranceEnd, 0, -8)}px`;
  });
  const scale = useTransform(progress, (value) =>
    isLast ? 1 : mapProgress(value, nextEntranceStart, nextEntranceEnd, 1, 0.95),
  );
  const dimOpacity = useTransform(progress, (value) =>
    isLast ? 0 : mapProgress(value, nextEntranceStart, nextEntranceEnd, 0, 1),
  );

  const price = `${formatINR(card.price.amount)}${card.price.suffix ?? ""}`;
  const pricePrefix = card.price.kind === "starting" ? card.price.label : "";
  const priceNote = card.price.note;
  const exampleTotal = card.example
    ? card.price.amount + card.example.addOnIds.reduce((sum, addOnId) => {
        const addOn = card.addOns.find((item) => item.id === addOnId);
        return sum + (addOn?.amount ?? 0);
      }, 0)
    : undefined;
  const quoteParams = new URLSearchParams({ service: card.service, stack: card.number });
  const quoteHref = `/contact?${quoteParams.toString()}#project`;

  return (
    <article
      aria-labelledby={`pricing-stack-card-${card.number}`}
      className="pricing-stack__card"
      data-stack-index={index}
    >
      <motion.div
        className="pricing-stack__card-motion"
        style={{
          y: reduceMotion ? 0 : y,
          scale: reduceMotion ? 1 : scale,
        }}
      >
        <div className="pricing-stack__card-inner">
          <div className="pricing-stack__identity">
            <p className="pricing-stack__eyebrow">{card.label}</p>
            <p className="pricing-stack__number" aria-hidden="true">{card.number}</p>
            <h2 id={`pricing-stack-card-${card.number}`} className="pricing-stack__card-title">
              {card.title}
            </h2>
            <p className="pricing-stack__description">{card.description}</p>
            {card.note && (
              <p className="pricing-stack__example">{card.note}</p>
            )}
          </div>

          <div className="pricing-stack__details">
            <div className="pricing-stack__detail-group">
              <p className="pricing-stack__detail-label">Included</p>
              {card.includedItems.length > 0 ? (
                <ul className="pricing-stack__addon-list" aria-label="Included deliverables">
                  {card.includedItems.map((item) => (
                    <li key={item.name} className="pricing-stack__addon">
                      <span>{item.name}</span>
                      <span className="pricing-stack__addon-price">{formatINR(item.amount)}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <ul className="pricing-stack__feature-list" aria-label="Included features">
                  {card.included.map((feature) => (
                    <li key={feature} className="pricing-stack__feature">{feature}</li>
                  ))}
                </ul>
              )}
            </div>

            {card.addOns.length > 0 && (
              <div className="pricing-stack__detail-group">
                <p className="pricing-stack__detail-label">Optional</p>
                <ul className="pricing-stack__addon-list" aria-label="Optional add-ons">
                  {card.addOns.map((addOn) => (
                    <li key={addOn.name} className="pricing-stack__addon">
                      <span>{addOn.name}</span>
                      <span className="pricing-stack__addon-price">{formatINR(addOn.amount)}{addOn.suffix ?? ""}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {card.example && exampleTotal !== undefined && (
              <p className="pricing-stack__example">{card.example.label} = {formatINR(exampleTotal)}.</p>
            )}
          </div>

          <div className="pricing-stack__footer">
            <div className="pricing-stack__price-block" aria-live="polite">
              {pricePrefix && <span className="pricing-stack__price-prefix">{pricePrefix}</span>}
              <span className="pricing-stack__price">{price}</span>
              {priceNote && <span className="pricing-stack__price-note">{priceNote}</span>}
            </div>
            <Link
              aria-label={`Get a quote for ${card.title}`}
              className={`${buttonVariants({ variant: "primary", size: "sm" })} pricing-stack__quote-link`}
              href={quoteHref}
            >
              Get a quote <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
        <motion.div
          aria-hidden="true"
          className="pricing-stack__dim-overlay"
          style={{ opacity: reduceMotion ? 0 : dimOpacity }}
        />
      </motion.div>
    </article>
  );
}

export function PricingStack() {
  const stackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: stackRef,
    offset: ["start start", "end end"],
  });
  const progressScale = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const shouldReduceMotion = useReducedMotion() === true;

  return (
    <section className="pricing-stack-section" aria-labelledby="pricing-stack-title">
      <div className="container">
        <header className="pricing-stack__intro">
          <div>
            <p className="section-kicker">Package &amp; Pricing Guide · 2026–27</p>
            <h1 id="pricing-stack-title" className="pricing-stack__title">
              Six ways to <span>build.</span><br />One clear price.
            </h1>
          </div>
          <p className="pricing-stack__subtext">
            Transparent INR packages with itemized deliverables. Final timeline and scope confirmed in writing.
          </p>
        </header>

        <div className="relative">
          <div className="pricing-stack__progress" aria-hidden="true">
            <span className="pricing-stack__progress-track">
              <motion.span
                className="pricing-stack__progress-fill"
                style={{ scaleX: progressScale }}
              />
            </span>
          </div>

          <div ref={stackRef} className="pricing-stack__runway">
            {pricingCatalog.map((card, index) => (
              <Fragment key={card.number}>
                <PricingStackCard
                  card={card}
                  index={index}
                  total={pricingCatalog.length}
                  progress={scrollYProgress}
                  reduceMotion={shouldReduceMotion}
                />
                {index < pricingCatalog.length - 1 && (
                  <div className="pricing-stack__spacer" aria-hidden="true" />
                )}
              </Fragment>
            ))}
            <div className="pricing-stack__end-spacer" aria-hidden="true" />
          </div>
        </div>

        <div className="mt-16 grid gap-10 border-t border-line pt-12 lg:grid-cols-2 lg:gap-12">
          <section aria-labelledby="addons-heading" className="rounded-2xl border border-line bg-[#FAF9F4] p-6 sm:p-8">
            <p className="section-kicker">Optional extras</p>
            <h2 id="addons-heading" className="mt-2 font-display text-2xl font-medium tracking-[-0.05em]">Add-ons</h2>
            <ul className="pricing-stack__addon-list mt-4">
              {pricingAddOns.map((addOn) => (
                <li key={addOn.id} className="pricing-stack__addon">
                  <span>{addOn.name}</span>
                  <span className="pricing-stack__addon-price">{formatINR(addOn.amount)}</span>
                </li>
              ))}
            </ul>
          </section>

          <div className="space-y-8">
            <section aria-labelledby="monthly-care-heading">
              <p className="section-kicker">Optional maintenance</p>
              <h2 id="monthly-care-heading" className="mt-2 font-display text-2xl font-medium tracking-[-0.05em]">Monthly care</h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {monthlyCarePlans.map((plan) => (
                  <article key={plan.id} className="rounded-2xl border border-line bg-[#FAF9F4] p-5">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-display text-lg font-medium tracking-[-0.04em]">{plan.name}</h3>
                      <p className="text-sm font-semibold">{formatINR(plan.amount)} <span className="text-xs font-normal text-muted">{plan.period}</span></p>
                    </div>
                    <p className="mt-2 text-xs leading-5 text-muted">{plan.description}</p>
                  </article>
                ))}
              </div>
            </section>

            <section aria-labelledby="pricing-terms-heading" className="rounded-2xl border border-line bg-soft p-6">
              <p className="section-kicker">Package terms</p>
              <h2 id="pricing-terms-heading" className="mt-2 font-display text-xl font-medium tracking-[-0.04em]">Good to know</h2>
              <ul className="mt-3 list-disc space-y-1.5 pl-4 text-xs leading-5 text-muted">
                {pricingTerms.map((term) => (
                  <li key={term}>{term}</li>
                ))}
              </ul>
            </section>
          </div>
        </div>

        <p className="pricing-stack__footnote">
          GST / taxes extra. Final price and timeline are confirmed in a written proposal.
        </p>
      </div>
    </section>
  );
}
