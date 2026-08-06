import { Hero } from "@/components/sections/Hero";
import { ClientsStrip } from "@/components/sections/ClientsStrip";
import { BrandStatement } from "@/components/sections/BrandStatement";
import { ServicesOverview } from "@/components/sections/ServicesOverview";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { StatsSection } from "@/components/sections/StatsSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { CaseStudiesPreview } from "@/components/sections/CaseStudiesPreview";
import { CTASection } from "@/components/sections/CTASection";
import { getDictionary } from "@/dictionaries";
import { resolveLocale } from "@/lib/i18n";

type Props = { params: Promise<{ lang: string }> };

export default async function HomePage({ params }: Props) {
  const lang = resolveLocale((await params).lang);
  const dict = getDictionary(lang);

  return (
    <>
      <Hero lang={lang} dict={dict} />
      <ClientsStrip dict={dict} />
      <BrandStatement dict={dict} />
      <ServicesOverview lang={lang} dict={dict} />
      <StatsSection lang={lang} dict={dict} />
      <ProcessSection lang={lang} dict={dict} />
      <TestimonialsSection lang={lang} dict={dict} />
      <CaseStudiesPreview lang={lang} dict={dict} />
      <CTASection lang={lang} dict={dict} />
    </>
  );
}
