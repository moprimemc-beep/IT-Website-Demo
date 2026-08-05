import type { Metadata } from "next";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Accordion } from "@/components/ui/Accordion";
import { Reveal } from "@/components/motion/Reveal";
import { PageHeader } from "@/components/sections/PageHeader";
import { ContactForm } from "@/components/forms/ContactForm";
import { CONTACT } from "@/lib/constants";
import { FAQ } from "@/data/faq";

export const metadata: Metadata = {
  title: "Kontakt",
  description:
    "Kontaktieren Sie Nexora Systems in Mannheim – per Telefon, E-Mail oder über unser Kontaktformular.",
};

export default function KontaktPage() {
  const mapsQuery = encodeURIComponent(
    `${CONTACT.address.line1}, ${CONTACT.address.line2}, ${CONTACT.address.line3}`
  );

  return (
    <>
      <PageHeader
        eyebrow="Kontakt"
        title="Lassen Sie uns über Ihr System sprechen."
        description="Ob konkretes Projekt oder erste Idee – schreiben Sie uns, wir melden uns innerhalb weniger Werktage zurück."
      />

      <section className="bg-bg-deep py-24">
        <Container className="grid grid-cols-1 gap-16 lg:grid-cols-[1fr_1.3fr]">
          <Reveal>
            <div className="space-y-8">
              <div>
                <SectionLabel>Adresse</SectionLabel>
                <div className="mt-3 flex items-start gap-3 text-paper">
                  <MapPin aria-hidden className="mt-0.5 size-5 shrink-0 text-accent" />
                  <address className="not-italic text-paper-muted">
                    {CONTACT.address.line1}
                    <br />
                    {CONTACT.address.line2}
                    <br />
                    {CONTACT.address.line3}, {CONTACT.address.country}
                  </address>
                </div>
              </div>

              <div>
                <SectionLabel>Telefon</SectionLabel>
                <a
                  href={CONTACT.phoneHref}
                  className="mt-3 flex items-center gap-3 text-paper hover:text-accent"
                >
                  <Phone aria-hidden className="size-5 text-accent" />
                  {CONTACT.phone}
                </a>
              </div>

              <div>
                <SectionLabel>E-Mail</SectionLabel>
                <a
                  href={CONTACT.emailHref}
                  className="mt-3 flex items-center gap-3 text-paper hover:text-accent"
                >
                  <Mail aria-hidden className="size-5 text-accent" />
                  {CONTACT.email}
                </a>
                <a
                  href={CONTACT.supportHref}
                  className="mt-2 flex items-center gap-3 pl-8 text-sm text-paper-muted hover:text-accent"
                >
                  {CONTACT.support} (Support)
                </a>
              </div>

              <div>
                <SectionLabel>Öffnungszeiten</SectionLabel>
                <div className="mt-3 flex items-center gap-3 text-paper-muted">
                  <Clock aria-hidden className="size-5 text-accent" />
                  {CONTACT.hours}
                </div>
              </div>

              <a
                href={`https://www.google.com/maps/search/?api=1&query=${mapsQuery}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-md border border-border-soft bg-surface/50 px-5 py-4 text-sm text-paper-muted transition-colors hover:border-accent/50 hover:text-paper"
              >
                Standort in Google Maps öffnen
                <MapPin aria-hidden className="size-4" />
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-lg border border-border-soft bg-surface/40 p-6 sm:p-8">
              <ContactForm />
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="border-t border-border-soft bg-bg-base py-24">
        <Container className="max-w-3xl">
          <Reveal>
            <SectionLabel>Häufige Fragen</SectionLabel>
            <h2 className="mt-4 font-heading text-3xl font-semibold text-paper sm:text-4xl">
              Bevor Sie schreiben.
            </h2>
          </Reveal>
          <div className="mt-10">
            <Accordion items={FAQ} />
          </div>
        </Container>
      </section>
    </>
  );
}
