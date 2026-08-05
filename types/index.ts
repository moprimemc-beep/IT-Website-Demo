import type { LucideIcon } from "lucide-react";

export interface ServiceItem {
  slug: string;
  icon: LucideIcon;
  name: string;
  shortDescription: string;
  description: string;
  benefits: string[];
  technologies: string[];
  image: string;
}

export interface CoreFeature {
  number: string;
  title: string;
  description: string;
  benefit: string;
}

export interface Industry {
  name: string;
  description: string;
}

export interface Stat {
  value: string;
  label: string;
}

export interface Certification {
  name: string;
  description: string;
}

export interface CompanyValue {
  icon: LucideIcon;
  name: string;
  description: string;
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  initials: string;
}

export interface ProcessStepItem {
  number: string;
  title: string;
  description: string;
}

export interface CaseStudy {
  slug: string;
  client: string;
  industry: string;
  title: string;
  description: string;
  technologies: string[];
  result: string;
  image: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
}

export interface JobOpening {
  slug: string;
  title: string;
  department: string;
  location: string;
  type: string;
  description: string;
  requirements: string[];
}

export interface Benefit {
  icon: LucideIcon;
  name: string;
  description: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readingTime: string;
  author: string;
  content: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
}
