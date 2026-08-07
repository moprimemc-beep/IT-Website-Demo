import type { ProcessStepItem } from "@/types";
import type { Locale } from "@/lib/i18n";

const de: ProcessStepItem[] = [
  {
    number: "01",
    title: "Analyse",
    description: "Wir verstehen Ihre bestehende Systemlandschaft, Ziele und Rahmenbedingungen, bevor wir eine Empfehlung aussprechen.",
  },
  {
    number: "02",
    title: "Konzept",
    description: "Gemeinsam entwickeln wir eine Architektur und Roadmap, die zu Budget, Zeitrahmen und Team passt.",
  },
  {
    number: "03",
    title: "Implementierung",
    description: "Unser Team setzt die Lösung in klar abgestimmten Etappen um – mit regelmäßigen Zwischenständen.",
  },
  {
    number: "04",
    title: "Nutzung",
    description: "Nach dem Go-Live begleiten wir die Einführung, schulen Teams und passen Feinheiten an den echten Betrieb an.",
  },
  {
    number: "05",
    title: "Support",
    description: "Wir betreuen die Lösung langfristig – von Weiterentwicklung bis zum laufenden Security- und Infrastruktur-Support.",
  },
];

const en: ProcessStepItem[] = [
  {
    number: "01",
    title: "Analysis",
    description: "We understand your existing systems, goals, and constraints before making any recommendation.",
  },
  {
    number: "02",
    title: "Concept",
    description: "Together we develop an architecture and roadmap that fits your budget, timeline, and team.",
  },
  {
    number: "03",
    title: "Implementation",
    description: "Our team implements the solution in clearly agreed stages — with regular check-ins along the way.",
  },
  {
    number: "04",
    title: "Adoption",
    description: "After go-live, we support the rollout, train teams, and fine-tune details against real-world operation.",
  },
  {
    number: "05",
    title: "Support",
    description: "We support the solution long-term — from ongoing development to security and infrastructure support.",
  },
];

export function getProcessSteps(locale: Locale): ProcessStepItem[] {
  return locale === "de" ? de : en;
}
