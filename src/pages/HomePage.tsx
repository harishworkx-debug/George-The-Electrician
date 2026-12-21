import { SEO } from "@/components/SEO";
import { Hero } from "@/components/home/Hero";
import { TrustBadges } from "@/components/home/TrustBadges";
import { ServicesGrid } from "@/components/home/ServicesGrid";
import { StatsSection } from "@/components/home/StatsSection";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { ProcessSection } from "@/components/home/ProcessSection";
import { CommonProblems } from "@/components/home/CommonProblems";
import { Testimonials } from "@/components/home/Testimonials";
import { ServiceAreas } from "@/components/home/ServiceAreas";
import { HomeFAQ } from "@/components/home/HomeFAQ";
import { AreaQuickLinks } from "@/components/home/AreaQuickLinks";
import { ContactSection } from "@/components/home/ContactSection";
import { CTABanner } from "@/components/CTABanner";
import { buildFAQSchema } from "@/components/SEO";
import { homeFAQs } from "@/data/business";
import { Gallery } from "@/components/home/Gallery";
import { AboutSection } from "@/components/home/AboutSection";

export default function HomePage() {
  return (
    <>
      <SEO
        title="Electrician in Glendale, CA | George The Electrician"
        description="Looking for an electrician in Glendale, CA? Contact George The Electrician for residential electrical repairs, panel upgrades, EV charger installation and emergency electrical services. Call today."
        canonical="/"
        schema={[buildFAQSchema(homeFAQs)]}
      />
      <Hero />
      <TrustBadges />
      <ServicesGrid />
      <Gallery />
      <AboutSection />
      <StatsSection />
      <WhyChooseUs />
      <ProcessSection />
      <CommonProblems />
      <Testimonials />
      <ServiceAreas />
      <HomeFAQ />
      <AreaQuickLinks />
      <CTABanner />
      <ContactSection />
    </>
  );
}
