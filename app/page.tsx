import { HeroSection } from "@/components/sections/HeroSection";
import { ServicesOverviewEnhanced } from "@/components/sections/ServicesOverviewEnhanced";
import { StatsSection } from "@/components/sections/StatsSection";
import { PortfolioPreview } from "@/components/sections/PortfolioPreview";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { CTASection } from "@/components/sections/CTASection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <ServicesOverviewEnhanced />
      <StatsSection />
      <PortfolioPreview />
      <TestimonialsSection />
      <CTASection />
    </>
  );
}

