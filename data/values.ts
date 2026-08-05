import { Lightbulb, Gem, ShieldCheck, Leaf, Eye, Users } from "lucide-react";
import type { CompanyValue } from "@/types";

export const VALUES: CompanyValue[] = [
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
