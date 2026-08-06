import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveal } from "@/components/motion/Reveal";
import { getServices } from "@/data/services";
import { localizeHref, type Locale } from "@/lib/i18n";
import type { Dictionary } from "@/types/dictionary";

export function ServicesOverview({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const services = getServices(lang);

  return (
    <section className="bg-bg-deep py-24 sm:py-28">
      <Container>
        <Reveal>
          <SectionLabel>{dict.servicesOverview.eyebrow}</SectionLabel>
          <h2 className="mt-4 max-w-2xl font-heading text-3xl font-semibold text-paper sm:text-4xl">
            {dict.servicesOverview.title}
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <Reveal key={service.slug} delay={index * 0.06}>
              <Link
                href={localizeHref(lang, `/leistungen#${service.slug}`)}
                className="group flex h-full flex-col rounded-lg border border-border-soft bg-surface/50 p-7 transition-all duration-200 hover:border-accent/50 hover:bg-surface"
              >
                <service.icon aria-hidden className="size-8 text-accent" />
                <h3 className="mt-5 font-heading text-xl font-semibold text-paper">
                  {service.name}
                </h3>
                <p className="mt-2 flex-1 text-sm text-paper-muted">{service.shortDescription}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-accent">
                  {dict.servicesOverview.learnMore}
                  <ArrowUpRight
                    aria-hidden
                    className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
