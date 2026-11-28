import ResponsiveCanvas from "@/components/ui/ResponsiveCanvas";
import Navbar from "@/components/sections/Navbar";
import HeroSection from "@/components/sections/HeroSection";
import StatsSection from "@/components/sections/StatsSection";
import SEOSection from "@/components/sections/SEOSection";
import PortfolioSection from "@/components/sections/PortfolioSection";
import TrustedBySection from "@/components/sections/TrustedBySection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import ChallengesSection from "@/components/sections/ChallengesSection";
import ServicesSection from "@/components/sections/ServicesSection";
import AISearchSection from "@/components/sections/AISearchSection";
import SuccessStoriesSection from "@/components/sections/SuccessStoriesSection";
import ReportingSection from "@/components/sections/ReportingSection";
import TeamSection from "@/components/sections/TeamSection";
import PartnershipSection from "@/components/sections/PartnershipSection";
import FAQSection from "@/components/sections/FAQSection";
import ContactSection from "@/components/sections/ContactSection";
import FooterSection from "@/components/sections/FooterSection";

export default function Home() {
  return (
    <ResponsiveCanvas designWidth={1920} designHeight={14392}>
      <Navbar />
      <HeroSection />
      <StatsSection />
      <SEOSection />
      <PortfolioSection />
      <TrustedBySection />
      <TestimonialsSection />
      <ChallengesSection />
      <ServicesSection />
      <AISearchSection />
      <SuccessStoriesSection />
      <ReportingSection />
      <TeamSection />
      <PartnershipSection />
      <FAQSection />
      <ContactSection />
      <FooterSection />
    </ResponsiveCanvas>
  );
}
