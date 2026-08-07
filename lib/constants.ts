export const SITE = {
  name: "Nexora Systems GmbH",
  shortName: "Nexora Systems",
  claim: "Innovating Tomorrow. Securing Today.",
  description:
    "Nexora Systems entwickelt moderne Softwarelösungen, Cloud-Infrastrukturen und Cybersecurity-Konzepte für Unternehmen jeder Größe – von der ersten Beratung bis zur langfristigen Betreuung.",
  url: "https://www.nexora-systems.de",
  locale: "de_DE",
  foundingYear: 2022,
  employees: "85",
  industry: "Informationstechnologie",
} as const;

export const CONTACT = {
  address: {
    line1: "Nexora Systems GmbH",
    line2: "Innovationspark 12",
    line3: "68163 Mannheim",
    country: "Deutschland",
  },
  phone: "+49 621 55588100",
  phoneHref: "tel:+4962155588100",
  email: "info@nexora-systems.de",
  emailHref: "mailto:info@nexora-systems.de",
  support: "support@nexora-systems.de",
  supportHref: "mailto:support@nexora-systems.de",
  hours: "Montag – Freitag, 08:00 – 18:00 Uhr",
} as const;

// Demo/Platzhalter-Links – vor echtem Launch durch reale Profile ersetzen (siehe README).
export const SOCIAL = {
  linkedin: "https://www.linkedin.com/company/nexora-systems",
  github: "https://github.com/nexora-systems",
  x: "https://x.com/nexorasystems",
  youtube: "https://www.youtube.com/@nexora-systems",
  instagram: "https://www.instagram.com/nexora.systems",
} as const;

// Nav labels, footer link labels and CTA labels live in dictionaries/*.ts
// (locale-aware). Only the raw, locale-independent paths stay here. The
// footer's service links are built from the localized SERVICES data itself
// (see components/layout/Footer.tsx) rather than duplicated here.
export const PRIMARY_CTA_HREF = "/kontakt";
export const SECONDARY_CTA_HREF = "/leistungen";
