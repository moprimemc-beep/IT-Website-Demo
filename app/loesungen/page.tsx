import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/motion/Reveal";
import { PageHeader } from "@/components/sections/PageHeader";
import { CTASection } from "@/components/sections/CTASection";
import { SERVICES } from "@/data/services";
import { INDUSTRIES } from "@/data/industries";

export const metadata: Metadata = {
  title: "Lösungen",
  description:
    "Lösungen von Nexora Systems für Mittelstand, Industrie, Gesundheitswesen, Logistik, Start-ups und öffentliche Einrichtungen.",
};

export default function LoesungenPage() {
  return (
    <>
      <PageHeader
        eyebrow="Lösungen"
        title="Für Teams, die verlässliche Systeme brauchen."
        description="Ob Cloud-Infrastruktur, Sicherheitskonzept oder individuelle Software: Wir bringen Lösungsbereiche zusammen, statt Einzelprojekte isoliert zu betrachten."
      />

      <section className="border-b border-border-soft bg-bg-deep py-24">
        <Container>
          <Reveal>
            <SectionLabel>Lösungsbereiche</SectionLabel>
            <h2 className="mt-4 max-w-2xl font-heading text-3xl font-semibold text-paper sm:text-4xl">
              Fünf Bereiche, ein System.
            </h2>
          </Reveal>
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {SERVICES.map((service, index) => (
              <Reveal key={service.slug} delay={index * 0.06}>
                <Link
                  href={`/leistungen#${service.slug}`}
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
            <SectionLabel>Branchen</SectionLabel>
            <h2 className="mt-4 max-w-2xl font-heading text-3xl font-semibold text-paper sm:text-4xl">
              Wo Nexora Systems zu Hause ist.
            </h2>
            <p className="mt-4 max-w-2xl text-paper-muted">
              Unsere Projekte unterscheiden sich stark – die Branchen, in denen wir am häufigsten
              arbeiten, haben sich über die letzten Jahre herauskristallisiert.
            </p>
          </Reveal>
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {INDUSTRIES.map((industry, index) => (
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

      <CTASection
        title="Passt Ihre Branche nicht genau dazu?"
        description="Kein Problem – sprechen Sie uns an. Wir sagen ehrlich, ob und wie wir unterstützen können."
      />
    </>
  );
}
