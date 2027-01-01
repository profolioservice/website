import { z } from "zod";
import { budgetOptions } from "@/data/pricing";
import { serviceOptions, timelineOptions } from "@/data/site";

export const inquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(80, "Name must be 80 characters or fewer."),
  email: z.string().trim().email("Enter a valid email address.").max(254, "Email address is too long."),
  service: z.enum(serviceOptions, { error: "Choose a service so we can direct your enquiry." }),
  budget: z.enum(budgetOptions, { error: "Choose a budget range or select the custom option." }),
  timeline: z.enum(timelineOptions, { error: "Choose a timeline that works for you." }),
  description: z.string().trim().min(20, "Please share at least 20 characters about your project.").max(2000, "Keep your project description under 2,000 characters."),
  company: z.string().max(0, "Invalid submission."),
});

export type InquiryInput = z.infer<typeof inquirySchema>;
