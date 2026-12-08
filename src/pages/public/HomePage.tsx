import { PublicNavbar } from '../../components/public/PublicNavbar';
import { HeroSection } from '../../components/public/HeroSection';
import { QuickActionCards } from '../../components/public/QuickActionCards';
import { SpecialtySection } from '../../components/public/SpecialtySection';
import { FeaturedDoctors } from '../../components/public/FeaturedDoctors';
import { HowItWorks } from '../../components/public/HowItWorks';
import { WhyYourClinic } from '../../components/public/WhyYourClinic';
import { AboutSection } from '../../components/public/AboutSection';
import { FAQSection } from '../../components/public/FAQSection';
import { FinalCTA } from '../../components/public/FinalCTA';
import { PublicFooter } from '../../components/public/PublicFooter';

export function HomePage() {
  return (
    <div className="pub min-h-screen">
      <PublicNavbar />
      <main className="pub-main">
        <HeroSection />
        <QuickActionCards />
        <SpecialtySection />
        <FeaturedDoctors />
        <HowItWorks />
        <WhyYourClinic />
        <AboutSection />
        <FAQSection />
        <FinalCTA />
      </main>
      <PublicFooter />
    </div>
  );
}
