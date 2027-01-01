import { z } from "zod";

export const MAX_RESUME_BYTES = 2 * 1024 * 1024;

export const ALLOWED_RESUME_EXTENSIONS = [".pdf", ".doc", ".docx"] as const;

export const ALLOWED_RESUME_MIME_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
] as const;

export const internshipSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name.").max(80, "Name must be 80 characters or fewer."),
  phone: z
    .string()
    .trim()
    .refine((value) => {
      const digits = value.replace(/\D/g, "");
      return digits.length >= 10 && digits.length <= 15;
    }, "Enter a valid contact number (10–15 digits)."),
  email: z.string().trim().email("Enter a valid email address.").max(254, "Email address is too long."),
  portfolioUrl: z
    .string()
    .trim()
    .max(300, "Portfolio URL is too long.")
    .refine((value) => {
      if (!value) return true;
      try {
        const parsed = new URL(value);
        return parsed.protocol === "https:" || parsed.protocol === "http:";
      } catch {
        return false;
      }
    }, "Enter a valid URL starting with https:// or http:// (or leave blank)."),
  resumeFileName: z
    .string()
    .trim()
    .min(1, "Please upload your resume (PDF, DOC, or DOCX).")
    .max(180, "Resume filename is too long.")
    .refine((value) => {
      const lower = value.toLowerCase();
      return ALLOWED_RESUME_EXTENSIONS.some((ext) => lower.endsWith(ext));
    }, "Resume must be a PDF, DOC, or DOCX file."),
  resumeContentBase64: z
    .string()
    .min(1, "Please upload your resume (PDF, DOC, or DOCX).")
    .max(3_000_000, "Resume file must be 2 MB or smaller."),
  company: z.string().max(0, "Invalid submission."),
});

export type InternshipInput = z.infer<typeof internshipSchema>;
