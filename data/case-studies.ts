import type { CaseStudy } from "@/types";
import type { Locale } from "@/lib/i18n";

// Hinweis: Nexora Systems ist ein fiktives Unternehmen. Alle Referenzkunden,
// Projekte und Ergebnisse in dieser Datei sind frei erfunden und dienen
// ausschließlich der Demonstration dieser Website-Vorlage.
// Note: Nexora Systems is a fictional company. All reference clients,
// projects and results in this file are made up and exist solely to
// demonstrate this website template.
const de: CaseStudy[] = [
  {
    slug: "technova-cloud-migration",
    client: "TechNova AG",
    industry: "Industrie",
    title: "Migration einer gewachsenen Serverlandschaft in die Cloud",
    description:
      "TechNova betrieb seine Produktionssysteme über Jahre auf physischer Infrastruktur an drei Standorten. Nexora Systems hat die Systemlandschaft analysiert, eine schrittweise Migration nach Microsoft Azure geplant und ohne Produktionsunterbrechung umgesetzt.",
    technologies: ["Microsoft Azure", "Cloud Migration", "DevOps"],
    result:
      "Konsolidierte Infrastruktur an einem zentralen Cloud-Standort mit einheitlichem Monitoring und planbaren Betriebskosten.",
    image: "/images/server-room.png",
  },
  {
    slug: "greenlog-prozessautomatisierung",
    client: "GreenLog Solutions",
    industry: "Logistik",
    title: "Automatisierung der Dokumentenverarbeitung im Frachtwesen",
    description:
      "Für GreenLog wurde ein System zur automatisierten Erfassung und Prüfung von Frachtdokumenten entwickelt, das manuelle Erfassungsschritte im Tagesgeschäft reduziert.",
    technologies: ["Dokumentenautomatisierung", "Machine Learning", "API-Entwicklung"],
    result:
      "Spürbar weniger manuelle Erfassungsaufwände im operativen Tagesgeschäft und schnellere Durchlaufzeiten bei Standardvorgängen.",
    image: "/images/office-devices-skyline.png",
  },
  {
    slug: "medisoft-plattform",
    client: "MediSoft Europe",
    industry: "Gesundheitswesen",
    title: "Individuelle Plattform für die interne Datenverwaltung",
    description:
      "MediSoft Europe benötigte eine sichere, intern betriebene Plattform zur strukturierten Verwaltung sensibler Fachdaten. Nexora Systems hat Architektur, Zugriffskonzept und Anwendung gemeinsam mit dem MediSoft-Team entwickelt.",
    technologies: ["Unternehmenssoftware", "Security Audits", "Private Cloud"],
    result:
      "Eine zentrale, rollenbasierte Plattform, die bestehende Prozesse abbildet, statt sie zu verkomplizieren.",
    image: "/images/security-shield.png",
  },
  {
    slug: "autovision-devops",
    client: "AutoVision Systems",
    industry: "Industrie",
    title: "Einführung einer DevOps-Struktur für die Softwareentwicklung",
    description:
      "AutoVision Systems wollte Releasezyklen verkürzen und Verantwortlichkeiten zwischen Entwicklung und Betrieb klären. Nexora Systems hat eine DevOps-Struktur konzipiert und das interne Team begleitet.",
    technologies: ["DevOps", "IT-Projektmanagement", "Cloud Migration"],
    result:
      "Kürzere, planbare Release-Zyklen und eine klar dokumentierte Verantwortungsstruktur zwischen den Teams.",
    image: "/images/hero-laptop-code.png",
  },
  {
    slug: "buildconnect-saas",
    client: "BuildConnect GmbH",
    industry: "Start-up",
    title: "Aufbau einer skalierbaren SaaS-Plattform ab dem ersten Release",
    description:
      "Für das Start-up BuildConnect wurde eine mandantenfähige SaaS-Plattform für die Baubranche von Grund auf entwickelt – mit Fokus auf eine Architektur, die von Anfang an mitwachsen kann.",
    technologies: ["SaaS-Lösungen", "API-Entwicklung", "Microsoft Azure"],
    result:
      "Eine produktionsreife Plattform zum Marktstart, ausgelegt auf wachsende Nutzerzahlen ohne größere Architekturwechsel.",
    image: "/images/office-lounge.png",
  },
];

const en: CaseStudy[] = [
  {
    slug: "technova-cloud-migration",
    client: "TechNova AG",
    industry: "Industry",
    title: "Migrating a grown server landscape to the cloud",
    description:
      "TechNova had run its production systems on physical infrastructure across three sites for years. Nexora Systems analyzed the system landscape, planned a phased migration to Microsoft Azure, and carried it out without any production downtime.",
    technologies: ["Microsoft Azure", "Cloud migration", "DevOps"],
    result:
      "Consolidated infrastructure in a single cloud location with unified monitoring and predictable operating costs.",
    image: "/images/server-room.png",
  },
  {
    slug: "greenlog-prozessautomatisierung",
    client: "GreenLog Solutions",
    industry: "Logistics",
    title: "Automating document processing in freight operations",
    description:
      "For GreenLog, we built a system for the automated capture and verification of freight documents, reducing manual data-entry steps in day-to-day operations.",
    technologies: ["Document automation", "Machine learning", "API development"],
    result:
      "Noticeably less manual data entry in daily operations and faster turnaround on standard processes.",
    image: "/images/office-devices-skyline.png",
  },
  {
    slug: "medisoft-plattform",
    client: "MediSoft Europe",
    industry: "Healthcare",
    title: "A custom platform for internal data management",
    description:
      "MediSoft Europe needed a secure, internally operated platform for structured management of sensitive specialist data. Nexora Systems developed the architecture, access model, and application together with the MediSoft team.",
    technologies: ["Business software", "Security audits", "Private cloud"],
    result:
      "A central, role-based platform that reflects existing processes instead of complicating them.",
    image: "/images/security-shield.png",
  },
  {
    slug: "autovision-devops",
    client: "AutoVision Systems",
    industry: "Industry",
    title: "Introducing a DevOps structure for software development",
    description:
      "AutoVision Systems wanted to shorten release cycles and clarify responsibilities between development and operations. Nexora Systems designed a DevOps structure and supported the internal team through the transition.",
    technologies: ["DevOps", "IT project management", "Cloud migration"],
    result:
      "Shorter, more predictable release cycles and a clearly documented split of responsibilities between teams.",
    image: "/images/hero-laptop-code.png",
  },
  {
    slug: "buildconnect-saas",
    client: "BuildConnect GmbH",
    industry: "Start-up",
    title: "Building a scalable SaaS platform from the first release",
    description:
      "For the start-up BuildConnect, we built a multi-tenant SaaS platform for the construction industry from the ground up — with an architecture designed to grow from day one.",
    technologies: ["SaaS products", "API development", "Microsoft Azure"],
    result:
      "A production-ready platform at market launch, built to handle growing user numbers without major architecture changes.",
    image: "/images/office-lounge.png",
  },
];

export function getCaseStudies(locale: Locale): CaseStudy[] {
  return locale === "de" ? de : en;
}
