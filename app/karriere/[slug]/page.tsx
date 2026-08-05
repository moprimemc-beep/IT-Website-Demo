import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, MapPin, Clock3, Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { CTASection } from "@/components/sections/CTASection";
import { JOBS } from "@/data/jobs";
import { CONTACT } from "@/lib/constants";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return JOBS.map((job) => ({ slug: job.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const job = JOBS.find((j) => j.slug === slug);
  if (!job) return {};
  return {
    title: job.title,
    description: job.description,
  };
}

export default async function JobPage({ params }: Props) {
  const { slug } = await params;
  const job = JOBS.find((j) => j.slug === slug);
  if (!job) notFound();

  const mailtoHref = `${CONTACT.emailHref}?subject=${encodeURIComponent(
    `Bewerbung: ${job.title}`
  )}`;

  return (
    <>
      <div className="grain-grid relative overflow-hidden border-b border-border-soft bg-bg-deep pt-36 pb-20 sm:pt-44 sm:pb-24">
        <Container className="relative">
          <Reveal>
            <div>
              <Link
                href="/karriere"
                className="inline-flex items-center gap-1.5 text-sm text-paper-muted hover:text-paper"
              >
                <ArrowLeft aria-hidden className="size-4" />
                Zurück zu allen Stellen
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
              Das bringst du mit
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
              <h3 className="font-heading text-lg font-semibold text-paper">Interesse?</h3>
              <p className="mt-2 text-sm text-paper-muted">
                Schicken Sie uns Ihre Bewerbung mit ein paar Sätzen zu sich und Ihrem
                bisherigen Werdegang direkt per E-Mail.
              </p>
              <div className="mt-5">
                <Button href={mailtoHref}>Jetzt bewerben</Button>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <CTASection
        title="Nicht die richtige Stelle?"
        description="Wir freuen uns auch über Initiativbewerbungen für zukünftige Positionen."
      />
    </>
  );
}
