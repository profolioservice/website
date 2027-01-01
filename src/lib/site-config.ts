import { prefilledWhatsAppMessage } from "@/data/site";

const candidateEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim();
export const contactEmail = candidateEmail && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(candidateEmail)
  ? candidateEmail
  : undefined;

const rawWhatsAppNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, "");
export const whatsappNumber = rawWhatsAppNumber && rawWhatsAppNumber.length >= 7 && rawWhatsAppNumber.length <= 15
  ? rawWhatsAppNumber
  : undefined;

export const whatsappUrl = whatsappNumber
  ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(prefilledWhatsAppMessage)}`
  : undefined;

export const mailtoUrl = contactEmail ? `mailto:${contactEmail}` : undefined;
