import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, MapPin, Clock3, Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { CTASection } from "@/components/sections/CTASection";
import { getJobs } from "@/data/jobs";
import { getDictionary } from "@/dictionaries";
import { CONTACT, SITE } from "@/lib/constants";
import { localizeHref, getAlternates, resolveLocale } from "@/lib/i18n";

type Props = {
  params: Promise<{ lang: string; slug: string }>;
};

export function generateStaticParams() {
  return getJobs("en").map((job) => ({ slug: job.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang: rawLang, slug } = await params;
  const lang = resolveLocale(rawLang);
  const job = getJobs(lang).find((j) => j.slug === slug);
  if (!job) return {};
  return {
    title: job.title,
    description: job.description,
    alternates: getAlternates(`/karriere/${slug}`, SITE.url),
  };
}

export default async function JobPage({ params }: Props) {
  const { lang: rawLang, slug } = await params;
  const lang = resolveLocale(rawLang);
  const dict = getDictionary(lang);
  const job = getJobs(lang).find((j) => j.slug === slug);
  if (!job) notFound();
  const t = dict.pages.karriere.jobDetail;

  const mailtoHref = `${CONTACT.emailHref}?subject=${encodeURIComponent(
    `${t.applicationSubject}: ${job.title}`
  )}`;

  return (
    <>
      <div className="grain-grid relative overflow-hidden border-b border-border-soft bg-bg-deep pt-36 pb-20 sm:pt-44 sm:pb-24">
        <Container className="relative">
          <Reveal>
            <div>
              <Link
                href={localizeHref(lang, "/karriere")}
                className="inline-flex items-center gap-1.5 text-sm text-paper-muted hover:text-paper"
              >
                <ArrowLeft aria-hidden className="size-4" />
                {t.backLink}
              </Link>
            </div>
            <SectionLabel className="mt-6">{job.department}</SectionLabel>
            <h1 className="mt-4 max-w-3xl font-heading text-4xl font-semibold leading-tight text-paper sm:text-5xl">
              {job.title}
            </h1>
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-paper-muted">
              <span className="inline-flex items-center gap-1.5">
                <MapPin aria-hidden className="size-4" /> {job.location}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock3 aria-hidden className="size-4" /> {job.type}
              </span>
            </div>
          </Reveal>
        </Container>
      </div>

      <section className="bg-bg-deep py-20">
        <Container className="max-w-3xl">
          <Reveal>
            <p className="text-lg text-paper-muted">{job.description}</p>

            <h2 className="mt-10 font-heading text-xl font-semibold text-paper">
              {t.requirementsHeading}
            </h2>
            <ul className="mt-4 space-y-3">
              {job.requirements.map((req) => (
                <li key={req} className="flex items-start gap-3 text-paper-muted">
                  <Check aria-hidden className="mt-1 size-4 shrink-0 text-success" />
                  {req}
                </li>
              ))}
            </ul>

            <div className="mt-10 rounded-lg border border-border-soft bg-surface/60 p-6">
              <h3 className="font-heading text-lg font-semibold text-paper">{t.interestedHeading}</h3>
              <p className="mt-2 text-sm text-paper-muted">{t.interestedText}</p>
              <div className="mt-5">
                <Button href={mailtoHref}>{t.applyButton}</Button>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <CTASection lang={lang} dict={dict} title={t.ctaTitle} description={t.ctaDescription} />
    </>
  );
}
