import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveal } from "@/components/motion/Reveal";

export function PageHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="grain-grid relative overflow-hidden border-b border-border-soft bg-bg-deep pt-36 pb-20 sm:pt-44 sm:pb-24">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-96 w-[42rem] -translate-x-1/2 rounded-full bg-primary/20 blur-3xl"
      />
      <Container className="relative">
        <Reveal>
          <SectionLabel>{eyebrow}</SectionLabel>
          <h1 className="mt-5 max-w-3xl font-heading text-4xl font-semibold leading-[1.1] tracking-tight text-paper sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          {description ? (
            <p className="mt-6 max-w-2xl text-lg text-paper-muted">{description}</p>
          ) : null}
        </Reveal>
      </Container>
    </div>
  );
}
