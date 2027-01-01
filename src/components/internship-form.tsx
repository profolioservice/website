"use client";

import { useState } from "react";
import type { ChangeEvent } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { ArrowUpRight, FileUp, LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  ALLOWED_RESUME_EXTENSIONS,
  internshipSchema,
  MAX_RESUME_BYTES,
  type InternshipInput,
} from "@/lib/internship-schema";

const emptyForm: InternshipInput = {
  name: "",
  phone: "",
  email: "",
  portfolioUrl: "",
  resumeFileName: "",
  resumeContentBase64: "",
  company: "",
};

function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === "string" ? reader.result : "";
      const commaIndex = result.indexOf(",");
      if (commaIndex === -1) {
        reject(new Error("Could not read file."));
        return;
      }
      resolve(result.slice(commaIndex + 1));
    };
    reader.onerror = () => reject(new Error("Could not read file."));
    reader.readAsDataURL(file);
  });
}

export function InternshipForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [submissionMessage, setSubmissionMessage] = useState("");
  const [selectedFileName, setSelectedFileName] = useState("");
  const [fileInputKey, setFileInputKey] = useState(0);

  const form = useForm<InternshipInput>({
    resolver: zodResolver(internshipSchema),
    defaultValues: emptyForm,
    mode: "onBlur",
  });
  const { errors, isSubmitting } = form.formState;

  async function handleResumeChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) {
      setSelectedFileName("");
      form.setValue("resumeFileName", "", { shouldValidate: true });
      form.setValue("resumeContentBase64", "", { shouldValidate: true });
      return;
    }

    const lowerName = file.name.toLowerCase();
    if (!ALLOWED_RESUME_EXTENSIONS.some((ext) => lowerName.endsWith(ext))) {
      setSelectedFileName("");
      form.setValue("resumeFileName", "");
      form.setValue("resumeContentBase64", "");
      form.setError("resumeFileName", { message: "Please upload a PDF, DOC, or DOCX file." });
      return;
    }

    if (file.size > MAX_RESUME_BYTES) {
      setSelectedFileName("");
      form.setValue("resumeFileName", "");
      form.setValue("resumeContentBase64", "");
      form.setError("resumeFileName", { message: "Resume file must be 2 MB or smaller." });
      return;
    }

    try {
      const base64 = await fileToBase64(file);
      setSelectedFileName(file.name);
      form.clearErrors(["resumeFileName", "resumeContentBase64"]);
      form.setValue("resumeFileName", file.name, { shouldValidate: true });
      form.setValue("resumeContentBase64", base64, { shouldValidate: true });
    } catch {
      setSelectedFileName("");
      form.setError("resumeFileName", { message: "Could not read that file. Please try another PDF or DOCX." });
    }
  }

  async function submitApplication(values: InternshipInput) {
    setStatus("submitting");
    setSubmissionMessage("");
    try {
      const response = await fetch("/api/internship", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(values),
      });
      const result = (await response.json().catch(() => ({}))) as { error?: string };
      if (!response.ok) throw new Error(result.error || "We couldn't submit your application. Please try again.");
      setStatus("success");
      setSubmissionMessage("Your internship application was sent to Profolio. Thank you for applying.");
      setSelectedFileName("");
      setFileInputKey((k) => k + 1);
      form.reset(emptyForm);
    } catch (error) {
      setStatus("error");
      setSubmissionMessage(
        error instanceof Error
          ? error.message
          : "We couldn't submit your application. No delivery was confirmed. Please try again.",
      );
    }
  }

  return (
    <form onSubmit={form.handleSubmit(submitApplication)} noValidate className="space-y-5" aria-busy={isSubmitting}>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="form-field">
          <label htmlFor="intern-name" className="form-label">
            Full name <span aria-hidden="true" className="text-violet">*</span>
          </label>
          <input
            id="intern-name"
            suppressHydrationWarning
            autoComplete="name"
            maxLength={80}
            className="form-control"
            placeholder="Your full name"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "intern-name-error" : undefined}
            {...form.register("name")}
          />
          {errors.name && <p id="intern-name-error" className="form-error">{errors.name.message}</p>}
        </div>

        <div className="form-field">
          <label htmlFor="intern-phone" className="form-label">
            Contact number <span aria-hidden="true" className="text-violet">*</span>
          </label>
          <input
            id="intern-phone"
            type="tel"
            suppressHydrationWarning
            inputMode="tel"
            autoComplete="tel"
            maxLength={20}
            className="form-control"
            placeholder="+91 98765 43210"
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? "intern-phone-error" : undefined}
            {...form.register("phone")}
          />
          {errors.phone && <p id="intern-phone-error" className="form-error">{errors.phone.message}</p>}
        </div>

        <div className="form-field sm:col-span-2">
          <label htmlFor="intern-email" className="form-label">
            Email address <span aria-hidden="true" className="text-violet">*</span>
          </label>
          <input
            id="intern-email"
            type="email"
            suppressHydrationWarning
            inputMode="email"
            autoComplete="email"
            maxLength={254}
            className="form-control"
            placeholder="you@example.com"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "intern-email-error" : undefined}
            {...form.register("email")}
          />
          {errors.email && <p id="intern-email-error" className="form-error">{errors.email.message}</p>}
        </div>

        <div className="form-field sm:col-span-2">
          <label htmlFor="intern-resume" className="form-label">
            Resume (PDF, DOC, or DOCX) <span aria-hidden="true" className="text-violet">*</span>
          </label>
          <label
            htmlFor="intern-resume"
            className="flex min-h-[56px] cursor-pointer items-center justify-between gap-3 border border-[#c8c9bd] bg-transparent px-3.5 py-2.5 text-sm transition hover:border-ink hover:bg-[#fffef9]"
          >
            <span className="truncate text-[#383a32]">
              {selectedFileName || "Choose resume file (max 2 MB)…"}
            </span>
            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-ink/25 px-3 py-1 text-xs font-medium text-ink">
              <FileUp size={13} aria-hidden="true" /> Browse
            </span>
          </label>
          <input
            key={fileInputKey}
            id="intern-resume"
            type="file"
            accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
            className="sr-only"
            onChange={handleResumeChange}
          />
          <input type="hidden" {...form.register("resumeFileName")} />
          <input type="hidden" {...form.register("resumeContentBase64")} />
          {(errors.resumeFileName || errors.resumeContentBase64) && (
            <p className="form-error">
              {errors.resumeFileName?.message || errors.resumeContentBase64?.message}
            </p>
          )}
        </div>

        <div className="form-field sm:col-span-2">
          <label htmlFor="intern-portfolio" className="form-label">
            Portfolio link <span className="text-xs font-normal text-muted">(if you have one)</span>
          </label>
          <input
            id="intern-portfolio"
            type="url"
            suppressHydrationWarning
            inputMode="url"
            maxLength={300}
            className="form-control"
            placeholder="https://yourportfolio.com or GitHub / Behance link"
            aria-invalid={!!errors.portfolioUrl}
            aria-describedby={errors.portfolioUrl ? "intern-portfolio-error" : undefined}
            {...form.register("portfolioUrl")}
          />
          {errors.portfolioUrl && <p id="intern-portfolio-error" className="form-error">{errors.portfolioUrl.message}</p>}
        </div>
      </div>

      <div className="sr-only" aria-hidden="true">
        <label htmlFor="intern-company">Leave this field blank</label>
        <input id="intern-company" tabIndex={-1} autoComplete="off" {...form.register("company")} />
      </div>

      <div className="rounded-xl border border-line bg-soft p-4 text-xs leading-5 text-[#42443b]">
        <strong>Program note:</strong> This is a <strong>free (unpaid) internship</strong> at Profolio (MSME startup). After completing the internship, an optional verified completion certificate is available for <strong>₹499/-</strong>.
      </div>

      {submissionMessage && (
        <div
          role={status === "success" ? "status" : "alert"}
          aria-live={status === "success" ? "polite" : "assertive"}
          className={`rounded-xl border px-4 py-3 text-sm leading-6 ${
            status === "success"
              ? "border-emerald-200 bg-emerald-50 text-emerald-800"
              : "border-[#f1c8ce] bg-[#fff6f7] text-[#8e2439]"
          }`}
        >
          {submissionMessage}
        </div>
      )}

      <div className="flex flex-col items-start gap-3 pt-1">
        <Button type="submit" size="lg" disabled={isSubmitting} suppressHydrationWarning>
          {isSubmitting ? (
            <>
              <LoaderCircle size={16} className="animate-spin" aria-hidden="true" /> Submitting…
            </>
          ) : (
            <>
              Submit internship application <ArrowUpRight size={16} aria-hidden="true" />
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
