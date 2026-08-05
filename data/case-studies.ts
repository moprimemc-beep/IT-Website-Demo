import type { CaseStudy } from "@/types";

// Hinweis: Nexora Systems ist ein fiktives Unternehmen. Alle Referenzkunden,
// Projekte und Ergebnisse in dieser Datei sind frei erfunden und dienen
// ausschließlich der Demonstration dieser Website-Vorlage.
export const CASE_STUDIES: CaseStudy[] = [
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
