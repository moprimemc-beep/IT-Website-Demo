import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { CONTACT, SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Datenschutz",
  robots: { index: false, follow: true },
};

export default function DatenschutzPage() {
  return (
    <div className="bg-bg-deep pt-36 pb-24 sm:pt-44">
      <Container className="max-w-3xl">
        <h1 className="font-heading text-4xl font-semibold text-paper">Datenschutzerklärung</h1>

        <div className="mt-10 space-y-10 text-paper-muted">
          <section>
            <h2 className="font-heading text-lg font-semibold text-paper">
              1. Verantwortlicher
            </h2>
            <p className="mt-2">
              Verantwortlicher im Sinne der Datenschutz-Grundverordnung (DSGVO) ist:
              <br />
              {SITE.name}, {CONTACT.address.line2}, {CONTACT.address.line3}
              <br />
              E-Mail: {CONTACT.email}
            </p>
          </section>

          <section>
            <h2 className="font-heading text-lg font-semibold text-paper">
              2. Aufruf dieser Website
            </h2>
            <p className="mt-2">
              Beim Aufruf dieser Website verarbeitet der Hosting-Anbieter automatisch
              technische Informationen, die Ihr Browser übermittelt (u. a. IP-Adresse,
              Datum und Uhrzeit der Anfrage, aufgerufene Seite, Browsertyp). Diese Daten
              sind für den technischen Betrieb und die Sicherheit der Website erforderlich
              (Art. 6 Abs. 1 lit. f DSGVO) und werden nicht mit anderen Datenquellen
              zusammengeführt.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-lg font-semibold text-paper">
              3. Kontaktformular
            </h2>
            <p className="mt-2">
              Wenn Sie uns über das Kontaktformular eine Anfrage zukommen lassen, werden
              Ihre Angaben aus dem Formular – Name, ggf. Unternehmen, E-Mail-Adresse, ggf.
              Telefonnummer, ausgewähltes Anliegen und Nachricht – zum Zweck der
              Bearbeitung Ihrer Anfrage verarbeitet (Art. 6 Abs. 1 lit. b bzw. f DSGVO).
              Eine Weitergabe an Dritte erfolgt nicht, sofern dies nicht zur Bearbeitung
              Ihrer Anfrage erforderlich ist. Die Daten werden gelöscht, sobald sie für die
              Bearbeitung Ihrer Anfrage nicht mehr erforderlich sind.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-lg font-semibold text-paper">
              4. Cookies und Tracking
            </h2>
            <p className="mt-2">
              Diese Website verwendet derzeit keine Analyse-, Marketing- oder
              Tracking-Cookies und bindet keine entsprechenden Drittanbieter-Skripte ein.
              Sollte sich dies zukünftig ändern, wird diese Datenschutzerklärung
              entsprechend aktualisiert und – soweit erforderlich – vorab Ihre Einwilligung
              eingeholt.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-lg font-semibold text-paper">
              5. Externe Links
            </h2>
            <p className="mt-2">
              Einzelne Seiten verweisen auf externe Dienste (z. B. Google Maps oder
              Profile in sozialen Netzwerken). Diese Verweise sind als reine Links
              gestaltet; es findet keine automatische Einbindung von Inhalten oder Skripten
              Dritter statt, solange Sie den Link nicht aktiv anklicken.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-lg font-semibold text-paper">
              6. Ihre Rechte
            </h2>
            <p className="mt-2">
              Sie haben das Recht auf Auskunft, Berichtigung, Löschung oder Einschränkung
              der Verarbeitung Ihrer personenbezogenen Daten, ein Widerspruchsrecht gegen
              die Verarbeitung sowie ein Recht auf Datenübertragbarkeit. Zudem haben Sie
              das Recht, sich bei einer Datenschutz-Aufsichtsbehörde zu beschweren. Für
              Anliegen zum Datenschutz erreichen Sie uns unter {CONTACT.email}.
            </p>
          </section>
        </div>

        <p className="mt-12 rounded-md border border-border-soft bg-surface/40 p-4 text-xs text-paper-muted">
          Hinweis: Nexora Systems GmbH ist ein fiktives Unternehmen. Diese
          Datenschutzerklärung dient als Vorlage und muss vor einem echten Launch durch
          eine rechtlich geprüfte Fassung ersetzt werden, die den tatsächlichen
          Hosting-Anbieter, eingesetzte Dienste und Tracking-Technologien korrekt
          beschreibt.
        </p>
      </Container>
    </div>
  );
}
