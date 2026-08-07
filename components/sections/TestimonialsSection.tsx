import { Quote } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/motion/Reveal";
import { getTestimonials } from "@/data/testimonials";
import type { Locale } from "@/lib/i18n";
import type { Dictionary } from "@/types/dictionary";

export function TestimonialsSection({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const testimonials = getTestimonials(lang);

  return (
    <section className="border-y border-border-soft bg-bg-base py-24 sm:py-28">
      <Container>
        <Reveal>
          <SectionLabel>{dict.testimonials.eyebrow}</SectionLabel>
          <h2 className="mt-4 max-w-2xl font-heading text-3xl font-semibold text-paper sm:text-4xl">
            {dict.testimonials.title}
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <Reveal key={testimonial.author} delay={index * 0.08}>
              <Card className="flex h-full flex-col">
                <Quote aria-hidden className="size-6 text-primary" />
                <p className="mt-4 flex-1 text-paper-muted">&ldquo;{testimonial.quote}&rdquo;</p>
                <div className="mt-6 border-t border-border-soft pt-4">
                  <p className="font-heading font-medium text-paper">{testimonial.author}</p>
                  <p className="text-sm text-paper-muted">
                    {testimonial.role}, {testimonial.company}
                  </p>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
