import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { SITE, PRIMARY_CTA, SECONDARY_CTA } from "@/lib/constants";

export function Hero() {
  return (
    <section className="grain-grid relative overflow-hidden bg-bg-deep pt-40 pb-24 sm:pt-48 sm:pb-32">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-1/3 left-1/2 h-[42rem] w-[42rem] -translate-x-1/2 rounded-full bg-primary/25 blur-[120px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-0 right-0 h-96 w-96 rounded-full bg-accent/10 blur-[100px]"
      />
      <Container className="relative grid grid-cols-1 items-center gap-16 lg:grid-cols-[1.05fr_1fr]">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-paper-muted">
            {SITE.shortName} · {SITE.industry} · Mannheim
          </p>
          <h1 className="mt-6 font-heading text-4xl font-semibold leading-[1.08] tracking-tight text-paper sm:text-5xl lg:text-6xl">
            Zukunftssichere IT-Lösungen für moderne Unternehmen.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-paper-muted">
            Von Cloud über Cybersecurity bis KI entwickeln wir digitale Lösungen, die
            Unternehmen effizienter, sicherer und erfolgreicher machen.
          </p>
          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <Button href={PRIMARY_CTA.href} size="lg">
              {PRIMARY_CTA.label}
            </Button>
            <Button href={SECONDARY_CTA.href} variant="secondary" size="lg">
              {SECONDARY_CTA.label}
            </Button>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="relative">
            <div
              aria-hidden
              className="absolute -inset-6 rounded-xl bg-gradient-to-br from-primary/30 via-transparent to-accent/20 blur-2xl"
            />
            <div className="relative overflow-hidden rounded-lg border border-border-strong shadow-panel">
              <Image
                src="/images/hero-laptop-services.png"
                alt="Laptop mit Übersicht der Nexora-Leistungsbereiche: Softwareentwicklung, Cloud, Cybersecurity, Data Management, Automatisierung und IT Consulting"
                width={1536}
                height={1024}
                priority
                sizes="(min-width: 1024px) 46vw, 100vw"
                className="h-auto w-full"
              />
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
