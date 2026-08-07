import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { CONTACT, SITE } from "@/lib/constants";
import { getDictionary } from "@/dictionaries";
import { getAlternates, resolveLocale } from "@/lib/i18n";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = resolveLocale((await params).lang);
  const dict = getDictionary(lang);
  return {
    title: dict.pages.impressum.metaTitle,
    robots: { index: false, follow: true },
    alternates: getAlternates("/impressum", SITE.url),
  };
}

function fillPlaceholders(text: string): string {
  return text
    .replace("{siteName}", SITE.name)
    .replace("{addressLine2}", CONTACT.address.line2)
    .replace("{addressLine3}", CONTACT.address.line3)
    .replace("{addressCountry}", CONTACT.address.country)
    .replace("{phone}", CONTACT.phone)
    .replace("{email}", CONTACT.email);
}

export default async function ImpressumPage({ params }: Props) {
  const lang = resolveLocale((await params).lang);
  const dict = getDictionary(lang);
  const t = dict.pages.impressum;

  return (
    <div className="bg-bg-deep pt-36 pb-24 sm:pt-44">
      <Container className="max-w-3xl">
        <h1 className="font-heading text-4xl font-semibold text-paper">{t.title}</h1>
        <p className="mt-2 text-sm text-paper-muted">{t.subtitle}</p>

        <div className="mt-10 space-y-8 text-paper-muted">
          {t.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="font-heading text-lg font-semibold text-paper">{section.heading}</h2>
              <p className="mt-2">
                {section.body.map((line, index) => (
                  <span key={index}>
                    {index > 0 ? <br /> : null}
                    {fillPlaceholders(line)}
                  </span>
                ))}
              </p>
            </section>
          ))}
        </div>

        <p className="mt-12 rounded-md border border-border-soft bg-surface/40 p-4 text-xs text-paper-muted">
          {t.disclaimer}
        </p>
      </Container>
    </div>
  );
}
