import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, ArrowRight, Menu, X, ChevronDown, Smartphone, Globe, Database, Cloud } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { Link } from 'react-router-dom';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState(null);
  const [activeMobileMenu, setActiveMobileMenu] = useState(null);
  
  const mobileTimeoutRef = React.useRef(null);
  const timeoutRef = React.useRef(null);

  const handleMouseEnter = (menu) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setActiveMenu(menu);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setActiveMenu(null);
    }, 300);
  };

  const handleMobileMouseEnter = () => {
    if (mobileTimeoutRef.current) clearTimeout(mobileTimeoutRef.current);
    setMobileMenuOpen(true);
  };

  const handleMobileMouseLeave = () => {
    mobileTimeoutRef.current = setTimeout(() => {
      setMobileMenuOpen(false);
    }, 300);
  };

  return (
    <div className="fixed top-0 inset-x-0 z-50 w-full bg-white/90 backdrop-blur-2xl border-b border-slate-200/60 shadow-sm transition-all duration-300">
      {/* Premium Top Gradient Strip */}
      <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-brand-primary via-brand-accent to-brand-primary opacity-90" />
      
      <motion.nav 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 20 }}
        className="w-full max-w-7xl mx-auto px-6 py-4 flex items-center justify-between"
      >
        {/* Left: Brand */}
        <Link to="/" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-accent to-brand-primary flex items-center justify-center shadow-lg shadow-brand-primary/20">
            <Terminal className="text-white w-5 h-5" />
          </div>
          <span className="font-extrabold text-xl tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-slate-900 to-slate-700">
            Coding Kingdam
          </span>
        </Link>

        {/* Center: Links */}
        <div className="hidden md:flex items-center gap-2 lg:gap-8">
          
          <div className="relative" onMouseEnter={() => handleMouseEnter('services')} onMouseLeave={handleMouseLeave}>
            <button className="flex items-center gap-1.5 px-4 py-2.5 text-base font-semibold text-slate-600 hover:text-brand-primary hover:bg-slate-50 rounded-full transition-all duration-200">
              Services <ChevronDown className="w-4 h-4 opacity-50" />
            </button>
            <AnimatePresence>
              {activeMenu === 'services' && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  transition={{ type: "spring", stiffness: 300, damping: 25 }}
                  className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-[90vw] lg:w-[700px] bg-white/95 backdrop-blur-xl rounded-2xl p-4 grid grid-cols-1 sm:grid-cols-3 gap-4 border border-slate-200 shadow-xl shadow-slate-200/50"
                >
                  <div className="col-span-1 space-y-4">
                    <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider ml-2">Core Development</h4>
                    <Link to="/services/mobile-apps" onClick={() => { window.scrollTo({ top: 0, behavior: 'smooth' }); setActiveMenu(null); }} className="flex items-start gap-3 p-2 rounded-xl hover:bg-slate-100 transition-colors group">
                      <div className="p-2 rounded-lg bg-blue-100 text-blue-600 group-hover:bg-blue-500 group-hover:text-white transition-colors">
                        <Smartphone className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-slate-900">Mobile Apps</div>
                        <div className="text-[10px] text-slate-500 mt-0.5 leading-tight">iOS, Android & React Native</div>
                      </div>
                    </Link>
                    <Link to="/services/modern-web" onClick={() => { window.scrollTo({ top: 0, behavior: 'smooth' }); setActiveMenu(null); }} className="flex items-start gap-3 p-2 rounded-xl hover:bg-slate-100 transition-colors group">
                      <div className="p-2 rounded-lg bg-cyan-100 text-cyan-600 group-hover:bg-cyan-500 group-hover:text-white transition-colors">
                        <Globe className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-slate-900">Modern Web</div>
                        <div className="text-[10px] text-slate-500 mt-0.5 leading-tight">Next.js & React Platforms</div>
                      </div>
                    </Link>
                    <Link to="/services/backend-api" onClick={() => { window.scrollTo({ top: 0, behavior: 'smooth' }); setActiveMenu(null); }} className="flex items-start gap-3 p-2 rounded-xl hover:bg-slate-100 transition-colors group">
                      <div className="p-2 rounded-lg bg-emerald-100 text-emerald-600 group-hover:bg-emerald-500 group-hover:text-white transition-colors">
                        <Terminal className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-slate-900">Backend & API</div>
                        <div className="text-[10px] text-slate-500 mt-0.5 leading-tight">Microservices & GraphQL</div>
                      </div>
                    </Link>
                  </div>
                  <div className="col-span-1 space-y-4">
                    <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider ml-2">Infrastructure</h4>
                    <Link to="/services/database-management" onClick={() => { window.scrollTo({ top: 0, behavior: 'smooth' }); setActiveMenu(null); }} className="flex items-start gap-3 p-2 rounded-xl hover:bg-slate-100 transition-colors group">
                      <div className="p-2 rounded-lg bg-indigo-100 text-indigo-600 group-hover:bg-indigo-500 group-hover:text-white transition-colors">
                        <Database className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-slate-900">Databases</div>
                        <div className="text-[10px] text-slate-500 mt-0.5 leading-tight">PostgreSQL & Redis Clustering</div>
                      </div>
                    </Link>
                    <Link to="/services/cloud-operations" onClick={() => { window.scrollTo({ top: 0, behavior: 'smooth' }); setActiveMenu(null); }} className="flex items-start gap-3 p-2 rounded-xl hover:bg-slate-100 transition-colors group">
                      <div className="p-2 rounded-lg bg-purple-100 text-purple-600 group-hover:bg-purple-500 group-hover:text-white transition-colors">
                        <Cloud className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-slate-900">Cloud & Server</div>
                        <div className="text-[10px] text-slate-500 mt-0.5 leading-tight">AWS, Docker & 24/7 DevOps</div>
                      </div>
                    </Link>
                  </div>
                  <div className="col-span-1 bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl p-4 border border-slate-200 flex flex-col justify-between">
                    <div>
                      <div className="text-sm font-semibold text-slate-900 mb-2">Need a custom stack?</div>
                      <p className="text-xs text-slate-500 line-clamp-3">Our architects can design a bespoke tech scope tailored to your enterprise requirements.</p>
                    </div>
                    <button className="mt-4 flex items-center justify-center gap-2 w-full py-2 bg-brand-primary hover:bg-blue-600 text-white text-xs font-medium rounded-lg transition-colors">
                      Book a Tech Scope <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link to="/careers" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="px-4 py-2.5 text-base font-semibold text-slate-600 hover:text-brand-primary hover:bg-slate-50 rounded-full transition-all duration-200">Careers</Link>
          <Link to="/portfolio" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="px-4 py-2.5 text-base font-semibold text-slate-600 hover:text-brand-primary hover:bg-slate-50 rounded-full transition-all duration-200">Portfolio</Link>

          <div className="relative" onMouseEnter={() => handleMouseEnter('company')} onMouseLeave={handleMouseLeave}>
            <button className="flex items-center gap-1.5 px-4 py-2.5 text-base font-semibold text-slate-600 hover:text-brand-primary hover:bg-slate-50 rounded-full transition-all duration-200">
              Company <ChevronDown className="w-4 h-4 opacity-50" />
            </button>
            <AnimatePresence>
              {activeMenu === 'company' && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  transition={{ type: "spring", stiffness: 300, damping: 25 }}
                  className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-48 bg-white/95 backdrop-blur-xl rounded-2xl p-2 flex flex-col border border-slate-200 shadow-xl shadow-slate-200/50"
                >
                  <Link to="/why-us" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="px-3 py-2 text-sm text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors">Why Us</Link>
                  <Link to="/mission" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="px-3 py-2 text-sm text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors">Mission & Vision</Link>
                  <Link to="/team" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="px-3 py-2 text-sm text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors">Our Team</Link>
                  <Link to="/architecture" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="px-3 py-2 text-sm text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors">Architecture</Link>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

        {/* Right: CTA */}
        <div className="hidden md:flex items-center">
          <Link to="/book-call" onClick={() => { window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="relative rounded-full px-8 py-3 bg-slate-900 hover:bg-brand-primary text-white font-bold transition-all duration-300 hover:shadow-lg hover:shadow-brand-primary/25 hover:-translate-y-0.5 active:scale-95 group">
            <div className="relative z-10 flex items-center gap-2">
              <span className="text-base tracking-wide">Book Architecture Call</span>
              <ArrowRight className="w-5 h-5 text-white group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
        </div>

        {/* Mobile menu toggle */}
        <div className="md:hidden" onMouseEnter={handleMobileMouseEnter} onMouseLeave={handleMobileMouseLeave}>
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="p-2 text-slate-600 hover:text-slate-900">
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            onMouseEnter={handleMobileMouseEnter}
            onMouseLeave={handleMobileMouseLeave}
            className="absolute top-full left-4 right-4 mt-2 max-h-[80vh] overflow-y-auto bg-white/95 backdrop-blur-xl rounded-3xl p-6 flex flex-col gap-4 shadow-xl shadow-slate-200/50 md:hidden border border-slate-200/60"
          >
            {/* Services Mobile Dropdown */}
            <div 
              className="flex flex-col gap-2"
              onMouseEnter={() => setActiveMobileMenu('services')}
              onMouseLeave={() => setActiveMobileMenu(null)}
            >
              <div 
                className="flex items-center justify-between px-4 py-2 cursor-pointer hover:bg-slate-50 rounded-xl transition-colors"
                onClick={() => setActiveMobileMenu(activeMobileMenu === 'services' ? null : 'services')}
              >
                <span className="text-sm font-bold text-slate-900 uppercase tracking-wider">Services</span>
                <ChevronDown className={`w-4 h-4 text-slate-500 transition-transform ${activeMobileMenu === 'services' ? 'rotate-180' : ''}`} />
              </div>
              <AnimatePresence>
                {activeMobileMenu === 'services' && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }} 
                    animate={{ height: 'auto', opacity: 1 }} 
                    exit={{ height: 0, opacity: 0 }} 
                    className="overflow-hidden flex flex-col gap-2 pl-4 border-l-2 border-slate-100 ml-4"
                  >
                    <Link to="/services/mobile-apps" onClick={() => { window.scrollTo({ top: 0, behavior: 'smooth' }); setMobileMenuOpen(false); }} className="py-2 text-sm font-medium text-slate-600 hover:text-brand-primary transition-colors">Mobile App Development</Link>
                    <Link to="/services/modern-web" onClick={() => { window.scrollTo({ top: 0, behavior: 'smooth' }); setMobileMenuOpen(false); }} className="py-2 text-sm font-medium text-slate-600 hover:text-brand-primary transition-colors">Modern Web Engineering</Link>
                    <Link to="/services/backend-api" onClick={() => { window.scrollTo({ top: 0, behavior: 'smooth' }); setMobileMenuOpen(false); }} className="py-2 text-sm font-medium text-slate-600 hover:text-brand-primary transition-colors">Backend & API Architecture</Link>
                    <Link to="/services/database-management" onClick={() => { window.scrollTo({ top: 0, behavior: 'smooth' }); setMobileMenuOpen(false); }} className="py-2 text-sm font-medium text-slate-600 hover:text-brand-primary transition-colors">Database Management</Link>
                    <Link to="/services/cloud-operations" onClick={() => { window.scrollTo({ top: 0, behavior: 'smooth' }); setMobileMenuOpen(false); }} className="py-2 text-sm font-medium text-slate-600 hover:text-brand-primary transition-colors">Cloud & Server Operations</Link>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            
            <div className="h-px w-full bg-slate-200 my-2"></div>
            
            <Link to="/careers" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="px-4 py-2 text-sm font-bold text-slate-900 hover:bg-slate-100 rounded-xl transition-colors uppercase tracking-wider">Careers</Link>
            <Link to="/portfolio" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="px-4 py-2 text-sm font-bold text-slate-900 hover:bg-slate-100 rounded-xl transition-colors uppercase tracking-wider">Portfolio</Link>
            
            {/* Company Mobile Dropdown */}
            <div 
              className="flex flex-col gap-2"
              onMouseEnter={() => setActiveMobileMenu('company')}
              onMouseLeave={() => setActiveMobileMenu(null)}
            >
              <div 
                className="flex items-center justify-between px-4 py-2 cursor-pointer hover:bg-slate-50 rounded-xl transition-colors"
                onClick={() => setActiveMobileMenu(activeMobileMenu === 'company' ? null : 'company')}
              >
                <span className="text-sm font-bold text-slate-900 uppercase tracking-wider">Company</span>
                <ChevronDown className={`w-4 h-4 text-slate-500 transition-transform ${activeMobileMenu === 'company' ? 'rotate-180' : ''}`} />
              </div>
              <AnimatePresence>
                {activeMobileMenu === 'company' && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }} 
                    animate={{ height: 'auto', opacity: 1 }} 
                    exit={{ height: 0, opacity: 0 }} 
                    className="overflow-hidden flex flex-col gap-2 pl-4 border-l-2 border-slate-100 ml-4"
                  >
                    <Link to="/why-us" onClick={() => { window.scrollTo({ top: 0, behavior: 'smooth' }); setMobileMenuOpen(false); }} className="py-2 text-sm font-medium text-slate-600 hover:text-brand-primary transition-colors">Why Us</Link>
                    <Link to="/mission" onClick={() => { window.scrollTo({ top: 0, behavior: 'smooth' }); setMobileMenuOpen(false); }} className="py-2 text-sm font-medium text-slate-600 hover:text-brand-primary transition-colors">Mission & Vision</Link>
                    <Link to="/team" onClick={() => { window.scrollTo({ top: 0, behavior: 'smooth' }); setMobileMenuOpen(false); }} className="py-2 text-sm font-medium text-slate-600 hover:text-brand-primary transition-colors">Our Team</Link>
                    <Link to="/architecture" onClick={() => { window.scrollTo({ top: 0, behavior: 'smooth' }); setMobileMenuOpen(false); }} className="py-2 text-sm font-medium text-slate-600 hover:text-brand-primary transition-colors">Architecture</Link>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            
            <Link to="/book-call" onClick={() => { window.scrollTo({ top: 0, behavior: 'smooth' }); setMobileMenuOpen(false); }} className="mt-4 w-full rounded-xl py-3 bg-slate-900 text-white font-semibold transition-all hover:bg-brand-primary flex items-center justify-center gap-2">
              Book Architecture Call <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Navbar;
