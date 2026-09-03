import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TechTicker from './components/TechTicker';
import BentoGrid from './components/BentoGrid';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-brand-bg text-slate-100 font-sans selection:bg-brand-primary/30 selection:text-brand-accent">
      <Navbar />
      <main>
        <Hero />
        <TechTicker />
        <BentoGrid />
      </main>
      <Footer />
    </div>
  );
}

export default App;
