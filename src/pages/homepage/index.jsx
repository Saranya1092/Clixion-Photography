import React, { useEffect } from 'react';
import Header from '../../components/ui/Header';
import HeroGallery from './components/HeroGallery';
import IntroductionSection from './components/IntroductionSection';
import FeaturedPortfolio from './components/FeaturedPortfolio';
import ServicesOverview from './components/ServicesOverview';
import TestimonialsSection from './components/TestimonialsSection';
import CallToAction from './components/CallToAction';
import Footer from './components/Footer';

const Homepage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        <HeroGallery />
        <IntroductionSection />
        <FeaturedPortfolio />
        <ServicesOverview />
        <TestimonialsSection />
        <CallToAction />
      </main>
      <Footer />
    </div>
  );
};

export default Homepage;