import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Smartphone, Globe, Database, Cloud, Terminal, ArrowRight, Menu, X } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

const Navbar = () => {
  const [activeMenu, setActiveMenu] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  let timeout;

  const handleMouseEnter = (menu) => {
    clearTimeout(timeout);
    setActiveMenu(menu);
  };

  const handleMouseLeave = () => {
    timeout = setTimeout(() => {
      setActiveMenu(null);
    }, 150);
  };

  return (
    <div className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4">
      <motion.nav 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 20 }}
        className="w-full max-w-5xl rounded-2xl glass-panel px-6 py-4 flex items-center justify-between"
      >
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-primary to-brand-accent flex items-center justify-center">
            <Terminal className="text-white w-5 h-5" />
          </div>
          <span className="font-bold text-xl tracking-tight text-white">Coding Kingdam</span>
        </div>

        <div className="hidden md:flex items-center gap-1">
          <a href="#" className="px-4 py-2 text-sm font-medium text-slate-300 hover:text-white transition-colors">Home</a>
          
          <div className="relative" onMouseEnter={() => handleMouseEnter('services')} onMouseLeave={handleMouseLeave}>
            <button className="flex items-center gap-1 px-4 py-2 text-sm font-medium text-slate-300 hover:text-white transition-colors">
              Services <ChevronDown className="w-4 h-4 opacity-50" />
            </button>
            <AnimatePresence>
              {activeMenu === 'services' && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  transition={{ type: "spring", stiffness: 300, damping: 25 }}
                  className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-[700px] glass-panel rounded-2xl p-4 grid grid-cols-3 gap-4"
                >
                  <div className="col-span-1 space-y-4">
                    <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider ml-2">Core Engineering</h4>
                    <a href="#" className="flex items-start gap-3 p-2 rounded-xl hover:bg-white/5 transition-colors group">
                      <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400 group-hover:bg-blue-500 group-hover:text-white transition-colors">
                        <Smartphone className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-sm font-medium text-white">Mobile Dev</div>
                        <div className="text-xs text-slate-400 mt-0.5">iOS Swift, Kotlin, React Native</div>
                      </div>
                    </a>
                    <a href="#" className="flex items-start gap-3 p-2 rounded-xl hover:bg-white/5 transition-colors group">
                      <div className="p-2 rounded-lg bg-teal-500/10 text-teal-400 group-hover:bg-teal-500 group-hover:text-white transition-colors">
                        <Globe className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-sm font-medium text-white">Web Dev</div>
                        <div className="text-xs text-slate-400 mt-0.5">Next.js, React, Node.js</div>
                      </div>
                    </a>
                  </div>
                  <div className="col-span-1 space-y-4">
                    <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider ml-2">Infrastructure</h4>
                    <a href="#" className="flex items-start gap-3 p-2 rounded-xl hover:bg-white/5 transition-colors group">
                      <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400 group-hover:bg-indigo-500 group-hover:text-white transition-colors">
                        <Database className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-sm font-medium text-white">Backend & DB</div>
                        <div className="text-xs text-slate-400 mt-0.5">PostgreSQL, Redis, GraphQL</div>
                      </div>
                    </a>
                    <a href="#" className="flex items-start gap-3 p-2 rounded-xl hover:bg-white/5 transition-colors group">
                      <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400 group-hover:bg-cyan-500 group-hover:text-white transition-colors">
                        <Cloud className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-sm font-medium text-white">Cloud & DevOps</div>
                        <div className="text-xs text-slate-400 mt-0.5">AWS, Kubernetes, Docker</div>
                      </div>
                    </a>
                  </div>
                  <div className="col-span-1 bg-gradient-to-br from-brand-surface to-brand-bg rounded-xl p-4 border border-white/5 flex flex-col justify-between">
                    <div>
                      <div className="text-sm font-semibold text-white mb-2">Need a custom stack?</div>
                      <p className="text-xs text-slate-400 line-clamp-3">Our architects can design a bespoke tech scope tailored to your enterprise requirements.</p>
                    </div>
                    <button className="mt-4 flex items-center justify-center gap-2 w-full py-2 bg-brand-primary hover:bg-blue-500 text-white text-xs font-medium rounded-lg transition-colors">
                      Book a Tech Scope <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="relative" onMouseEnter={() => handleMouseEnter('company')} onMouseLeave={handleMouseLeave}>
            <button className="flex items-center gap-1 px-4 py-2 text-sm font-medium text-slate-300 hover:text-white transition-colors">
              Company <ChevronDown className="w-4 h-4 opacity-50" />
            </button>
            <AnimatePresence>
              {activeMenu === 'company' && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  transition={{ type: "spring", stiffness: 300, damping: 25 }}
                  className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-48 glass-panel rounded-2xl p-2 flex flex-col"
                >
                  <a href="#" className="px-3 py-2 text-sm text-slate-300 hover:text-white hover:bg-white/5 rounded-lg transition-colors">Why Us</a>
                  <a href="#" className="px-3 py-2 text-sm text-slate-300 hover:text-white hover:bg-white/5 rounded-lg transition-colors">Engineering Culture</a>
                  <a href="#" className="px-3 py-2 text-sm text-slate-300 hover:text-white hover:bg-white/5 rounded-lg transition-colors">Leadership</a>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          
          <a href="#" className="px-4 py-2 text-sm font-medium text-slate-300 hover:text-white transition-colors">Case Studies</a>
        </div>

        <div className="hidden md:flex items-center">
          <button className="relative group overflow-hidden rounded-full p-[1px]">
            <span className="absolute inset-0 bg-gradient-to-r from-brand-primary to-brand-accent opacity-70 group-hover:opacity-100 transition-opacity duration-300"></span>
            <div className="relative bg-brand-bg px-5 py-2 rounded-full flex items-center gap-2 group-hover:bg-opacity-0 transition-all duration-300">
              <span className="text-sm font-medium text-white group-hover:font-semibold">Get a Proposal</span>
              <ArrowRight className="w-4 h-4 text-white group-hover:translate-x-1 transition-transform" />
            </div>
          </button>
        </div>

        {/* Mobile menu toggle */}
        <div className="md:hidden">
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="p-2 text-slate-300 hover:text-white">
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </motion.nav>
    </div>
  );
};

export default Navbar;
