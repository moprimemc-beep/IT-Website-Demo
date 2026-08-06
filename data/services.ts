import { Code2, Cloud, ShieldCheck, BrainCircuit, Compass } from "lucide-react";
import type { ServiceItem } from "@/types";
import type { Locale } from "@/lib/i18n";

const de: ServiceItem[] = [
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

const en: ServiceItem[] = [
  {
    slug: "softwareentwicklung",
    icon: Code2,
    name: "Custom Software Development",
    shortDescription:
      "Tailor-made applications that fit your processes — not the other way around.",
    description:
      "We build web and business applications, mobile apps, and APIs shaped exactly around our clients' workflows. From concept through architecture to ongoing operations, a fixed team stays with every project.",
    benefits: [
      "Solutions that grow alongside your company",
      "Clean architecture instead of technical debt",
      "One point-of-contact team across the entire lifecycle",
    ],
    technologies: [
      "Web applications",
      "Business software",
      "Mobile apps",
      "API development",
      "SaaS products",
    ],
    image: "/images/hero-laptop-code.png",
  },
  {
    slug: "cloud",
    icon: Cloud,
    name: "Cloud Solutions",
    shortDescription:
      "Migrating, running, and securing your infrastructure in the cloud.",
    description:
      "Whether it's Microsoft Azure, Amazon AWS, or a private cloud — we plan, migrate, and operate cloud infrastructure designed for availability, cost, and security, including well thought-out backup concepts.",
    benefits: [
      "Predictable costs through clean architecture",
      "Migration without business interruption",
      "End-to-end backup and recovery concepts",
    ],
    technologies: [
      "Microsoft Azure",
      "Amazon AWS",
      "Private cloud",
      "Cloud migration",
      "Backup solutions",
    ],
    image: "/images/cloud-solutions.png",
  },
  {
    slug: "security",
    icon: ShieldCheck,
    name: "Cyber Security",
    shortDescription:
      "From vulnerability analysis to ongoing security operations.",
    description:
      "We identify risks before they become a problem: through penetration testing, SIEM operations, endpoint security, and firewall management. Our managed security offering takes care of ongoing monitoring.",
    benefits: [
      "Early detection of vulnerabilities",
      "Continuous monitoring instead of one-off checks",
      "Clear, actionable recommendations after every audit",
    ],
    technologies: [
      "Penetration testing",
      "SIEM",
      "Endpoint security",
      "Firewall management",
      "Security audits",
      "Managed security",
    ],
    image: "/images/security-shield.png",
  },
  {
    slug: "ki-automatisierung",
    icon: BrainCircuit,
    name: "AI & Automation",
    shortDescription:
      "Automating recurring processes and making data usable.",
    description:
      "We build AI assistants, chatbots, and automation solutions for document processing and recurring workflows — shaped concretely around the specific use case, not delivered as a generic black box.",
    benefits: [
      "Less manual effort on recurring tasks",
      "Traceable, documented automation logic",
      "Step-by-step rollout instead of a big-bang switch",
    ],
    technologies: [
      "AI assistants",
      "Chatbots",
      "Document automation",
      "Machine learning",
      "Process automation",
    ],
    image: "/images/office-devices-skyline.png",
  },
  {
    slug: "consulting",
    icon: Compass,
    name: "IT Consulting",
    shortDescription:
      "Strategic guidance for digital transformation and IT infrastructure.",
    description:
      "We advise on infrastructure planning, DevOps adoption, and IT project management — acting as a sparring partner for decisions that reach beyond a single project.",
    benefits: [
      "An independent view before you invest",
      "Experience across a wide range of industries",
      "Support from planning through implementation",
    ],
    technologies: [
      "Digital transformation",
      "Infrastructure planning",
      "DevOps",
      "IT project management",
      "Digitalization",
    ],
    image: "/images/office-lounge.png",
  },
];

export function getServices(locale: Locale): ServiceItem[] {
  return locale === "de" ? de : en;
}
