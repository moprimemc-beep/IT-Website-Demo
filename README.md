# Nexora Systems GmbH — Website

Vollständige, produktionsreife Unternehmenswebsite für **Nexora Systems GmbH**,
ein fiktives deutsches IT-Unternehmen (Softwareentwicklung, Cloud, Cyber
Security, KI & Automatisierung, IT Consulting). Zweisprachig (Englisch/
Deutsch). Dieses Projekt ist eine Demo / Vorlage — siehe
[Wichtiger Hinweis](#wichtiger-hinweis-fiktives-unternehmen) und die
[Launch-Checkliste](#launch-checkliste) unten, bevor irgendetwas davon
produktiv geschaltet wird.

## Wichtiger Hinweis: fiktives Unternehmen

Nexora Systems GmbH existiert nicht. Firmendaten, Team, Kundenreferenzen,
Kennzahlen, Zertifizierungen, Blogartikel, Social-Media-Links und die
Angaben in Impressum/Datenschutz sind **frei erfunden** und dienen als
Demonstrationsinhalt für dieses Website-Template. Nichts davon darf ohne
Prüfung und Ersatz durch echte, verifizierte Daten live geschaltet werden.

## Tech-Stack

- **Next.js 16** (App Router, Turbopack, React 19)
- **TypeScript**
- **Tailwind CSS v4** (CSS-basierte Theme-Tokens in `app/globals.css`)
- **Framer Motion** (Scroll-Reveal-Animationen, respektiert `prefers-reduced-motion`)
- **React Hook Form + Zod** (Kontaktformular-Validierung, lokalisierte Fehlermeldungen)
- **Lucide React** (Icons; Social-/Markenicons sind selbst gebaut, siehe unten)

## Erste Schritte

```bash
npm install
npm run dev       # Entwicklung, http://localhost:3000
npm run lint      # ESLint
npm run build     # Produktions-Build (Turbopack)
npm run start     # Produktions-Server nach dem Build
```

Standardmäßig zeigt die Seite Englisch (`/`, `/leistungen`, …). Die deutsche
Version liegt unter `/de` (`/de`, `/de/leistungen`, …). Ein Sprachumschalter
ist in der Desktop-Navigation und im mobilen Menü sichtbar.

## Internationalisierung (i18n)

- **Routing**: Englisch ist die Standardsprache und bleibt in der URL
  unpräfixiert (`/leistungen`). `proxy.ts` schreibt unpräfixierte Anfragen
  intern auf `/en/...` um (`NextResponse.rewrite`), sodass die Adresszeile
  sauber bleibt. Deutsch ist explizit unter `/de/...` erreichbar und läuft
  unverändert durch. Beide Varianten werden von derselben Routendatei unter
  `app/[lang]/...` bedient (`lang` ist `"en"` oder `"de"`).
- **Statische Asset-Falle**: Der Proxy-Matcher schließt alles mit einem
  Punkt im letzten Pfadsegment aus (`.*\..*`), damit `public/images/*`,
  `public/logo/*`, Favicons usw. **nicht** versehentlich mit umgeschrieben
  werden. Beim Ändern des Matchers in `proxy.ts` unbedingt gegen echte
  Bild-URLs testen.
- **Inhalte**: UI-Textbausteine (Navigation, Buttons, Sektionsüberschriften,
  Formular-/Fehlertexte, Rechtstexte) liegen in `dictionaries/en.ts` und
  `dictionaries/de.ts`, typisiert über `types/dictionary.ts`. Fachliche
  Inhalte (Leistungen, Team, Jobs, Blogartikel, Referenzen, FAQ, …) liegen
  in `data/*.ts` als `getX(locale)`-Funktionen mit vollständig separaten
  englischen und deutschen Texten (keine automatische Übersetzung).
- **Interne Links**: `lib/i18n.ts` stellt `localizeHref(locale, path)`
  bereit, das auf Deutsch automatisch `/de` voranstellt. Alle internen
  `<Link>`s in Navbar, Footer und den Seiten nutzen diese Funktion, damit
  man beim Sprachwechsel nie unbeabsichtigt auf die andere Sprachversion
  springt.
- **Sprachumschalter**: `components/layout/LanguageSwitcher.tsx` liest den
  aktuellen Pfad über `usePathname()` und berechnet daraus die Alternative
  in der jeweils anderen Sprache — bleibt also auf der aktuellen Seite,
  nicht auf der Startseite.
- **404-Seiten**: Da das Root-Layout unter dem dynamischen Segment
  `app/[lang]/layout.tsx` liegt, gibt es keine einzelne statische
  Root-Layout-Datei, aus der Next.js automatisch eine 404-Seite komponieren
  könnte. Deshalb zwei Dateien: `app/global-not-found.tsx` (für URLs, die
  keiner Route entsprechen; braucht das experimentelle
  `globalNotFound`-Flag in `next.config.ts` und liefert ein komplett
  eigenständiges `<html>`-Dokument) und `app/[lang]/not-found.tsx` (für
  explizite `notFound()`-Aufrufe innerhalb bereits gematchter Routen, z. B.
  unbekannter Blog-/Job-Slug). Beide lesen die Sprache aus dem von
  `proxy.ts` gesetzten `x-locale`-Header, da `not-found`-Dateien keine
  Routen-Params erhalten.
- **SEO**: Jede Seite liefert über `getAlternates()` (`lib/i18n.ts`)
  `hreflang`-Alternates für beide Sprachen plus `x-default`.
  `app/sitemap.ts` listet alle Seiten in beiden Sprachvarianten.

## Projektstruktur

```
app/
  [lang]/                Alle Seiten (Home, Leistungen, Lösungen, Über uns,
                          Referenzen, Karriere (+ [slug]), Blog (+ [slug]),
                          Kontakt, Impressum, Datenschutz), layout.tsx,
                          not-found.tsx
  api/contact/            Formular-Endpunkt (siehe Formular-Konfiguration)
  global-not-found.tsx    404 für komplett unbekannte URLs (eigenes <html>)
  sitemap.ts, robots.ts, manifest.ts, opengraph-image.tsx, globals.css
  favicon.ico, icon.png, apple-icon.png
proxy.ts                 Locale-Rewrite (Next.js "Proxy", ehem. Middleware)
dictionaries/            en.ts, de.ts, index.ts – UI-Textbausteine
components/
  ui/                    Button, Card, Accordion, Container, Section, SocialIcons …
  layout/                Navbar, Footer, LanguageSwitcher
  sections/               Wiederverwendbare Seitenabschnitte (Hero, CTA, Stats …)
  forms/                 ContactForm
  motion/                 Reveal (Scroll-Animation)
data/                    Strukturierte, zweisprachige Inhalte (getX(locale))
lib/                     Konstanten, Fonts, Utils, i18n-Helfer, Zod-Validierung
types/                   Gemeinsame TypeScript-Typen inkl. Dictionary-Schema
public/images/           Bereitgestellte Bilder
public/logo/             Logo-Varianten (siehe unten)
```

## Designsystem

- **Farben** (`app/globals.css`, `@theme inline`): dunkle Navy-Basis
  (`--color-bg-deep` u. a.), Akzentfarben `--color-primary` (#0A66CC, siehe
  Hinweis zu Kontrast unten) und `--color-accent` (#38BDF8), passend zum
  Corporate-Design-Briefing von Nexora Systems.
- **Schriften**: Poppins (Headlines), Inter (Fließtext), JetBrains Mono
  (Labels/technische Metadaten) — via `next/font/google` in `lib/fonts.ts`.
- **Motion**: `components/motion/Reveal.tsx` kapselt Framer-Motion-Scroll-Reveals
  (einmalig, `prefers-reduced-motion`-konform).

### Farbkontrast-Hinweis

Das Briefing nennt `#0A84FF` als Primärfarbe. Mit weißem Text erreicht dieser
Blauton nur **3,64:1** Kontrast (WCAG AA verlangt 4,5:1 für normalen Text) und
wurde deshalb für gefüllte Buttons/Text-auf-Blau zu `#0A66CC` (5,55:1)
abgedunkelt. Das ursprüngliche `#0A84FF` ist weiterhin als `--color-primary-strong`
(Hover-/Glow-Zustand) im System vorhanden.

## Logo

Alle Logo-Varianten wurden aus dem bereitgestellten Hauptlogo abgeleitet und
liegen in `public/logo/`:

- `nexora-logo-horizontal.png` — Hauptlogo (Originalfarben, transparent)
- `nexora-logo-horizontal-white.png` — für dunkle Flächen (Navbar/Footer)
- `nexora-logo-horizontal-black.png` — monochrom Schwarz
- `nexora-icon.png` / `nexora-icon-square.png` — Icon/quadratische Version
- Favicon (`app/favicon.ico`), `app/icon.png`, `app/apple-icon.png`

## Bildstrategie

Alle zehn bereitgestellten Produktions-/Stimmungsbilder wurden inhaltlich
passenden Bereichen zugeordnet (Hero, Leistungen-Detailseiten, Über uns,
Kontakt/Standort, Referenzen). Es wurden **keine** zusätzlichen Stockfotos
oder generierten Platzhalterbilder verwendet.

## Formular-Konfiguration

Das Kontaktformular (`components/forms/ContactForm.tsx`) validiert Eingaben
clientseitig (React Hook Form + Zod, lokalisierte Fehlermeldungen) und
serverseitig erneut in `app/api/contact/route.ts`. In dieser Demo
**protokolliert** die Route eingehende Anfragen serverseitig
(`console.info`), verschickt aber noch keine echte E-Mail. Vor dem Livegang
muss dort ein echter Versanddienst angebunden werden, z. B.:

```ts
// app/api/contact/route.ts
// await resend.emails.send({ to: CONTACT.email, subject, text: message, ... })
```

Ein Honeypot-Feld (`company_website`) ist bereits als einfacher Spam-Schutz
eingebaut.

## Mobile Viewport / Zoom-Sperre

`app/[lang]/layout.tsx` exportiert `viewport` mit `maximumScale: 1,
userScalable: false`, wie im Design-Briefing gefordert. **Bekannter
Zielkonflikt:** Das deaktiviert Pinch-to-Zoom, was automatisierte
Accessibility-Prüfungen (axe-core, Lighthouse) als WCAG-2.1-Verstoß (SC
1.4.4/1.4.10) melden. Dies ist eine bewusste, im Briefing explizit
vorgegebene Design-Entscheidung — vor dem Launch abwägen, ob sie
beibehalten werden soll.

## SEO

- Pro Seite eigene `metadata` (Title-Template, Description, `hreflang`-Alternates).
- `app/sitemap.ts`, `app/robots.ts`, `app/manifest.ts` generieren die
  jeweiligen Dateien automatisch aus den Inhaltsdaten, für beide Sprachen.
- `app/opengraph-image.tsx` generiert dynamisch ein OG-Bild mit Logo, Titel
  und Claim (`next/og`); der Claim ist bewusst zweisprachig-neutral
  (englischer Markenslogan, wie im Briefing vorgegeben).
- `SITE.url` in `lib/constants.ts` ist aktuell ein Platzhalter
  (`https://www.nexora-systems.de`) — vor Launch auf die echte Domain setzen.
- Bekannte kosmetische Build-Warnung: „metadataBase property … is not set"
  für die root-level Spezialdateien (`opengraph-image`, Icons), da
  `metadataBase` in `app/[lang]/layout.tsx` steht und diese Dateien außerhalb
  des `[lang]`-Baums liegen. Betrifft nicht die eigentlichen Seiten, nur die
  Warnung beim Build.

## Accessibility

Automatisiert mit axe-core gegen alle Seiten geprüft (Desktop + mobiles
Menü, beide Sprachen, inkl. 404-Varianten): keine WCAG-2A/2AA-Verstöße außer
der oben dokumentierten, absichtlichen Zoom-Sperre. Skip-Link,
Fokus-Management im mobilen Menü (Escape schließt, Fokus kehrt zum
Menü-Button zurück), sichtbare Focus-States und
`prefers-reduced-motion`-Unterstützung sind implementiert und getestet.

## Rechtliche Hinweise (Impressum/Datenschutz)

Handelsregisternummer, USt-IdNr., Social-Media-URLs und weitere rechtlich
relevante Angaben sind **fiktive Platzhalterdaten** (klar als solche auf den
Seiten vermerkt, in beiden Sprachen). Vor einem echten Launch müssen sie
durch geprüfte, korrekte Angaben ersetzt werden.

## Launch-Checkliste

- [ ] Echte Domain festlegen und `SITE.url` in `lib/constants.ts` anpassen
- [ ] Canonical-URL/OpenGraph-Vorschau mit echter Domain prüfen (beide Sprachen)
- [ ] Echte Social-Media-URLs hinterlegen (`lib/constants.ts` → `SOCIAL`) oder Links entfernen
- [ ] Impressum-Angaben (Handelsregister, USt-ID) durch geprüfte Daten ersetzen (beide Sprachen)
- [ ] Datenschutzerklärung rechtlich prüfen (Hosting-Anbieter, ggf. Tracking)
- [ ] Bildrechte der verwendeten Bilder verifizieren
- [ ] Alle im Briefing fiktiven Angaben (Kennzahlen, Zertifizierungen, Referenzen, Team) durch reale Daten ersetzen oder als Beispielinhalt kennzeichnen
- [ ] Formularversand an echten E-Mail-/CRM-Dienst anbinden (`app/api/contact/route.ts`)
- [ ] Spam-Schutz über Honeypot hinaus erweitern (z. B. Rate-Limiting, reCAPTCHA), falls nötig
- [ ] Zoom-Sperre (`app/[lang]/layout.tsx` → `viewport`) bewusst bestätigen oder entfernen
- [ ] Favicon/App-Icons in echter Umgebung (verschiedene Browser/OS) prüfen
- [ ] `sitemap.xml` / `robots.txt` nach Domain-Wechsel erneut prüfen
- [ ] Mobile Darstellung und vertikales Scrollen auf echten Geräten testen (beide Sprachen)
- [ ] Tracking/Analytics nur nach rechtlicher Freigabe aktivieren
- [ ] Ggf. weitere Sprachen oder Domain-basiertes statt Pfad-basiertes i18n-Routing evaluieren
- [ ] `experimental.globalNotFound`-Flag (next.config.ts) im Blick behalten, falls es in einer künftigen Next.js-Version stabilisiert/geändert wird

## Deployment (Vercel)

Das Projekt ist ohne weitere Konfiguration auf [Vercel](https://vercel.com)
deploybar: Repository verbinden, Framework „Next.js" wird automatisch
erkannt, Build-Command `next build`, Output automatisch.
