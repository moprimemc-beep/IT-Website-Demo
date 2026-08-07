import { Lightbulb, Gem, ShieldCheck, Leaf, Eye, Users } from "lucide-react";
import type { CompanyValue } from "@/types";
import type { Locale } from "@/lib/i18n";

const de: CompanyValue[] = [
  {
    icon: Lightbulb,
    name: "Innovation",
    description: "Wir setzen auf zeitgemäße Technologien, statt Bestehendes nur zu verwalten.",
  },
  {
    icon: Gem,
    name: "Qualität",
    description: "Sauberer Code und durchdachte Architektur sind für uns kein Extra, sondern Standard.",
  },
  {
    icon: ShieldCheck,
    name: "Vertrauen",
    description: "Wir sagen, was wir tun – und tun, was wir sagen. Auch wenn es unbequem ist.",
  },
  {
    icon: Leaf,
    name: "Nachhaltigkeit",
    description: "Wir planen Systeme für den langfristigen Betrieb, nicht für den schnellen Launch.",
  },
  {
    icon: Eye,
    name: "Transparenz",
    description: "Klare Kommunikation über Fortschritt, Risiken und Kosten – während des gesamten Projekts.",
  },
  {
    icon: Users,
    name: "Teamwork",
    description: "Gute Software entsteht im Team – bei uns genauso wie gemeinsam mit unseren Kund:innen.",
  },
];

const en: CompanyValue[] = [
  {
    icon: Lightbulb,
    name: "Innovation",
    description: "We invest in modern technology instead of just maintaining what already exists.",
  },
  {
    icon: Gem,
    name: "Quality",
    description: "Clean code and well thought-out architecture aren't a bonus for us — they're the standard.",
  },
  {
    icon: ShieldCheck,
    name: "Trust",
    description: "We say what we do — and do what we say. Even when it's inconvenient.",
  },
  {
    icon: Leaf,
    name: "Sustainability",
    description: "We design systems for long-term operation, not for a quick launch.",
  },
  {
    icon: Eye,
    name: "Transparency",
    description: "Clear communication about progress, risks, and costs — throughout the entire project.",
  },
  {
    icon: Users,
    name: "Teamwork",
    description: "Good software is built as a team — within ours, and together with our clients.",
  },
];

export function getValues(locale: Locale): CompanyValue[] {
  return locale === "de" ? de : en;
}
