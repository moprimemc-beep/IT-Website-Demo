import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Bitte geben Sie Ihren Namen ein."),
  company: z.string().trim().optional(),
  email: z.email("Bitte geben Sie eine gültige E-Mail-Adresse ein."),
  phone: z.string().trim().optional(),
  subject: z.string().trim().min(1, "Bitte wählen Sie ein Anliegen aus."),
  message: z.string().trim().min(10, "Ihre Nachricht sollte mindestens 10 Zeichen enthalten."),
  privacy: z.literal(true, {
    error: "Bitte stimmen Sie der Datenschutzerklärung zu.",
  }),
  // Honeypot field: bots tend to fill every input, humans never see it.
  company_website: z.string().max(0).optional(),
});

export type ContactFormValues = z.infer<typeof contactSchema>;
