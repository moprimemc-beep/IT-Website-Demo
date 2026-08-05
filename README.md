# Nexora Systems GmbH — Website

Vollständige, produktionsreife Unternehmenswebsite für **Nexora Systems GmbH**,
ein fiktives deutsches IT-Unternehmen (Softwareentwicklung, Cloud, Cyber
Security, KI & Automatisierung, IT Consulting). Dieses Projekt ist eine Demo /
Vorlage — siehe [Wichtiger Hinweis](#wichtiger-hinweis-fiktives-unternehmen)
und die [Launch-Checkliste](#launch-checkliste) unten, bevor irgendetwas davon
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
- **React Hook Form + Zod** (Kontaktformular-Validierung)
- **Lucide React** (Icons; Social-/Markenicons sind selbst gebaut, siehe unten)

## Erste Schritte

```bash
npm install
npm run dev       # Entwicklung, http://localhost:3000
npm run lint      # ESLint
npm run build     # Produktions-Build (Turbopack)
npm run start     # Produktions-Server nach dem Build
```

## Projektstruktur

```
app/                    Next.js App Router: Seiten, Layout, Metadaten-Routen
  leistungen/            Leistungen (5 Bereiche, Anchor-Sections)
  loesungen/             Lösungen nach Bereich & Branche
  ueber-uns/              Mission, Vision, Werte, Team, Standort
  referenzen/            Case Studies
  karriere/               Stellenübersicht + [slug] Detailseiten
  blog/                   Insights-Übersicht + [slug] Artikel
  kontakt/                Kontaktseite + Formular
  impressum/, datenschutz/  Rechtliche Seiten
  api/contact/            Formular-Endpunkt (siehe Formular-Konfiguration)
  sitemap.ts, robots.ts, manifest.ts, opengraph-image.tsx
components/
  ui/                    Button, Card, Accordion, Container, Section, SocialIcons …
  layout/                Navbar, Footer
  sections/              Wiederverwendbare Seitenabschnitte (Hero, CTA, Stats …)
  forms/                 ContactForm
  motion/                 Reveal (Scroll-Animation)
data/                    Strukturierte Inhalte (Services, Team, Jobs, Blog, …)
lib/                     Konstanten, Fonts, Utils, Zod-Validierung
types/                   Gemeinsame TypeScript-Typen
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
clientseitig (React Hook Form + Zod) und serverseitig erneut in
`app/api/contact/route.ts`. In dieser Demo **protokolliert** die Route
eingehende Anfragen serverseitig (`console.info`), verschickt aber noch keine
echte E-Mail. Vor dem Livegang muss dort ein echter Versanddienst angebunden
werden, z. B.:

```ts
// app/api/contact/route.ts
// await resend.emails.send({ to: CONTACT.email, subject, text: message, ... })
```

Ein Honeypot-Feld (`company_website`) ist bereits als einfacher Spam-Schutz
eingebaut.

## Mobile Viewport / Zoom-Sperre

`app/layout.tsx` exportiert `viewport` mit `maximumScale: 1, userScalable: false`,
wie im Design-Briefing gefordert. **Bekannter Zielkonflikt:** Das deaktiviert
Pinch-to-Zoom, was automatisierte Accessibility-Prüfungen (axe-core,
Lighthouse) als WCAG-2.1-Verstoß (SC 1.4.4/1.4.10) melden. Dies ist eine
bewusste, im Briefing explizit vorgegebene Design-Entscheidung — vor dem
Launch abwägen, ob sie beibehalten werden soll.

## SEO

- Pro Seite eigene `metadata` (Title-Template, Description).
- `app/sitemap.ts`, `app/robots.ts`, `app/manifest.ts` generieren die
  jeweiligen Dateien automatisch aus den Inhaltsdaten.
- `app/opengraph-image.tsx` generiert dynamisch ein OG-Bild mit Logo, Titel
  und Claim (`next/og`).
- `SITE.url` in `lib/constants.ts` ist aktuell ein Platzhalter
  (`https://www.nexora-systems.de`) — vor Launch auf die echte Domain setzen.

## Accessibility

Automatisiert mit axe-core gegen alle Seiten geprüft (Desktop + mobiles
Menü): keine WCAG-2A/2AA-Verstöße außer der oben dokumentierten,
absichtlichen Zoom-Sperre. Skip-Link, Fokus-Management im mobilen Menü
(Escape schließt, Fokus kehrt zum Menü-Button zurück), sichtbare Focus-States
und `prefers-reduced-motion`-Unterstützung sind implementiert und getestet.

## Rechtliche Hinweise (Impressum/Datenschutz)

Handelsregisternummer, USt-IdNr., Social-Media-URLs und weitere rechtlich
relevante Angaben sind **fiktive Platzhalterdaten** (klar als solche auf den
Seiten vermerkt). Vor einem echten Launch müssen sie durch geprüfte, korrekte
Angaben ersetzt werden.

## Launch-Checkliste

- [ ] Echte Domain festlegen und `SITE.url` in `lib/constants.ts` anpassen
- [ ] Canonical-URL/OpenGraph-Vorschau mit echter Domain prüfen
- [ ] Echte Social-Media-URLs hinterlegen (`lib/constants.ts` → `SOCIAL`) oder Links entfernen
- [ ] Impressum-Angaben (Handelsregister, USt-ID) durch geprüfte Daten ersetzen
- [ ] Datenschutzerklärung rechtlich prüfen (Hosting-Anbieter, ggf. Tracking)
- [ ] Bildrechte der verwendeten Bilder verifizieren
- [ ] Alle im Briefing fiktiven Angaben (Kennzahlen, Zertifizierungen, Referenzen, Team) durch reale Daten ersetzen oder als Beispielinhalt kennzeichnen
- [ ] Formularversand an echten E-Mail-/CRM-Dienst anbinden (`app/api/contact/route.ts`)
- [ ] Spam-Schutz über Honeypot hinaus erweitern (z. B. Rate-Limiting, reCAPTCHA), falls nötig
- [ ] Zoom-Sperre (`app/layout.tsx` → `viewport`) bewusst bestätigen oder entfernen
- [ ] Favicon/App-Icons in echter Umgebung (verschiedene Browser/OS) prüfen
- [ ] `sitemap.xml` / `robots.txt` nach Domain-Wechsel erneut prüfen
- [ ] Mobile Darstellung und vertikales Scrollen auf echten Geräten testen
- [ ] Tracking/Analytics nur nach rechtlicher Freigabe aktivieren

## Deployment (Vercel)

Das Projekt ist ohne weitere Konfiguration auf [Vercel](https://vercel.com)
deploybar: Repository verbinden, Framework „Next.js“ wird automatisch
erkannt, Build-Command `next build`, Output automatisch.
