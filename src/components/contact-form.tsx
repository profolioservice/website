"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { ArrowUpRight, LoaderCircle } from "lucide-react";
import { budgetOptions } from "@/data/pricing";
import { serviceOptions, timelineOptions } from "@/data/site";
import { inquirySchema, type InquiryInput } from "@/lib/inquiry-schema";
import { Button } from "@/components/ui/button";
import { formatINR, type PricingStackQuotePrefill } from "@/lib/pricing";

const emptyForm: InquiryInput = {
  name: "",
  email: "",
  service: "Not sure yet",
  budget: "Custom app / not sure",
  timeline: "Flexible",
  description: "",
  company: "",
};

type ContactFormProps = {
  initialService?: InquiryInput["service"];
  initialBudget?: InquiryInput["budget"];
  initialStackQuote?: PricingStackQuotePrefill;
};

function descriptionForStackQuote(quote?: PricingStackQuotePrefill) {
  if (!quote) return "";
  return [
    `Selected pricing option: ${quote.packageName}.`,
    `Listed price: ${quote.priceText}.`,
    quote.estimatedTotal !== undefined
      ? `${quote.priceType === "starting" ? "Estimated starting price" : "Listed amount"}: ${formatINR(quote.estimatedTotal)}.`
      : undefined,
    "Final scope to be confirmed.",
  ].filter((line): line is string => Boolean(line)).join("\n");
}

export function ContactForm({ initialService, initialBudget, initialStackQuote }: ContactFormProps) {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [submissionMessage, setSubmissionMessage] = useState("");
  // Keep quote defaults in SSR markup; suppress only the browser-extension control attributes below.
  const formDefaults: InquiryInput = {
    ...emptyForm,
    service: initialService ?? emptyForm.service,
    budget: initialBudget ?? emptyForm.budget,
    description: descriptionForStackQuote(initialStackQuote),
  };
  const form = useForm<InquiryInput>({
    resolver: zodResolver(inquirySchema),
    defaultValues: formDefaults,
    mode: "onBlur",
  });
  const { errors, isSubmitting } = form.formState;

  async function submitInquiry(values: InquiryInput) {
    setStatus("submitting");
    setSubmissionMessage("");
    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(values),
      });
      const result = await response.json().catch(() => ({})) as { error?: string };
      if (!response.ok) throw new Error(result.error || "We couldn't send your enquiry. Please try again.");
      setStatus("success");
      setSubmissionMessage("Your enquiry was accepted by the email provider for delivery. Thank you.");
      form.reset(emptyForm);
    } catch (error) {
      setStatus("error");
      setSubmissionMessage(error instanceof Error ? error.message : "We couldn't send your enquiry. No message was confirmed as delivered. Please try again.");
    }
  }

  return (
    <form onSubmit={form.handleSubmit(submitInquiry)} noValidate className="space-y-5" aria-busy={isSubmitting}>
      {initialStackQuote && (
        <section className="border border-line bg-soft p-4" aria-label="Selected pricing option">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="section-kicker">Selected pricing option</p>
              <h3 className="mt-1 text-lg font-medium tracking-[-0.04em]">{initialStackQuote.packageName}</h3>
            </div>
            <p className="text-sm font-semibold">{initialStackQuote.priceText}</p>
          </div>
          <p className="mt-3 text-sm text-muted">
            {initialStackQuote.estimatedTotal !== undefined
              ? `${initialStackQuote.priceType === "starting" ? "Estimated starting price" : "Listed amount"}: ${formatINR(initialStackQuote.estimatedTotal)}. This amount is included in the project brief.`
              : "A tailored estimate will be prepared after we understand the project scope."}
          </p>
        </section>
      )}
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="form-field">
          <label htmlFor="name" className="form-label">Your name <span aria-hidden="true" className="text-violet">*</span></label>
          <input id="name" suppressHydrationWarning autoComplete="name" maxLength={80} className="form-control" placeholder="Jane Smith" aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-error" : undefined} {...form.register("name")} />
          {errors.name && <p id="name-error" className="form-error">{errors.name.message}</p>}
        </div>
        <div className="form-field">
          <label htmlFor="email" className="form-label">Email address <span aria-hidden="true" className="text-violet">*</span></label>
          <input id="email" type="email" suppressHydrationWarning inputMode="email" autoComplete="email" maxLength={254} className="form-control" placeholder="you@example.com" aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-error" : undefined} {...form.register("email")} />
          {errors.email && <p id="email-error" className="form-error">{errors.email.message}</p>}
        </div>
        <div className="form-field">
          <label htmlFor="service" className="form-label">What do you need? <span aria-hidden="true" className="text-violet">*</span></label>
          <select id="service" className="form-control" defaultValue={formDefaults.service} suppressHydrationWarning aria-invalid={!!errors.service} aria-describedby={errors.service ? "service-error" : undefined} {...form.register("service")}>
            {serviceOptions.map((option) => <option key={option} value={option}>{option}</option>)}
          </select>
          {errors.service && <p id="service-error" className="form-error">{errors.service.message}</p>}
        </div>
        <div className="form-field">
          <label htmlFor="budget" className="form-label">Your budget <span aria-hidden="true" className="text-violet">*</span></label>
          <select id="budget" className="form-control" defaultValue={formDefaults.budget} suppressHydrationWarning aria-invalid={!!errors.budget} aria-describedby={errors.budget ? "budget-error" : undefined} {...form.register("budget")}>
            {budgetOptions.map((option) => <option key={option} value={option}>{option}</option>)}
          </select>
          {errors.budget && <p id="budget-error" className="form-error">{errors.budget.message}</p>}
        </div>
        <div className="form-field sm:col-span-2">
          <label htmlFor="timeline" className="form-label">Preferred timeline <span aria-hidden="true" className="text-violet">*</span></label>
          <select id="timeline" className="form-control" defaultValue={formDefaults.timeline} suppressHydrationWarning aria-invalid={!!errors.timeline} aria-describedby={errors.timeline ? "timeline-error" : undefined} {...form.register("timeline")}>
            {timelineOptions.map((option) => <option key={option} value={option}>{option}</option>)}
          </select>
          {errors.timeline && <p id="timeline-error" className="form-error">{errors.timeline.message}</p>}
        </div>
        <div className="form-field sm:col-span-2">
          <label htmlFor="description" className="form-label">Tell us about the project <span aria-hidden="true" className="text-violet">*</span></label>
          <textarea id="description" rows={5} minLength={20} maxLength={2000} className="form-control min-h-[142px] resize-y" placeholder="What are you building, who is it for, and what would you like it to do?" defaultValue={formDefaults.description} suppressHydrationWarning aria-invalid={!!errors.description} aria-describedby={errors.description ? "description-error description-help" : "description-help"} {...form.register("description")} />
          <p id="description-help" className="mt-2 text-xs text-muted">At least 20 characters. Keep it under 2,000.</p>
          {errors.description && <p id="description-error" className="form-error">{errors.description.message}</p>}
        </div>
      </div>

      <div className="sr-only" aria-hidden="true">
        <label htmlFor="company">Leave this field blank</label>
        <input id="company" tabIndex={-1} autoComplete="off" {...form.register("company")} />
      </div>

      {submissionMessage && (
        <div role={status === "success" ? "status" : "alert"} aria-live={status === "success" ? "polite" : "assertive"} className={`rounded-xl border px-4 py-3 text-sm leading-6 ${status === "success" ? "border-emerald-200 bg-emerald-50 text-emerald-800" : "border-[#f1c8ce] bg-[#fff6f7] text-[#8e2439]"}`}>
          {submissionMessage}
        </div>
      )}

      <div className="flex flex-col items-start gap-3 pt-1">
        <Button type="submit" size="lg" disabled={isSubmitting} suppressHydrationWarning>
          {isSubmitting ? <><LoaderCircle size={16} className="animate-spin" aria-hidden="true" /> Sending…</> : <>Send project enquiry <ArrowUpRight size={16} aria-hidden="true" /></>}
        </Button>
        <p className="text-xs leading-5 text-muted">Your details are used to respond to this project enquiry. They are not displayed publicly.</p>
      </div>
    </form>
  );
}
