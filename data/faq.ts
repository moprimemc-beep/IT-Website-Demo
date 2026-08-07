import type { FaqItem } from "@/types";
import type { Locale } from "@/lib/i18n";

const de: FaqItem[] = [
  {
    question: "Für welche Unternehmensgrößen arbeitet Nexora Systems?",
    answer:
      "Wir arbeiten vor allem mit mittelständischen Unternehmen, Start-ups und Organisationen aus Industrie, Gesundheitswesen, Logistik und dem öffentlichen Sektor. Die Projektgröße richtet sich nach dem tatsächlichen Bedarf, nicht nach einem Mindestvolumen.",
  },
  {
    question: "Wie läuft ein typisches Projekt ab?",
    answer:
      "Auf ein erstes Gespräch folgt eine Analysephase, in der wir Ihre Systemlandschaft und Ziele verstehen. Danach erarbeiten wir ein Konzept, setzen es in abgestimmten Etappen um und begleiten Sie auch nach dem Go-Live weiter.",
  },
  {
    question: "Bieten Sie auch laufenden Support nach Projektabschluss an?",
    answer:
      "Ja. Viele unserer Kund:innen nutzen unsere Managed-Security- und Support-Angebote auch nach Abschluss der ursprünglichen Projekte weiter.",
  },
  {
    question: "Arbeiten Sie mit einer bestimmten Cloud-Plattform?",
    answer:
      "Wir sind auf Microsoft Azure und Amazon AWS spezialisiert und beraten unabhängig davon, welche Plattform am besten zu Ihrer bestehenden Infrastruktur und Ihren Anforderungen passt.",
  },
  {
    question: "Wie kann ich ein Projekt oder eine Beratung anfragen?",
    answer:
      "Am einfachsten über unser Kontaktformular oder direkt per E-Mail bzw. Telefon. Wir melden uns in der Regel innerhalb weniger Werktage zurück.",
  },
];

const en: FaqItem[] = [
  {
    question: "What size companies does Nexora Systems work with?",
    answer:
      "We work mainly with mid-sized companies, start-ups, and organizations in industry, healthcare, logistics, and the public sector. Project size is based on actual need, not a minimum volume.",
  },
  {
    question: "What does a typical project look like?",
    answer:
      "An initial conversation is followed by an analysis phase, where we get to understand your systems and goals. We then develop a concept, implement it in agreed stages, and continue to support you after go-live.",
  },
  {
    question: "Do you offer ongoing support after a project wraps up?",
    answer:
      "Yes. Many of our clients continue using our managed security and support offerings even after the original project is complete.",
  },
  {
    question: "Do you work with a specific cloud platform?",
    answer:
      "We specialize in Microsoft Azure and Amazon AWS, and we advise independently of which platform best fits your existing infrastructure and requirements.",
  },
  {
    question: "How can I request a project or a consultation?",
    answer:
      "The easiest way is through our contact form, or directly by email or phone. We usually get back to you within a few business days.",
  },
];

export function getFaq(locale: Locale): FaqItem[] {
  return locale === "de" ? de : en;
}
