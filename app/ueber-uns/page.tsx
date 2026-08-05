import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/motion/Reveal";
import { PageHeader } from "@/components/sections/PageHeader";
import { StatsSection } from "@/components/sections/StatsSection";
import { CTASection } from "@/components/sections/CTASection";
import { VALUES } from "@/data/values";
import { TEAM } from "@/data/team";
import { CERTIFICATIONS } from "@/data/stats";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Über uns",
  description:
    "Nexora Systems GmbH – gegründet 2022 in Mannheim. Mission, Vision, Werte und das Team hinter unseren IT-Projekten.",
};

export default function UeberUnsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Über uns"
        title="Menschen hinter dem System."
        description={`${SITE.name} wurde ${SITE.foundingYear} in Mannheim gegründet und ist seitdem auf ${SITE.employees} Mitarbeiter:innen gewachsen.`}
      />

      <section className="border-b border-border-soft bg-bg-deep py-24">
        <Container className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          <Reveal>
            <SectionLabel>Kapitel 01</SectionLabel>
            <h2 className="mt-4 font-heading text-2xl font-semibold text-paper sm:text-3xl">
              Mission
            </h2>
            <p className="mt-4 text-paper-muted">
              Wir helfen Unternehmen dabei, ihre digitale Zukunft sicher, effizient und
              nachhaltig zu gestalten.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <SectionLabel>Kapitel 02</SectionLabel>
            <h2 className="mt-4 font-heading text-2xl font-semibold text-paper sm:text-3xl">
              Vision
            </h2>
            <p className="mt-4 text-paper-muted">
              Bis 2035 einer der führenden Anbieter für intelligente Unternehmenssoftware,
              Cloud-Lösungen und Cybersecurity in Europa zu werden.
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="border-b border-border-soft bg-bg-base py-24">
        <Container>
          <Reveal>
            <SectionLabel>Kapitel 03 · Werte</SectionLabel>
            <h2 className="mt-4 max-w-2xl font-heading text-3xl font-semibold text-paper sm:text-4xl">
              Wie wir arbeiten.
            </h2>
          </Reveal>
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {VALUES.map((value, index) => (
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

      <StatsSection />

      <section className="border-b border-border-soft bg-bg-deep py-24">
        <Container>
          <Reveal>
            <SectionLabel>Kapitel 04 · Team</SectionLabel>
            <h2 className="mt-4 max-w-2xl font-heading text-3xl font-semibold text-paper sm:text-4xl">
              Wer dahintersteht.
            </h2>
          </Reveal>
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {TEAM.map((member, index) => (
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
                alt="Nexora Systems Firmenstandort in Mannheim bei Nacht"
                width={1536}
                height={1024}
                sizes="(min-width: 1024px) 46vw, 100vw"
                className="h-auto w-full"
              />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <SectionLabel>Kapitel 05 · Standort</SectionLabel>
            <h2 className="mt-4 font-heading text-2xl font-semibold text-paper sm:text-3xl">
              Zu Hause in Mannheim.
            </h2>
            <p className="mt-4 text-paper-muted">
              Unser Hauptsitz befindet sich im Innovationspark Mannheim. Von dort aus betreuen
              wir Kund:innen deutschlandweit und in weiteren europäischen Ländern – viele
              Projekte laufen dabei standortübergreifend und remote.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {CERTIFICATIONS.map((cert) => (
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

      <CTASection
        title="Lust, Teil des Teams zu werden?"
        description="Wir suchen laufend nach Menschen, die Systeme lieber verstehen als nur bedienen."
      />
    </>
  );
}
