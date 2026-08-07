import type { Stat, Certification } from "@/types";
import type { Locale } from "@/lib/i18n";

const statsDe: Stat[] = [
  { value: "350+", label: "abgeschlossene Projekte" },
  { value: "85", label: "Mitarbeiter:innen" },
  { value: "14", label: "Länder mit aktiven Kunden" },
  { value: "98 %", label: "Kundenzufriedenheit" },
  { value: "24/7", label: "Support-Erreichbarkeit" },
  { value: "2022", label: "gegründet in Mannheim" },
];

const statsEn: Stat[] = [
  { value: "350+", label: "completed projects" },
  { value: "85", label: "employees" },
  { value: "14", label: "countries with active clients" },
  { value: "98%", label: "client satisfaction" },
  { value: "24/7", label: "support availability" },
  { value: "2022", label: "founded in Mannheim" },
];

const certificationsDe: Certification[] = [
  {
    name: "Microsoft Solutions Partner",
    description: "Kompetenz im Bereich Microsoft Cloud- und Infrastrukturlösungen.",
  },
  {
    name: "AWS Partner",
    description: "Erfahrung in Architektur und Betrieb von AWS-Umgebungen.",
  },
  {
    name: "Cisco Partner",
    description: "Netzwerk- und Security-Lösungen auf Basis von Cisco-Technologien.",
  },
  {
    name: "ISO 9001",
    description: "Qualitätsmanagement nach internationalem Standard.",
  },
  {
    name: "ISO 27001",
    description: "Informationssicherheits-Managementsystem nach internationalem Standard.",
  },
];

const certificationsEn: Certification[] = [
  {
    name: "Microsoft Solutions Partner",
    description: "Proven expertise in Microsoft cloud and infrastructure solutions.",
  },
  {
    name: "AWS Partner",
    description: "Experience architecting and operating AWS environments.",
  },
  {
    name: "Cisco Partner",
    description: "Network and security solutions built on Cisco technology.",
  },
  {
    name: "ISO 9001",
    description: "Quality management certified to an international standard.",
  },
  {
    name: "ISO 27001",
    description: "Information security management system certified to an international standard.",
  },
];

export function getStats(locale: Locale): Stat[] {
  return locale === "de" ? statsDe : statsEn;
}

export function getCertifications(locale: Locale): Certification[] {
  return locale === "de" ? certificationsDe : certificationsEn;
}
