import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveal } from "@/components/motion/Reveal";
import type { Dictionary } from "@/types/dictionary";

export function BrandStatement({ dict }: { dict: Dictionary }) {
  return (
    <section className="border-y border-border-soft bg-bg-base py-24 sm:py-28">
      <Container className="max-w-4xl">
        <Reveal>
          <SectionLabel>{dict.brandStatement.eyebrow}</SectionLabel>
          <h2 className="mt-5 font-heading text-3xl font-semibold leading-tight text-paper sm:text-4xl">
            {dict.brandStatement.title}
          </h2>
          <div className="mt-6 space-y-5 text-lg leading-relaxed text-paper-muted">
            {dict.brandStatement.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
