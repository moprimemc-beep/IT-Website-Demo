import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/motion/Reveal";
import { PageHeader } from "@/components/sections/PageHeader";
import { StatsSection } from "@/components/sections/StatsSection";
import { CTASection } from "@/components/sections/CTASection";
import { getValues } from "@/data/values";
import { getTeam } from "@/data/team";
import { getCertifications } from "@/data/stats";
import { getDictionary } from "@/dictionaries";
import { SITE } from "@/lib/constants";
import { getAlternates, resolveLocale } from "@/lib/i18n";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = resolveLocale((await params).lang);
  const dict = getDictionary(lang);
  return {
    title: dict.pages.ueberUns.metaTitle,
    description: dict.pages.ueberUns.metaDescription,
    alternates: getAlternates("/ueber-uns", SITE.url),
  };
}

export default async function UeberUnsPage({ params }: Props) {
  const lang = resolveLocale((await params).lang);
  const dict = getDictionary(lang);
  const values = getValues(lang);
  const team = getTeam(lang);
  const certifications = getCertifications(lang);
  const t = dict.pages.ueberUns;

  const description = t.description
    .replace("{siteName}", SITE.name)
    .replace("{foundingYear}", String(SITE.foundingYear))
    .replace("{employees}", SITE.employees);

  return (
    <>
      <PageHeader eyebrow={t.eyebrow} title={t.title} description={description} />

      <section className="border-b border-border-soft bg-bg-deep py-24">
        <Container className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          <Reveal>
            <SectionLabel>{t.chapter01Label}</SectionLabel>
            <h2 className="mt-4 font-heading text-2xl font-semibold text-paper sm:text-3xl">
              {t.missionHeading}
            </h2>
            <p className="mt-4 text-paper-muted">{t.missionText}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <SectionLabel>{t.chapter02Label}</SectionLabel>
            <h2 className="mt-4 font-heading text-2xl font-semibold text-paper sm:text-3xl">
              {t.visionHeading}
            </h2>
            <p className="mt-4 text-paper-muted">{t.visionText}</p>
          </Reveal>
        </Container>
      </section>

      <section className="border-b border-border-soft bg-bg-base py-24">
        <Container>
          <Reveal>
            <SectionLabel>{t.chapter03Label}</SectionLabel>
            <h2 className="mt-4 max-w-2xl font-heading text-3xl font-semibold text-paper sm:text-4xl">
              {t.valuesTitle}
            </h2>
          </Reveal>
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((value, index) => (
              <Reveal key={value.name} delay={index * 0.06}>
                <Card className="h-full">
                  <value.icon aria-hidden className="size-7 text-accent" />
                  <h3 className="mt-4 font-heading text-lg font-semibold text-paper">
                    {value.name}
                  </h3>
                  <p className="mt-2 text-sm text-paper-muted">{value.description}</p>
                </Card>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <StatsSection lang={lang} dict={dict} />

      <section className="border-b border-border-soft bg-bg-deep py-24">
        <Container>
          <Reveal>
            <SectionLabel>{t.chapter04Label}</SectionLabel>
            <h2 className="mt-4 max-w-2xl font-heading text-3xl font-semibold text-paper sm:text-4xl">
              {t.teamTitle}
            </h2>
          </Reveal>
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((member, index) => (
              <Reveal key={member.name} delay={index * 0.05}>
                <Card className="h-full">
                  <div className="flex size-12 items-center justify-center rounded-full bg-primary/15 font-heading text-sm font-semibold text-accent">
                    {member.initials}
                  </div>
                  <h3 className="mt-4 font-heading text-lg font-semibold text-paper">
                    {member.name}
                  </h3>
                  <p className="text-sm text-accent">{member.role}</p>
                  <p className="mt-2 text-sm text-paper-muted">{member.bio}</p>
                </Card>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-b border-border-soft bg-bg-base py-24">
        <Container className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <div className="relative overflow-hidden rounded-lg border border-border-soft shadow-panel">
              <Image
                src="/images/hq-building.png"
                alt={t.locationHeading}
                width={1536}
                height={1024}
                sizes="(min-width: 1024px) 46vw, 100vw"
                className="h-auto w-full"
              />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <SectionLabel>{t.chapter05Label}</SectionLabel>
            <h2 className="mt-4 font-heading text-2xl font-semibold text-paper sm:text-3xl">
              {t.locationHeading}
            </h2>
            <p className="mt-4 text-paper-muted">{t.locationText}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              {certifications.map((cert) => (
                <span
                  key={cert.name}
                  className="rounded-full border border-border-soft px-3 py-1.5 font-mono text-xs text-paper-muted"
                  title={cert.description}
                >
                  {cert.name}
                </span>
              ))}
            </div>
          </Reveal>
        </Container>
      </section>

      <CTASection lang={lang} dict={dict} title={t.ctaTitle} description={t.ctaDescription} />
    </>
  );
}
