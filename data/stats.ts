import type { Stat, Certification } from "@/types";

export const STATS: Stat[] = [
  { value: "350+", label: "abgeschlossene Projekte" },
  { value: "85", label: "Mitarbeiter:innen" },
  { value: "14", label: "Länder mit aktiven Kunden" },
  { value: "98 %", label: "Kundenzufriedenheit" },
  { value: "24/7", label: "Support-Erreichbarkeit" },
  { value: "2022", label: "gegründet in Mannheim" },
];

export const CERTIFICATIONS: Certification[] = [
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
