import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import WhyUs from './pages/WhyUs';
import MissionVision from './pages/MissionVision';
import OurTeam from './pages/OurTeam';
import Portfolio from './pages/Portfolio';
import Architecture from './pages/Architecture';
import Careers from './pages/Careers';
import MobileApps from './pages/Services/MobileApps';
import ModernWeb from './pages/Services/ModernWeb';
import BackendApi from './pages/Services/BackendApi';
import DatabaseManagement from './pages/Services/DatabaseManagement';
import CloudOperations from './pages/Services/CloudOperations';
import BookCall from './pages/BookCall';
import ScrollToTop from './components/layout/ScrollToTop';

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen bg-brand-bg text-slate-900 font-sans selection:bg-brand-primary/30 selection:text-brand-primary overflow-x-hidden w-full relative">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/why-us" element={<WhyUs />} />
          <Route path="/mission" element={<MissionVision />} />
          <Route path="/team" element={<OurTeam />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/architecture" element={<Architecture />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/services/mobile-apps" element={<MobileApps />} />
          <Route path="/services/modern-web" element={<ModernWeb />} />
          <Route path="/services/backend-api" element={<BackendApi />} />
          <Route path="/services/database-management" element={<DatabaseManagement />} />
          <Route path="/services/cloud-operations" element={<CloudOperations />} />
          <Route path="/book-call" element={<BookCall />} />
        </Routes>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
