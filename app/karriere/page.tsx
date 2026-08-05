import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, MapPin, Clock3 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/motion/Reveal";
import { PageHeader } from "@/components/sections/PageHeader";
import { CTASection } from "@/components/sections/CTASection";
import { JOBS, BENEFITS } from "@/data/jobs";

export const metadata: Metadata = {
  title: "Karriere",
  description:
    "Offene Stellen bei Nexora Systems in Mannheim: Softwareentwicklung, Cloud, Cyber Security, DevOps und Design.",
};

export default function KarrierePage() {
  return (
    <>
      <PageHeader
        eyebrow="Karriere"
        title="Arbeiten an Systemen, die etwas bewegen."
        description="Wir suchen Menschen, die technische Verantwortung übernehmen wollen – in einem Team, das kurze Wege und klare Meinungen schätzt."
      />

      <section className="border-b border-border-soft bg-bg-deep py-24">
        <Container>
          <Reveal>
            <SectionLabel>Benefits</SectionLabel>
            <h2 className="mt-4 max-w-2xl font-heading text-3xl font-semibold text-paper sm:text-4xl">
              Was wir bieten.
            </h2>
          </Reveal>
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {BENEFITS.map((benefit, index) => (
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
            <SectionLabel>Offene Stellen</SectionLabel>
            <h2 className="mt-4 max-w-2xl font-heading text-3xl font-semibold text-paper sm:text-4xl">
              Aktuell gesucht.
            </h2>
          </Reveal>
          <div className="mt-12 divide-y divide-border-soft border-y border-border-soft">
            {JOBS.map((job, index) => (
              <Reveal key={job.slug} delay={index * 0.04}>
                <Link
                  href={`/karriere/${job.slug}`}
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
                    Details
                    <ArrowUpRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <CTASection
        title="Keine passende Stelle dabei?"
        description="Initiativbewerbungen lesen wir genauso aufmerksam – schreiben Sie uns einfach."
      />
    </>
  );
}
