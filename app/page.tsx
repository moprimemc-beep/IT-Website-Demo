import { Hero } from "@/components/sections/Hero";
import { ClientsStrip } from "@/components/sections/ClientsStrip";
import { BrandStatement } from "@/components/sections/BrandStatement";
import { ServicesOverview } from "@/components/sections/ServicesOverview";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { StatsSection } from "@/components/sections/StatsSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { CaseStudiesPreview } from "@/components/sections/CaseStudiesPreview";
import { CTASection } from "@/components/sections/CTASection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ClientsStrip />
      <BrandStatement />
      <ServicesOverview />
      <StatsSection />
      <ProcessSection />
      <TestimonialsSection />
      <CaseStudiesPreview />
      <CTASection />
    </>
  );
}
