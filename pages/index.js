import React from 'react';

import HeroSection from '../components/HeroSection';
import Navbar from '@/components/Navbar';
import SolarSolutionsSection from '@/components/Gallary';
import TestimonialsSection from '@/components/CustomerReview';
import FAQSection from '@/components/FAQSection ';
import NewsIntroSection from '@/components/NewsIntro';
import Footer from '@/components/Footer';


const Home = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <HeroSection />
      <SolarSolutionsSection />
      <TestimonialsSection />
      <FAQSection />
      <NewsIntroSection />
      <Footer />
    </div>
  );
};

export default Home;