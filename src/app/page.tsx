import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { LogosSection } from "@/components/sections/LogosSection";
import { BenefitsSection } from "@/components/sections/BenefitsSection";
import { ProgramsSection } from "@/components/sections/ProgramsSection";
import { CourseSegmentationSection } from "@/components/sections/CourseSegmentationSection";
import { WhyChooseSection } from "@/components/sections/WhyChooseSection";
import { CATSection } from "@/components/sections/CATSection";
import { HowItWorksSection } from "@/components/sections/HowItWorksSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { FAQSection } from "@/components/sections/FAQSection";
import { CTASection } from "@/components/sections/CTASection";
import { EnquireModal } from "@/components/forms/EnquireModal";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        {/* 1. Home */}
        <HeroSection />
        {/* 2. Stats + 3. Clients */}
        <LogosSection />
        {/* 4. Accredian Edge */}
        <WhyChooseSection />
        {/* 5. Domain Expertise (CAT nav link) */}
        <ProgramsSection />
        {/* 6. Course Segmentation */}
        <CourseSegmentationSection />
        {/* 7. Who Should Join */}
        <BenefitsSection />
        {/* 7. CAT Framework */}
        <CATSection />
        {/* 8. How It Works */}
        <HowItWorksSection />
        {/* 9. FAQs */}
        <FAQSection />
        {/* 10. Testimonials */}
        <TestimonialsSection />
        {/* 11. Contact CTA */}
        <CTASection />
      </main>
      <Footer />
      <EnquireModal />
    </div>
  );
}
