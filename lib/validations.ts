import { z } from "zod";
import type { Dictionary } from "@/types/dictionary";

export function getContactSchema(dict: Dictionary) {
  return z.object({
    name: z.string().trim().min(2, dict.validation.nameRequired),
    company: z.string().trim().optional(),
    email: z.email(dict.validation.emailInvalid),
    phone: z.string().trim().optional(),
    subject: z.string().trim().min(1, dict.validation.subjectRequired),
    message: z.string().trim().min(10, dict.validation.messageMin),
    privacy: z.literal(true, {
      error: dict.validation.privacyRequired,
    }),
    // Honeypot field: bots tend to fill every input, humans never see it.
    company_website: z.string().max(0).optional(),
  });
}

export type ContactFormValues = z.infer<ReturnType<typeof getContactSchema>>;
