import type { Metadata } from "next";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Accordion } from "@/components/ui/Accordion";
import { Reveal } from "@/components/motion/Reveal";
import { PageHeader } from "@/components/sections/PageHeader";
import { ContactForm } from "@/components/forms/ContactForm";
import { CONTACT, SITE } from "@/lib/constants";
import { getFaq } from "@/data/faq";
import { getDictionary } from "@/dictionaries";
import { getAlternates, resolveLocale } from "@/lib/i18n";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = resolveLocale((await params).lang);
  const dict = getDictionary(lang);
  return {
    title: dict.pages.kontakt.metaTitle,
    description: dict.pages.kontakt.metaDescription,
    alternates: getAlternates("/kontakt", SITE.url),
  };
}

export default async function KontaktPage({ params }: Props) {
  const lang = resolveLocale((await params).lang);
  const dict = getDictionary(lang);
  const faq = getFaq(lang);
  const t = dict.pages.kontakt;
  const mapsQuery = encodeURIComponent(
    `${CONTACT.address.line1}, ${CONTACT.address.line2}, ${CONTACT.address.line3}`
  );

  return (
    <>
      <PageHeader eyebrow={t.eyebrow} title={t.title} description={t.description} />

      <section className="bg-bg-deep py-24">
        <Container className="grid grid-cols-1 gap-16 lg:grid-cols-[1fr_1.3fr]">
          <Reveal>
            <div className="space-y-8">
              <div>
                <SectionLabel>{t.addressLabel}</SectionLabel>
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
                <SectionLabel>{t.phoneLabel}</SectionLabel>
                <a
                  href={CONTACT.phoneHref}
                  className="mt-3 flex items-center gap-3 text-paper hover:text-accent"
                >
                  <Phone aria-hidden className="size-5 text-accent" />
                  {CONTACT.phone}
                </a>
              </div>

              <div>
                <SectionLabel>{t.emailLabel}</SectionLabel>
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
                  {CONTACT.support} {t.supportSuffix}
                </a>
              </div>

              <div>
                <SectionLabel>{t.hoursLabel}</SectionLabel>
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
                {t.mapsLink}
                <MapPin aria-hidden className="size-4" />
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-lg border border-border-soft bg-surface/40 p-6 sm:p-8">
              <ContactForm lang={lang} dict={dict} />
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="border-t border-border-soft bg-bg-base py-24">
        <Container className="max-w-3xl">
          <Reveal>
            <SectionLabel>{t.faqEyebrow}</SectionLabel>
            <h2 className="mt-4 font-heading text-3xl font-semibold text-paper sm:text-4xl">
              {t.faqTitle}
            </h2>
          </Reveal>
          <div className="mt-10">
            <Accordion items={faq} />
          </div>
        </Container>
      </section>
    </>
  );
}
