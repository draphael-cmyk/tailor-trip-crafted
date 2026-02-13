import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CookieBanner from '@/components/CookieBanner';
import HeroSection from '@/components/sections/HeroSection';
import TrustBar from '@/components/sections/TrustBar';
import ReframeSection from '@/components/sections/ReframeSection';
import ItineraryCardsSection from '@/components/sections/ItineraryCardsSection';
import InvestmentSection from '@/components/sections/InvestmentSection';
import AtelierProcessSection from '@/components/sections/AtelierProcessSection';
import DeliverablesSection from '@/components/sections/DeliverablesSection';
import DiagnosticQuizSection from '@/components/sections/DiagnosticQuizSection';
import ExperiencesSection from '@/components/sections/ExperiencesSection';
import InteractiveMapSection from '@/components/sections/InteractiveMapSection';
import TestimonialsSection from '@/components/sections/TestimonialsSection';
import FAQSection from '@/components/sections/FAQSection';
import AboutSection from '@/components/sections/AboutSection';
import FinalCTASection from '@/components/sections/FinalCTASection';
import ContactFormSection from '@/components/sections/ContactFormSection';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <TrustBar />
        <ReframeSection />
        <ItineraryCardsSection />
        <InvestmentSection />
        <AtelierProcessSection />
        <DeliverablesSection />
        <DiagnosticQuizSection />
        <ExperiencesSection />
        <InteractiveMapSection />
        <TestimonialsSection />
        <FAQSection />
        <AboutSection />
        <FinalCTASection />
        <ContactFormSection />
      </main>
      <Footer />
      <CookieBanner />
    </div>
  );
};

export default Index;
