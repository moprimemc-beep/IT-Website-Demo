import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/motion/Reveal";
import { PageHeader } from "@/components/sections/PageHeader";
import { CTASection } from "@/components/sections/CTASection";
import { getServices } from "@/data/services";
import { getIndustries } from "@/data/industries";
import { getDictionary } from "@/dictionaries";
import { localizeHref, getAlternates, resolveLocale } from "@/lib/i18n";
import { SITE } from "@/lib/constants";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = resolveLocale((await params).lang);
  const dict = getDictionary(lang);
  return {
    title: dict.pages.loesungen.metaTitle,
    description: dict.pages.loesungen.metaDescription,
    alternates: getAlternates("/loesungen", SITE.url),
  };
}

export default async function LoesungenPage({ params }: Props) {
  const lang = resolveLocale((await params).lang);
  const dict = getDictionary(lang);
  const services = getServices(lang);
  const industries = getIndustries(lang);
  const t = dict.pages.loesungen;

  return (
    <>
      <PageHeader eyebrow={t.eyebrow} title={t.title} description={t.description} />

      <section className="border-b border-border-soft bg-bg-deep py-24">
        <Container>
          <Reveal>
            <SectionLabel>{t.areasEyebrow}</SectionLabel>
            <h2 className="mt-4 max-w-2xl font-heading text-3xl font-semibold text-paper sm:text-4xl">
              {t.areasTitle}
            </h2>
          </Reveal>
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {services.map((service, index) => (
              <Reveal key={service.slug} delay={index * 0.06}>
                <Link
                  href={localizeHref(lang, `/leistungen#${service.slug}`)}
                  className="group flex h-full flex-col rounded-lg border border-border-soft bg-surface/50 p-6 transition-colors hover:border-accent/50"
                >
                  <service.icon aria-hidden className="size-7 text-accent" />
                  <h3 className="mt-4 font-heading text-base font-semibold text-paper">
                    {service.name}
                  </h3>
                  <p className="mt-2 text-sm text-paper-muted">{service.shortDescription}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-b border-border-soft bg-bg-base py-24">
        <Container>
          <Reveal>
            <SectionLabel>{t.industriesEyebrow}</SectionLabel>
            <h2 className="mt-4 max-w-2xl font-heading text-3xl font-semibold text-paper sm:text-4xl">
              {t.industriesTitle}
            </h2>
            <p className="mt-4 max-w-2xl text-paper-muted">{t.industriesIntro}</p>
          </Reveal>
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((industry, index) => (
              <Reveal key={industry.name} delay={index * 0.06}>
                <Card className="h-full">
                  <h3 className="font-heading text-lg font-semibold text-paper">{industry.name}</h3>
                  <p className="mt-2 text-sm text-paper-muted">{industry.description}</p>
                </Card>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <CTASection lang={lang} dict={dict} title={t.ctaTitle} description={t.ctaDescription} />
    </>
  );
}
