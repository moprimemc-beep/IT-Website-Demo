import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { CONTACT, PRIMARY_CTA } from "@/lib/constants";

export function CTASection({
  title = "Bereit für ein klareres System?",
  description = "Lassen Sie uns über Ihre Systemlandschaft, Ihre Ziele und den passenden nächsten Schritt sprechen.",
}: {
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
            <h2 className="font-heading text-3xl font-semibold text-paper sm:text-4xl">{title}</h2>
            <p className="mx-auto mt-4 max-w-xl text-paper-muted">{description}</p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button href={PRIMARY_CTA.href} size="lg">
                {PRIMARY_CTA.label}
              </Button>
              <a href={CONTACT.phoneHref} className="font-mono text-sm text-paper-muted hover:text-accent">
                oder anrufen: {CONTACT.phone}
              </a>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
