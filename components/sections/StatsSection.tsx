import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { StatTile } from "@/components/ui/Card";
import { Reveal } from "@/components/motion/Reveal";
import { STATS } from "@/data/stats";

export function StatsSection() {
  return (
    <section className="border-y border-border-soft bg-bg-base py-24">
      <Container>
        <Reveal>
          <SectionLabel>Nexora in Zahlen</SectionLabel>
          <h2 className="mt-4 max-w-2xl font-heading text-3xl font-semibold text-paper sm:text-4xl">
            Gewachsen seit 2022 – mit klarem Fokus.
          </h2>
        </Reveal>
        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {STATS.map((stat, index) => (
            <Reveal key={stat.label} delay={index * 0.05}>
              <StatTile value={stat.value} label={stat.label} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
