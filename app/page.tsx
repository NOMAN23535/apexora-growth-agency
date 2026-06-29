import { Hero } from "@/components/home/Hero";
import { Marquee } from "@/components/home/Marquee";
import { TrustSection } from "@/components/home/TrustSection";
import { ServicesSection } from "@/components/home/ServicesSection";
import { FeaturedPortfolio } from "@/components/home/FeaturedPortfolio";
import { IndustriesSection } from "@/components/home/IndustriesSection";
import { WhyChoose } from "@/components/home/WhyChoose";
import { ProcessSection } from "@/components/home/ProcessSection";
import { Testimonials } from "@/components/home/Testimonials";
import { FaqSection } from "@/components/home/FaqSection";
import { FinalCta } from "@/components/home/FinalCta";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <TrustSection />
      <ServicesSection />
      <FeaturedPortfolio />
      <IndustriesSection />
      <WhyChoose />
      <ProcessSection />
      <Testimonials />
      <FaqSection />
      <FinalCta />
    </>
  );
}
