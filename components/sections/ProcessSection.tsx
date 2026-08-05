import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveal } from "@/components/motion/Reveal";
import { PROCESS_STEPS } from "@/data/process";

export function ProcessSection() {
  return (
    <section className="bg-bg-deep py-24 sm:py-28">
      <Container>
        <Reveal>
          <SectionLabel>So arbeiten wir</SectionLabel>
          <h2 className="mt-4 max-w-2xl font-heading text-3xl font-semibold text-paper sm:text-4xl">
            Vom ersten Schritt zum klaren System.
          </h2>
        </Reveal>

        <div className="relative mt-14 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
          <div
            aria-hidden
            className="absolute top-6 left-0 right-0 hidden h-px bg-border-strong lg:block"
          />
          {PROCESS_STEPS.map((step, index) => (
            <Reveal key={step.number} delay={index * 0.08}>
              <div className="relative">
                <div className="relative z-10 flex size-12 items-center justify-center rounded-full border border-border-strong bg-bg-deep font-mono text-sm text-accent">
                  {step.number}
                </div>
                <h3 className="mt-5 font-heading text-lg font-semibold text-paper">{step.title}</h3>
                <p className="mt-2 text-sm text-paper-muted">{step.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
