import type { Metadata } from "next";
import Image from "next/image";
import { Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { PageHeader } from "@/components/sections/PageHeader";
import { CTASection } from "@/components/sections/CTASection";
import { SERVICES } from "@/data/services";

export const metadata: Metadata = {
  title: "Leistungen",
  description:
    "Softwareentwicklung, Cloud Solutions, Cyber Security, KI & Automatisierung und IT Consulting – die fünf Leistungsbereiche von Nexora Systems.",
};

export default function LeistungenPage() {
  return (
    <>
      <PageHeader
        eyebrow="Leistungen"
        title="Ein System aus fünf Leistungsbereichen."
        description="Jeder Bereich lässt sich einzeln beauftragen oder als Gesamtsystem kombinieren – abgestimmt auf Ihre bestehende Infrastruktur und Ihre Ziele."
      />

      {SERVICES.map((service, index) => {
        const isEven = index % 2 === 1;
        return (
          <section
            key={service.slug}
            id={service.slug}
            className="scroll-mt-24 border-b border-border-soft bg-bg-deep py-20 sm:py-24"
          >
            <Container>
              <div
                className={`grid grid-cols-1 items-center gap-12 lg:grid-cols-2 ${
                  isEven ? "lg:[&>*:first-child]:order-2" : ""
                }`}
              >
                <Reveal>
                  <div className="relative overflow-hidden rounded-lg border border-border-soft shadow-panel">
                    <Image
                      src={service.image}
                      alt={`${service.name} bei Nexora Systems`}
                      width={1536}
                      height={1024}
                      sizes="(min-width: 1024px) 46vw, 100vw"
                      className="h-auto w-full"
                    />
                  </div>
                </Reveal>

                <Reveal delay={0.1}>
                  <SectionLabel>Leistung {String(index + 1).padStart(2, "0")}</SectionLabel>
                  <div className="mt-4 flex items-center gap-3">
                    <service.icon aria-hidden className="size-8 text-accent" />
                    <h2 className="font-heading text-2xl font-semibold text-paper sm:text-3xl">
                      {service.name}
                    </h2>
                  </div>
                  <p className="mt-5 text-lg text-paper-muted">{service.description}</p>

                  <ul className="mt-6 space-y-3">
                    {service.benefits.map((benefit) => (
                      <li key={benefit} className="flex items-start gap-3 text-sm text-paper">
                        <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-success" />
                        {benefit}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {service.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-border-soft px-3 py-1 font-mono text-xs text-paper-muted"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-8">
                    <Button href="/kontakt" variant="secondary">
                      {service.name} anfragen
                    </Button>
                  </div>
                </Reveal>
              </div>
            </Container>
          </section>
        );
      })}

      <CTASection
        title="Welche Leistung passt zu Ihrem Vorhaben?"
        description="Wir sprechen mit Ihnen über Ihre bestehende Systemlandschaft und empfehlen einen realistischen nächsten Schritt."
      />
    </>
  );
}
