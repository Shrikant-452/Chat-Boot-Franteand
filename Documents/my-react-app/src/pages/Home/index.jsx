import React from 'react';
import Hero from './components/Hero';
import TechTicker from './components/TechTicker';
import WhyChooseUs from './components/WhyChooseUs';
import PortfolioPreview from './components/PortfolioPreview';
import BentoGrid from './components/BentoGrid';

const Home = () => {
  return (
    <main>
      <Hero />
      <TechTicker />
      <WhyChooseUs />
      <PortfolioPreview />
      <BentoGrid />
    </main>
  );
};

export default Home;
