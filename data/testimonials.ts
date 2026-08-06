import type { Testimonial } from "@/types";
import type { Locale } from "@/lib/i18n";

// Fiktive Kundenstimmen zu Demonstrationszwecken. / Fictional client quotes for demo purposes.
const de: Testimonial[] = [
  {
    quote:
      "Die Migration in die Cloud verlief ohne spürbare Unterbrechung für unser Tagesgeschäft. Das Nexora-Team hat jeden Schritt vorab erklärt und im Zeitplan gehalten.",
    author: "Anna Richter",
    role: "Leiterin IT",
    company: "TechNova AG",
  },
  {
    quote:
      "Statt einer generischen Automatisierungslösung haben wir ein System bekommen, das genau auf unsere Abläufe zugeschnitten ist – inklusive verständlicher Dokumentation.",
    author: "Jonas Bergmann",
    role: "Operations Manager",
    company: "GreenLog Solutions",
  },
  {
    quote:
      "Die Zusammenarbeit war von Anfang an transparent: klare Meilensteine, ehrliche Einschätzungen und ein Team, das auch kritische Rückfragen offen beantwortet hat.",
    author: "Christina Lang",
    role: "Gründerin",
    company: "BuildConnect GmbH",
  },
];

const en: Testimonial[] = [
  {
    quote:
      "The cloud migration went ahead without any noticeable disruption to our day-to-day business. The Nexora team explained every step in advance and stuck to the schedule.",
    author: "Anna Richter",
    role: "Head of IT",
    company: "TechNova AG",
  },
  {
    quote:
      "Instead of a generic automation tool, we got a system built exactly around our workflows — including documentation we could actually understand.",
    author: "Jonas Bergmann",
    role: "Operations Manager",
    company: "GreenLog Solutions",
  },
  {
    quote:
      "The collaboration was transparent from day one: clear milestones, honest assessments, and a team that answered even critical questions openly.",
    author: "Christina Lang",
    role: "Founder",
    company: "BuildConnect GmbH",
  },
];

export function getTestimonials(locale: Locale): Testimonial[] {
  return locale === "de" ? de : en;
}
