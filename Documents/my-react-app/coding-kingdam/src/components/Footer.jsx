import React from 'react';
import { Terminal, Globe, Mail, MessageSquare } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="border-t border-white/5 bg-brand-surface/10 pt-16 pb-8 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-brand-primary/5 rounded-full blur-[128px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Column 1: Brand & Status */}
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-primary to-brand-accent flex items-center justify-center">
                <Terminal className="text-white w-5 h-5" />
              </div>
              <span className="font-bold text-xl tracking-tight text-white">Coding Kingdam</span>
            </div>
            <p className="text-sm text-slate-400 mb-6 leading-relaxed">
              We engineer resilient web, mobile, and cloud architecture for modern enterprises and fast-growing startups.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-panel border border-white/10 text-xs font-medium text-slate-300">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              All Systems Operational
            </div>
          </div>

          {/* Column 2: Services */}
          <div>
            <h4 className="text-white font-semibold mb-6">Engineering</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-sm text-slate-400 hover:text-white transition-colors">Mobile Architecture</a></li>
              <li><a href="#" className="text-sm text-slate-400 hover:text-white transition-colors">Web Applications</a></li>
              <li><a href="#" className="text-sm text-slate-400 hover:text-white transition-colors">Backend & APIs</a></li>
              <li><a href="#" className="text-sm text-slate-400 hover:text-white transition-colors">Cloud Infrastructure</a></li>
              <li><a href="#" className="text-sm text-slate-400 hover:text-white transition-colors">Database Design</a></li>
            </ul>
          </div>

          {/* Column 3: Company */}
          <div>
            <h4 className="text-white font-semibold mb-6">Company</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-sm text-slate-400 hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" className="text-sm text-slate-400 hover:text-white transition-colors">Case Studies</a></li>
              <li><a href="#" className="text-sm text-slate-400 hover:text-white transition-colors">Careers</a></li>
              <li><a href="#" className="text-sm text-slate-400 hover:text-white transition-colors">Engineering Blog</a></li>
              <li><a href="#" className="text-sm text-slate-400 hover:text-white transition-colors">Open Source</a></li>
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h4 className="text-white font-semibold mb-6">Direct Contact</h4>
            <ul className="space-y-3 mb-6">
              <li className="text-sm text-slate-400">hello@codingkingdam.com</li>
              <li className="text-sm text-slate-400">+1 (555) 123-4567</li>
              <li className="text-sm text-slate-400 mt-4">100 Tech Hub Blvd, Suite 400<br />San Francisco, CA 94105</li>
            </ul>
            <div className="flex gap-4">
              <a href="#" className="p-2 rounded-lg bg-white/5 text-slate-400 hover:text-white hover:bg-brand-primary/20 transition-colors">
                <Github className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 rounded-lg bg-white/5 text-slate-400 hover:text-white hover:bg-brand-primary/20 transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 rounded-lg bg-white/5 text-slate-400 hover:text-white hover:bg-brand-primary/20 transition-colors">
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright Bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-500">© {new Date().getFullYear()} Coding Kingdam. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="text-xs text-slate-500 hover:text-slate-300 transition-colors">Privacy Policy</a>
            <a href="#" className="text-xs text-slate-500 hover:text-slate-300 transition-colors">Terms of Service</a>
            <a href="#" className="text-xs text-slate-500 hover:text-slate-300 transition-colors">Security</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
