import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, MapPin, Clock3 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/motion/Reveal";
import { PageHeader } from "@/components/sections/PageHeader";
import { CTASection } from "@/components/sections/CTASection";
import { getJobs, getBenefits } from "@/data/jobs";
import { getDictionary } from "@/dictionaries";
import { localizeHref, getAlternates, resolveLocale } from "@/lib/i18n";
import { SITE } from "@/lib/constants";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = resolveLocale((await params).lang);
  const dict = getDictionary(lang);
  return {
    title: dict.pages.karriere.metaTitle,
    description: dict.pages.karriere.metaDescription,
    alternates: getAlternates("/karriere", SITE.url),
  };
}

export default async function KarrierePage({ params }: Props) {
  const lang = resolveLocale((await params).lang);
  const dict = getDictionary(lang);
  const jobs = getJobs(lang);
  const benefits = getBenefits(lang);
  const t = dict.pages.karriere;

  return (
    <>
      <PageHeader eyebrow={t.eyebrow} title={t.title} description={t.description} />

      <section className="border-b border-border-soft bg-bg-deep py-24">
        <Container>
          <Reveal>
            <SectionLabel>{t.benefitsEyebrow}</SectionLabel>
            <h2 className="mt-4 max-w-2xl font-heading text-3xl font-semibold text-paper sm:text-4xl">
              {t.benefitsTitle}
            </h2>
          </Reveal>
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((benefit, index) => (
              <Reveal key={benefit.name} delay={index * 0.06}>
                <Card className="h-full">
                  <benefit.icon aria-hidden className="size-7 text-accent" />
                  <h3 className="mt-4 font-heading text-lg font-semibold text-paper">
                    {benefit.name}
                  </h3>
                  <p className="mt-2 text-sm text-paper-muted">{benefit.description}</p>
                </Card>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-bg-base py-24">
        <Container>
          <Reveal>
            <SectionLabel>{t.openPositionsEyebrow}</SectionLabel>
            <h2 className="mt-4 max-w-2xl font-heading text-3xl font-semibold text-paper sm:text-4xl">
              {t.openPositionsTitle}
            </h2>
          </Reveal>
          <div className="mt-12 divide-y divide-border-soft border-y border-border-soft">
            {jobs.map((job, index) => (
              <Reveal key={job.slug} delay={index * 0.04}>
                <Link
                  href={localizeHref(lang, `/karriere/${job.slug}`)}
                  className="group flex flex-col gap-3 py-6 transition-colors hover:bg-white/[0.02] sm:flex-row sm:items-center sm:justify-between sm:px-4"
                >
                  <div>
                    <h3 className="font-heading text-lg font-semibold text-paper group-hover:text-accent">
                      {job.title}
                    </h3>
                    <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-paper-muted">
                      <span>{job.department}</span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin aria-hidden className="size-3.5" /> {job.location}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock3 aria-hidden className="size-3.5" /> {job.type}
                      </span>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-sm font-medium text-paper">
                    {t.detailsLabel}
                    <ArrowUpRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <CTASection lang={lang} dict={dict} title={t.ctaTitle} description={t.ctaDescription} />
    </>
  );
}
