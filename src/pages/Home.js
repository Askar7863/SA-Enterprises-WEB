import React from 'react';
import HeroSection from '../components/HeroSection';
import BrandsSection from '../components/BrandsSection';
import FeaturedProducts from '../components/FeaturedProducts';
import TestimonialsSection from '../components/TestimonialsSection';
import StatsSection from '../components/StatsSection';

const Home = () => {
  return (
    <div>
      <HeroSection />
      <StatsSection />
      <BrandsSection />
      <FeaturedProducts />
      <TestimonialsSection />
    </div>
  );
};

export default Home;