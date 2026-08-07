import type { TeamMember } from "@/types";
import type { Locale } from "@/lib/i18n";

const de: TeamMember[] = [
  {
    name: "Daniel Weber",
    role: "CEO",
    bio: "Daniel hat Nexora Systems 2022 gegründet und verantwortet die strategische Ausrichtung des Unternehmens. Vor Nexora war er in leitenden Positionen in der IT-Beratung tätig.",
    initials: "DW",
  },
  {
    name: "Sophia Keller",
    role: "CTO",
    bio: "Sophia verantwortet die technologische Architektur bei Nexora Systems und sorgt dafür, dass Cloud-, Security- und Softwareprojekte auf einem gemeinsamen technischen Fundament stehen.",
    initials: "SK",
  },
  {
    name: "Leon Fischer",
    role: "Lead Developer",
    bio: "Leon leitet die Entwicklungsteams und begleitet Kundenprojekte von der Architektur bis zum produktiven Betrieb.",
    initials: "LF",
  },
  {
    name: "Julia Hartmann",
    role: "Cloud Architect",
    bio: "Julia plant und betreut Cloud-Infrastrukturen auf Azure, AWS und in Private-Cloud-Umgebungen – mit Fokus auf Stabilität und Kosteneffizienz.",
    initials: "JH",
  },
  {
    name: "Max Schneider",
    role: "Cyber Security Specialist",
    bio: "Max verantwortet Penetration Tests, Security Audits und den laufenden Betrieb der Managed-Security-Angebote von Nexora Systems.",
    initials: "MS",
  },
  {
    name: "Emma Vogel",
    role: "UX/UI Designer",
    bio: "Emma gestaltet Benutzeroberflächen, die komplexe Systeme verständlich machen – von ersten Wireframes bis zum finalen Interface.",
    initials: "EV",
  },
];

const en: TeamMember[] = [
  {
    name: "Daniel Weber",
    role: "CEO",
    bio: "Daniel founded Nexora Systems in 2022 and is responsible for the company's strategic direction. Before Nexora, he held senior positions in IT consulting.",
    initials: "DW",
  },
  {
    name: "Sophia Keller",
    role: "CTO",
    bio: "Sophia is responsible for Nexora Systems' technology architecture and makes sure cloud, security, and software projects rest on a shared technical foundation.",
    initials: "SK",
  },
  {
    name: "Leon Fischer",
    role: "Lead Developer",
    bio: "Leon leads the development teams and guides client projects from architecture through production operation.",
    initials: "LF",
  },
  {
    name: "Julia Hartmann",
    role: "Cloud Architect",
    bio: "Julia plans and manages cloud infrastructure on Azure, AWS, and in private cloud environments — with a focus on stability and cost efficiency.",
    initials: "JH",
  },
  {
    name: "Max Schneider",
    role: "Cyber Security Specialist",
    bio: "Max is responsible for penetration tests, security audits, and the ongoing operation of Nexora Systems' managed security offerings.",
    initials: "MS",
  },
  {
    name: "Emma Vogel",
    role: "UX/UI Designer",
    bio: "Emma designs interfaces that make complex systems understandable — from first wireframes to the final interface.",
    initials: "EV",
  },
];

export function getTeam(locale: Locale): TeamMember[] {
  return locale === "de" ? de : en;
}
