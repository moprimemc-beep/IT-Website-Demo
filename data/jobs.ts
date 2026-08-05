import { Home, Clock, GraduationCap, Laptop, HeartPulse, PartyPopper } from "lucide-react";
import type { JobOpening, Benefit } from "@/types";

export const JOBS: JobOpening[] = [
  {
    slug: "frontend-entwickler",
    title: "Frontend Entwickler (m/w/d)",
    department: "Softwareentwicklung",
    location: "Mannheim / Remote",
    type: "Vollzeit",
    description:
      "Du baust Benutzeroberflächen für Kundenprojekte und interne Produkte – von der Komponente bis zur vollständigen Anwendung.",
    requirements: [
      "Erfahrung mit React oder vergleichbaren Frontend-Frameworks",
      "Sicherer Umgang mit TypeScript",
      "Gespür für Interface-Details und Barrierefreiheit",
    ],
  },
  {
    slug: "backend-entwickler",
    title: "Backend Entwickler (m/w/d)",
    department: "Softwareentwicklung",
    location: "Mannheim / Remote",
    type: "Vollzeit",
    description:
      "Du konzipierst und entwickelst APIs und Backend-Systeme für Unternehmenssoftware und SaaS-Projekte unserer Kunden.",
    requirements: [
      "Erfahrung in einer serverseitigen Sprache (z. B. TypeScript, Java oder Go)",
      "Verständnis für Datenbankdesign und Systemarchitektur",
      "Interesse an sauberer, testbarer Codebasis",
    ],
  },
  {
    slug: "cloud-engineer",
    title: "Cloud Engineer (m/w/d)",
    department: "Cloud Solutions",
    location: "Mannheim / Remote",
    type: "Vollzeit",
    description:
      "Du planst und betreust Cloud-Infrastrukturen auf Azure und AWS für unsere Kundenprojekte.",
    requirements: [
      "Erfahrung mit Azure oder AWS",
      "Kenntnisse in Infrastructure as Code",
      "Verständnis für Monitoring und Betriebssicherheit",
    ],
  },
  {
    slug: "cyber-security-engineer",
    title: "Cyber Security Engineer (m/w/d)",
    department: "Cyber Security",
    location: "Mannheim",
    type: "Vollzeit",
    description:
      "Du führst Security Audits und Penetration Tests durch und unterstützt unsere Kunden beim Aufbau nachhaltiger Security-Prozesse.",
    requirements: [
      "Erfahrung im Bereich Penetration Testing oder SIEM-Betrieb",
      "Strukturierte, dokumentierte Arbeitsweise",
      "Freude an technischer Detailarbeit",
    ],
  },
  {
    slug: "devops-engineer",
    title: "DevOps Engineer (m/w/d)",
    department: "IT Consulting",
    location: "Mannheim / Remote",
    type: "Vollzeit",
    description:
      "Du gestaltest CI/CD-Pipelines und Betriebsprozesse gemeinsam mit unseren Entwicklungsteams und Kunden.",
    requirements: [
      "Erfahrung mit CI/CD-Werkzeugen",
      "Kenntnisse in Containerisierung",
      "Kommunikationsstärke im Austausch mit Entwicklungsteams",
    ],
  },
  {
    slug: "ui-ux-designer",
    title: "UI/UX Designer (m/w/d)",
    department: "Design",
    location: "Mannheim / Remote",
    type: "Vollzeit",
    description:
      "Du gestaltest Interfaces für komplexe Systeme und sorgst dafür, dass technische Produkte verständlich bleiben.",
    requirements: [
      "Portfolio mit UI/UX-Arbeiten für digitale Produkte",
      "Sicherer Umgang mit gängigen Design-Werkzeugen",
      "Erfahrung in enger Zusammenarbeit mit Entwicklungsteams",
    ],
  },
  {
    slug: "praktikant",
    title: "Praktikant (m/w/d) IT",
    department: "Verschiedene Teams",
    location: "Mannheim",
    type: "Praktikum",
    description:
      "Du unterstützt eines unserer Teams für mehrere Monate und arbeitest an echten Kundenprojekten mit.",
    requirements: [
      "Laufendes Studium im IT- oder Informatik-Umfeld",
      "Grundkenntnisse in mindestens einem relevanten Themenfeld",
      "Lust, in echten Projekten mitzuarbeiten",
    ],
  },
];

export const BENEFITS: Benefit[] = [
  { icon: Home, name: "Homeoffice", description: "Flexible Aufteilung zwischen Büro in Mannheim und Homeoffice." },
  { icon: Clock, name: "Flexible Arbeitszeiten", description: "Kernarbeitszeit statt starrem Stundenplan." },
  { icon: GraduationCap, name: "Weiterbildung", description: "Budget und Zeit für Schulungen, Konferenzen und Zertifizierungen." },
  { icon: Laptop, name: "Modernes Equipment", description: "Aktuelle Hardware nach Wahl, für Büro und Homeoffice." },
  { icon: HeartPulse, name: "Fitnesszuschuss", description: "Zuschuss zu Fitnessstudio oder Sportangeboten." },
  { icon: PartyPopper, name: "Team-Events", description: "Regelmäßige Team- und Unternehmensevents über das Jahr verteilt." },
];
