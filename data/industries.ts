import type { Industry } from "@/types";
import type { Locale } from "@/lib/i18n";

const de: Industry[] = [
  {
    name: "Mittelständische Unternehmen",
    description: "Digitalisierung und Softwareprojekte, die zur gewachsenen IT-Landschaft passen.",
  },
  {
    name: "Industrie",
    description: "Vernetzte Systeme, Automatisierung und Cloud-Anbindung für Produktionsumgebungen.",
  },
  {
    name: "Gesundheitswesen",
    description: "Sichere, zuverlässige Softwarelösungen für sensible Daten und Prozesse.",
  },
  {
    name: "Logistik",
    description: "Prozessautomatisierung und Systemintegration entlang der gesamten Lieferkette.",
  },
  {
    name: "Start-ups",
    description: "Skalierbare Plattformen und Cloud-Architekturen ab dem ersten Release.",
  },
  {
    name: "Öffentliche Einrichtungen",
    description: "Verlässliche IT-Infrastruktur und Sicherheitskonzepte für den öffentlichen Sektor.",
  },
];

const en: Industry[] = [
  {
    name: "Mid-sized companies",
    description: "Digitalization and software projects that fit an already-grown IT landscape.",
  },
  {
    name: "Industry",
    description: "Connected systems, automation, and cloud connectivity for production environments.",
  },
  {
    name: "Healthcare",
    description: "Secure, reliable software solutions for sensitive data and processes.",
  },
  {
    name: "Logistics",
    description: "Process automation and system integration across the entire supply chain.",
  },
  {
    name: "Start-ups",
    description: "Scalable platforms and cloud architecture from the very first release.",
  },
  {
    name: "Public institutions",
    description: "Reliable IT infrastructure and security concepts for the public sector.",
  },
];

export function getIndustries(locale: Locale): Industry[] {
  return locale === "de" ? de : en;
}
