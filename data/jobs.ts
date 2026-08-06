import { Home, Clock, GraduationCap, Laptop, HeartPulse, PartyPopper } from "lucide-react";
import type { JobOpening, Benefit } from "@/types";
import type { Locale } from "@/lib/i18n";

const jobsDe: JobOpening[] = [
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

const jobsEn: JobOpening[] = [
  {
    slug: "frontend-entwickler",
    title: "Frontend Developer",
    department: "Software Development",
    location: "Mannheim / Remote",
    type: "Full-time",
    description:
      "You'll build user interfaces for client projects and internal products — from individual components to complete applications.",
    requirements: [
      "Experience with React or comparable frontend frameworks",
      "Confident working with TypeScript",
      "An eye for interface detail and accessibility",
    ],
  },
  {
    slug: "backend-entwickler",
    title: "Backend Developer",
    department: "Software Development",
    location: "Mannheim / Remote",
    type: "Full-time",
    description:
      "You'll design and build APIs and backend systems for our clients' business software and SaaS projects.",
    requirements: [
      "Experience with a server-side language (e.g. TypeScript, Java, or Go)",
      "Understanding of database design and system architecture",
      "Interest in a clean, testable codebase",
    ],
  },
  {
    slug: "cloud-engineer",
    title: "Cloud Engineer",
    department: "Cloud Solutions",
    location: "Mannheim / Remote",
    type: "Full-time",
    description:
      "You'll plan and manage cloud infrastructure on Azure and AWS for our client projects.",
    requirements: [
      "Experience with Azure or AWS",
      "Knowledge of infrastructure as code",
      "Understanding of monitoring and operational reliability",
    ],
  },
  {
    slug: "cyber-security-engineer",
    title: "Cyber Security Engineer",
    department: "Cyber Security",
    location: "Mannheim",
    type: "Full-time",
    description:
      "You'll run security audits and penetration tests and help our clients build sustainable security processes.",
    requirements: [
      "Experience in penetration testing or SIEM operations",
      "A structured, well-documented way of working",
      "Enjoyment of detailed technical work",
    ],
  },
  {
    slug: "devops-engineer",
    title: "DevOps Engineer",
    department: "IT Consulting",
    location: "Mannheim / Remote",
    type: "Full-time",
    description:
      "You'll shape CI/CD pipelines and operational processes together with our development teams and clients.",
    requirements: [
      "Experience with CI/CD tooling",
      "Knowledge of containerization",
      "Strong communication with development teams",
    ],
  },
  {
    slug: "ui-ux-designer",
    title: "UI/UX Designer",
    department: "Design",
    location: "Mannheim / Remote",
    type: "Full-time",
    description:
      "You'll design interfaces for complex systems and make sure technical products stay easy to understand.",
    requirements: [
      "A portfolio of UI/UX work for digital products",
      "Confident with common design tools",
      "Experience working closely with development teams",
    ],
  },
  {
    slug: "praktikant",
    title: "IT Intern",
    department: "Various teams",
    location: "Mannheim",
    type: "Internship",
    description:
      "You'll support one of our teams for several months and work on real client projects.",
    requirements: [
      "Currently studying IT or computer science",
      "Basic knowledge in at least one relevant area",
      "An interest in working on real projects",
    ],
  },
];

const benefitsDe: Benefit[] = [
  { icon: Home, name: "Homeoffice", description: "Flexible Aufteilung zwischen Büro in Mannheim und Homeoffice." },
  { icon: Clock, name: "Flexible Arbeitszeiten", description: "Kernarbeitszeit statt starrem Stundenplan." },
  { icon: GraduationCap, name: "Weiterbildung", description: "Budget und Zeit für Schulungen, Konferenzen und Zertifizierungen." },
  { icon: Laptop, name: "Modernes Equipment", description: "Aktuelle Hardware nach Wahl, für Büro und Homeoffice." },
  { icon: HeartPulse, name: "Fitnesszuschuss", description: "Zuschuss zu Fitnessstudio oder Sportangeboten." },
  { icon: PartyPopper, name: "Team-Events", description: "Regelmäßige Team- und Unternehmensevents über das Jahr verteilt." },
];

const benefitsEn: Benefit[] = [
  { icon: Home, name: "Remote work", description: "A flexible mix of office time in Mannheim and working from home." },
  { icon: Clock, name: "Flexible hours", description: "Core hours instead of a rigid schedule." },
  { icon: GraduationCap, name: "Professional development", description: "Budget and time for training, conferences, and certifications." },
  { icon: Laptop, name: "Modern equipment", description: "Your choice of current hardware, for the office and at home." },
  { icon: HeartPulse, name: "Fitness allowance", description: "A contribution toward a gym membership or sports activities." },
  { icon: PartyPopper, name: "Team events", description: "Regular team and company events throughout the year." },
];

export function getJobs(locale: Locale): JobOpening[] {
  return locale === "de" ? jobsDe : jobsEn;
}

export function getBenefits(locale: Locale): Benefit[] {
  return locale === "de" ? benefitsDe : benefitsEn;
}
