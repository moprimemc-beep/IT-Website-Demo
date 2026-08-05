import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveal } from "@/components/motion/Reveal";
import { PageHeader } from "@/components/sections/PageHeader";
import { CTASection } from "@/components/sections/CTASection";
import { CASE_STUDIES } from "@/data/case-studies";

export const metadata: Metadata = {
  title: "Referenzen",
  description:
    "Ausgewählte Projekte von Nexora Systems: Cloud-Migration, Prozessautomatisierung, individuelle Softwareentwicklung und mehr.",
};

export default function ReferenzenPage() {
  return (
    <>
      <PageHeader
        eyebrow="Referenzen"
        title="Wo Nexora Wirkung schafft."
        description="Fünf Projekte, fünf unterschiedliche Ausgangslagen – ein gemeinsamer Anspruch an Klarheit und saubere Umsetzung."
      />

      <section className="bg-bg-deep py-24">
        <Container className="space-y-20">
          {CASE_STUDIES.map((project, index) => (
            <div key={project.slug} id={project.slug} className="scroll-mt-24">
              <Reveal delay={index * 0.04}>
                <div
                  className={`grid grid-cols-1 items-center gap-12 lg:grid-cols-2 ${
                    index % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
                  }`}
                >
                  <div className="relative overflow-hidden rounded-lg border border-border-soft shadow-panel">
                    <Image
                      src={project.image}
                      alt=""
                      width={1536}
                      height={1024}
                      sizes="(min-width: 1024px) 46vw, 100vw"
                      className="h-auto w-full"
                    />
                  </div>
                  <div>
                    <SectionLabel>
                      {project.client} · {project.industry}
                    </SectionLabel>
                    <h2 className="mt-4 font-heading text-2xl font-semibold text-paper sm:text-3xl">
                      {project.title}
                    </h2>
                    <p className="mt-4 text-paper-muted">{project.description}</p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-border-soft px-3 py-1 font-mono text-xs text-paper-muted"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <div className="mt-6 rounded-md border border-border-soft bg-surface/60 p-5">
                      <p className="font-mono text-xs uppercase tracking-[0.15em] text-accent">
                        Ergebnis
                      </p>
                      <p className="mt-2 text-sm text-paper">{project.result}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          ))}
        </Container>
      </section>

      <CTASection
        title="Ihr Projekt könnte das nächste sein."
        description="Erzählen Sie uns von Ihrer Ausgangslage – wir sagen Ihnen ehrlich, wie wir helfen können."
      />
    </>
  );
}
