import { Code2, Cloud, ShieldCheck, BrainCircuit, Compass } from "lucide-react";
import type { ServiceItem } from "@/types";

export const SERVICES: ServiceItem[] = [
  {
    slug: "softwareentwicklung",
    icon: Code2,
    name: "Individuelle Softwareentwicklung",
    shortDescription:
      "Maßgeschneiderte Anwendungen, die zu Ihren Prozessen passen – nicht umgekehrt.",
    description:
      "Wir entwickeln Web- und Unternehmensanwendungen, mobile Apps und APIs, die exakt auf die Abläufe unserer Kunden zugeschnitten sind. Von der Konzeption über die Architektur bis zum laufenden Betrieb begleiten wir jedes Projekt mit einem festen Team.",
    benefits: [
      "Lösungen, die mit Ihrem Unternehmen mitwachsen",
      "Klare Architektur statt technischer Altlasten",
      "Ein Ansprechpartner-Team über den gesamten Lebenszyklus",
    ],
    technologies: [
      "Webanwendungen",
      "Unternehmenssoftware",
      "Mobile Apps",
      "API-Entwicklung",
      "SaaS-Lösungen",
    ],
    image: "/images/hero-laptop-code.png",
  },
  {
    slug: "cloud",
    icon: Cloud,
    name: "Cloud Solutions",
    shortDescription:
      "Migration, Betrieb und Absicherung Ihrer Infrastruktur in der Cloud.",
    description:
      "Ob Microsoft Azure, Amazon AWS oder Private Cloud – wir planen, migrieren und betreiben Cloud-Infrastrukturen, die auf Verfügbarkeit, Kosten und Sicherheit ausgelegt sind, inklusive durchdachter Backup-Konzepte.",
    benefits: [
      "Planbare Kosten durch saubere Architektur",
      "Migration ohne Betriebsunterbrechung",
      "Durchgängige Backup- und Recovery-Konzepte",
    ],
    technologies: [
      "Microsoft Azure",
      "Amazon AWS",
      "Private Cloud",
      "Cloud Migration",
      "Backup-Lösungen",
    ],
    image: "/images/cloud-solutions.png",
  },
  {
    slug: "security",
    icon: ShieldCheck,
    name: "Cyber Security",
    shortDescription:
      "Von der Schwachstellenanalyse bis zum laufenden Security-Betrieb.",
    description:
      "Wir identifizieren Risiken, bevor sie zum Problem werden: mit Penetration Testing, SIEM-Betrieb, Endpoint Security und Firewall-Management. Unser Managed-Security-Angebot übernimmt die laufende Überwachung.",
    benefits: [
      "Frühzeitiges Erkennen von Schwachstellen",
      "Kontinuierliche Überwachung statt punktueller Prüfung",
      "Klare Handlungsempfehlungen nach jedem Audit",
    ],
    technologies: [
      "Penetration Testing",
      "SIEM",
      "Endpoint Security",
      "Firewall Management",
      "Security Audits",
      "Managed Security",
    ],
    image: "/images/security-shield.png",
  },
  {
    slug: "ki-automatisierung",
    icon: BrainCircuit,
    name: "KI & Automatisierung",
    shortDescription:
      "Wiederkehrende Prozesse automatisieren, Daten nutzbar machen.",
    description:
      "Wir entwickeln KI-Assistenten, Chatbots und Automatisierungslösungen für Dokumentenverarbeitung und wiederkehrende Abläufe – konkret auf den jeweiligen Anwendungsfall zugeschnitten, nicht als generische Blackbox.",
    benefits: [
      "Weniger manueller Aufwand bei wiederkehrenden Aufgaben",
      "Nachvollziehbare, dokumentierte Automatisierungslogik",
      "Schrittweise Einführung statt Big-Bang-Umstellung",
    ],
    technologies: [
      "KI-Assistenten",
      "Chatbots",
      "Dokumentenautomatisierung",
      "Machine Learning",
      "Prozessautomatisierung",
    ],
    image: "/images/office-devices-skyline.png",
  },
  {
    slug: "consulting",
    icon: Compass,
    name: "IT Consulting",
    shortDescription:
      "Strategische Begleitung für digitale Transformation und IT-Infrastruktur.",
    description:
      "Wir beraten bei Infrastrukturplanung, DevOps-Einführung und IT-Projektmanagement – als Sparringpartner für Entscheidungen, die über ein einzelnes Projekt hinaus wirken.",
    benefits: [
      "Unabhängige Einschätzung vor der Investition",
      "Erfahrung aus Projekten unterschiedlichster Branchen",
      "Begleitung von der Planung bis zur Umsetzung",
    ],
    technologies: [
      "Digitale Transformation",
      "Infrastrukturplanung",
      "DevOps",
      "IT-Projektmanagement",
      "Digitalisierung",
    ],
    image: "/images/office-lounge.png",
  },
];
