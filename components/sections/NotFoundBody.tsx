import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { localizeHref, type Locale } from "@/lib/i18n";
import type { Dictionary } from "@/types/dictionary";

export function NotFoundBody({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const t = dict.pages.notFound;

  return (
    <div className="grain-grid relative flex min-h-[70vh] items-center overflow-hidden bg-bg-deep py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/3 h-96 w-96 -translate-x-1/2 rounded-full bg-primary/20 blur-3xl"
      />
      <Container className="relative text-center">
        <SectionLabel className="justify-center">{t.eyebrow}</SectionLabel>
        <h1 className="mt-5 font-heading text-5xl font-semibold text-paper sm:text-7xl">
          {t.title}
        </h1>
        <p className="mx-auto mt-5 max-w-md text-paper-muted">{t.description}</p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button href={localizeHref(lang, "/")}>{t.homeButton}</Button>
          <Button href={localizeHref(lang, "/leistungen")} variant="secondary">
            {t.servicesButton}
          </Button>
        </div>
        <Link
          href={localizeHref(lang, "/kontakt")}
          className="mt-8 inline-block text-sm text-paper-muted hover:text-accent"
        >
          {t.contactLink}
        </Link>
      </Container>
    </div>
  );
}
