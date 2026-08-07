import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { CONTACT, PRIMARY_CTA_HREF } from "@/lib/constants";
import { localizeHref, type Locale } from "@/lib/i18n";
import type { Dictionary } from "@/types/dictionary";

export function CTASection({
  lang,
  dict,
  title,
  description,
}: {
  lang: Locale;
  dict: Dictionary;
  title?: string;
  description?: string;
}) {
  return (
    <section className="relative overflow-hidden border-t border-border-soft bg-bg-deep py-24">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-72 w-[48rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/25 blur-3xl"
      />
      <Container className="relative">
        <Reveal>
          <div className="rounded-xl border border-border-strong bg-gradient-to-br from-surface via-surface-2 to-bg-deep p-10 text-center shadow-panel sm:p-16">
            <h2 className="font-heading text-3xl font-semibold text-paper sm:text-4xl">
              {title ?? dict.cta.defaultTitle}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-paper-muted">
              {description ?? dict.cta.defaultDescription}
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button href={localizeHref(lang, PRIMARY_CTA_HREF)} size="lg">
                {dict.nav.cta}
              </Button>
              <a href={CONTACT.phoneHref} className="font-mono text-sm text-paper-muted hover:text-accent">
                {dict.cta.orCall} {CONTACT.phone}
              </a>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
