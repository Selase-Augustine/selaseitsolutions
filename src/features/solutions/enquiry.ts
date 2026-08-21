import type { SolutionEnquiry } from "@/types/solutions";

export type EnquiryErrors = Partial<Record<"name" | "whatsapp" | "configuration", string>>;

export function validateEnquiry(enquiry: SolutionEnquiry, configuredNumber: string): EnquiryErrors {
  const errors: EnquiryErrors = {};
  if (enquiry.name.trim().length < 2) errors.name = "Please enter your name.";
  if (enquiry.whatsapp.replace(/\D/g, "").length < 7) errors.whatsapp = "Enter a valid WhatsApp number.";
  if (configuredNumber.replace(/\D/g, "").length < 7) errors.configuration = "WhatsApp enquiries are not configured yet. Please use the contact page.";
  return errors;
}

export function buildEnquiryMessage(enquiry: SolutionEnquiry) {
  const lines = [
    "Hello Selase I.T. Solutions,",
    "",
    "I visited your website and I need assistance.",
    "",
    `Client Type: ${enquiry.audience}`,
    enquiry.businessType ? `Business Type: ${enquiry.businessType}` : "",
    `Goal: ${enquiry.goal}`,
    `Problem: ${enquiry.problem}`,
    `Possible Solution: ${enquiry.solution}`,
    enquiry.details ? "" : "",
    enquiry.details ? "Additional Details:" : "",
    enquiry.details?.trim() || "",
    "",
    `Name: ${enquiry.name.trim()}`,
    `WhatsApp Contact: ${enquiry.whatsapp.trim()}`,
    "Preferred Contact: WhatsApp",
  ];
  return lines.filter((line, index) => line !== "" || lines[index - 1] !== "").join("\n").trim();
}

export function buildWhatsAppUrl(number: string, message: string) {
  return `https://wa.me/${number.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;
}
