import { NextResponse } from "next/server";
import { getContactSchema } from "@/lib/validations";
import { getDictionary } from "@/dictionaries";

// Field-level messages here are only surfaced in the JSON error payload for
// debugging; the client always shows its own localized error/success state
// (see components/forms/ContactForm.tsx), so a fixed locale is fine here.
const contactSchema = getContactSchema(getDictionary("en"));

// Demo-Implementierung: validiert und protokolliert eingehende Anfragen.
// Für den produktiven Einsatz muss hier ein echter Versanddienst (z. B.
// Resend, Postmark oder SMTP) angebunden werden – siehe README.md,
// Abschnitt "Formular-Konfiguration" und die Launch-Checkliste.
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Ungültige Anfrage." }, { status: 400 });
  }

  const result = contactSchema.safeParse(body);
  if (!result.success) {
    return NextResponse.json(
      { error: "Validierung fehlgeschlagen.", issues: result.error.issues },
      { status: 422 }
    );
  }

  // Honeypot: Bots füllen dieses Feld aus, Menschen sehen es nie.
  if (result.data.company_website) {
    return NextResponse.json({ success: true });
  }

  const { name, company, email, phone, subject, message } = result.data;

  // TODO(launch): An echten Versanddienst anbinden, z. B.:
  // await resend.emails.send({ to: CONTACT.email, subject, text: message, ... })
  console.info("[contact] Neue Kontaktanfrage empfangen", {
    name,
    company,
    email,
    phone,
    subject,
    messageLength: message.length,
    receivedAt: new Date().toISOString(),
  });

  return NextResponse.json({ success: true });
}
