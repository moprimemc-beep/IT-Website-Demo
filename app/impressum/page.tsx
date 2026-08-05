import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { CONTACT, SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Impressum",
  robots: { index: false, follow: true },
};

export default function ImpressumPage() {
  return (
    <div className="bg-bg-deep pt-36 pb-24 sm:pt-44">
      <Container className="max-w-3xl">
        <h1 className="font-heading text-4xl font-semibold text-paper">Impressum</h1>
        <p className="mt-2 text-sm text-paper-muted">Angaben gemäß § 5 TMG</p>

        <div className="mt-10 space-y-8 text-paper-muted">
          <section>
            <h2 className="font-heading text-lg font-semibold text-paper">
              Anbieter
            </h2>
            <p className="mt-2">
              {SITE.name}
              <br />
              {CONTACT.address.line2}
              <br />
              {CONTACT.address.line3}, {CONTACT.address.country}
            </p>
          </section>

          <section>
            <h2 className="font-heading text-lg font-semibold text-paper">
              Vertreten durch
            </h2>
            <p className="mt-2">Geschäftsführer: Daniel Weber</p>
          </section>

          <section>
            <h2 className="font-heading text-lg font-semibold text-paper">Kontakt</h2>
            <p className="mt-2">
              Telefon: {CONTACT.phone}
              <br />
              E-Mail: {CONTACT.email}
            </p>
          </section>

          <section>
            <h2 className="font-heading text-lg font-semibold text-paper">
              Registereintrag
            </h2>
            <p className="mt-2">
              Eintragung im Handelsregister.
              <br />
              Registergericht: Amtsgericht Mannheim
              <br />
              Registernummer: HRB 745123
            </p>
          </section>

          <section>
            <h2 className="font-heading text-lg font-semibold text-paper">
              Umsatzsteuer-ID
            </h2>
            <p className="mt-2">
              Umsatzsteuer-Identifikationsnummer gemäß § 27 a Umsatzsteuergesetz:
              <br />
              DE 342198765
            </p>
          </section>

          <section>
            <h2 className="font-heading text-lg font-semibold text-paper">
              Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV
            </h2>
            <p className="mt-2">
              Daniel Weber
              <br />
              {CONTACT.address.line2}, {CONTACT.address.line3}
            </p>
          </section>

          <section>
            <h2 className="font-heading text-lg font-semibold text-paper">
              EU-Streitschlichtung
            </h2>
            <p className="mt-2">
              Die Europäische Kommission stellt eine Plattform zur
              Online-Streitbeilegung (OS) bereit:{" "}
              <a
                href="https://ec.europa.eu/consumers/odr/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent underline underline-offset-2"
              >
                https://ec.europa.eu/consumers/odr/
              </a>
              . Unsere E-Mail-Adresse finden Sie oben im Impressum. Wir sind nicht
              verpflichtet und nicht bereit, an Streitbeilegungsverfahren vor einer
              Verbraucherschlichtungsstelle teilzunehmen.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-lg font-semibold text-paper">
              Haftung für Inhalte
            </h2>
            <p className="mt-2">
              Als Diensteanbieter sind wir gemäß § 7 Abs. 1 TMG für eigene Inhalte auf
              diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10
              TMG sind wir als Diensteanbieter jedoch nicht verpflichtet, übermittelte oder
              gespeicherte fremde Informationen zu überwachen oder nach Umständen zu
              forschen, die auf eine rechtswidrige Tätigkeit hinweisen.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-lg font-semibold text-paper">
              Haftung für Links
            </h2>
            <p className="mt-2">
              Unser Angebot enthält gegebenenfalls Links zu externen Websites Dritter, auf
              deren Inhalte wir keinen Einfluss haben. Für die Inhalte der verlinkten
              Seiten ist stets der jeweilige Anbieter verantwortlich.
            </p>
          </section>
        </div>

        <p className="mt-12 rounded-md border border-border-soft bg-surface/40 p-4 text-xs text-paper-muted">
          Hinweis: Nexora Systems GmbH ist ein fiktives Unternehmen. Diese Seite dient als
          Vorlage für ein reales Impressum und enthält beispielhafte Angaben, die vor
          einem echten Launch durch geprüfte, korrekte Daten ersetzt werden müssen.
        </p>
      </Container>
    </div>
  );
}
