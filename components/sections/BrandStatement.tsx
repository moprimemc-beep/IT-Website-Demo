import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveal } from "@/components/motion/Reveal";

export function BrandStatement() {
  return (
    <section className="border-y border-border-soft bg-bg-base py-24 sm:py-28">
      <Container className="max-w-4xl">
        <Reveal>
          <SectionLabel>Wofür wir stehen</SectionLabel>
          <h2 className="mt-5 font-heading text-3xl font-semibold leading-tight text-paper sm:text-4xl">
            Nicht komplizierter. Sondern klarer.
          </h2>
          <div className="mt-6 space-y-5 text-lg leading-relaxed text-paper-muted">
            <p>
              Nexora Systems entwickelt Softwarelösungen, Cloud-Infrastrukturen und
              Cybersecurity-Konzepte für Unternehmen jeder Größe. Wir begleiten unsere
              Kund:innen von der ersten Beratung bis zur langfristigen Betreuung.
            </p>
            <p>
              Dabei geht es uns nicht darum, möglichst viel Technologie einzusetzen –
              sondern die richtige. Gute IT-Systeme sollen im Hintergrund funktionieren,
              nicht im Vordergrund stehen.
            </p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
