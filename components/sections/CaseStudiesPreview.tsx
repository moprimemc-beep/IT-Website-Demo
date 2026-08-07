import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { getCaseStudies } from "@/data/case-studies";
import { localizeHref, type Locale } from "@/lib/i18n";
import type { Dictionary } from "@/types/dictionary";

export function CaseStudiesPreview({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const featured = getCaseStudies(lang).slice(0, 3);

  return (
    <section className="bg-bg-deep py-24 sm:py-28">
      <Container>
        <Reveal>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <SectionLabel>{dict.caseStudiesPreview.eyebrow}</SectionLabel>
              <h2 className="mt-4 max-w-2xl font-heading text-3xl font-semibold text-paper sm:text-4xl">
                {dict.caseStudiesPreview.title}
              </h2>
            </div>
            <Button href={localizeHref(lang, "/referenzen")} variant="secondary">
              {dict.caseStudiesPreview.allLink}
            </Button>
          </div>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {featured.map((project, index) => (
            <Reveal key={project.slug} delay={index * 0.08}>
              <Link
                href={localizeHref(lang, `/referenzen#${project.slug}`)}
                className="group flex h-full flex-col overflow-hidden rounded-lg border border-border-soft bg-surface/50 transition-colors hover:border-accent/50"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={project.image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 33vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <span className="font-mono text-xs uppercase tracking-[0.15em] text-accent">
                    {project.industry}
                  </span>
                  <h3 className="mt-2 font-heading text-lg font-semibold text-paper">
                    {project.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm text-paper-muted">{project.client}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-paper">
                    {dict.caseStudiesPreview.caseStudyLabel}
                    <ArrowUpRight aria-hidden className="size-4" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
