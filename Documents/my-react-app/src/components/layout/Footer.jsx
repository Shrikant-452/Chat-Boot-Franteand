import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Terminal, Code2, MessageCircle, Briefcase } from 'lucide-react';

const Footer = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } }
  };

  return (
    <footer className="border-t border-slate-200 bg-brand-surface/60 pt-16 pb-8 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16"
        >
          
          {/* Brand & Status */}
          <motion.div variants={itemVariants} className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-primary to-brand-accent flex items-center justify-center shadow-inner">
                <Terminal className="text-white w-4 h-4" />
              </div>
              <span className="font-bold text-xl tracking-tight text-slate-900">Coding Kingdam</span>
            </div>
            <p className="text-sm text-slate-600 mb-6 max-w-sm leading-relaxed">
              We engineer resilient web, mobile, and cloud architecture for modern enterprises and fast-growing startups.
            </p>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 shadow-sm text-xs font-medium text-slate-700">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.5)]"></span>
              All Cloud Systems Operational
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={itemVariants}>
            <h4 className="text-slate-900 font-bold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li><Link to="/" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="text-sm text-slate-600 hover:text-brand-primary transition-colors font-medium">Home</Link></li>
              <li><Link to="/why-us" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="text-sm text-slate-600 hover:text-brand-primary transition-colors font-medium">Why Us</Link></li>
              <li><Link to="/architecture" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="text-sm text-slate-600 hover:text-brand-primary transition-colors font-medium">Architecture</Link></li>
              <li><Link to="/portfolio" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="text-sm text-slate-600 hover:text-brand-primary transition-colors font-medium">Portfolio</Link></li>
              <li><Link to="/careers" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="text-sm text-slate-600 hover:text-brand-primary transition-colors font-medium">Careers</Link></li>
            </ul>
          </motion.div>

          {/* Core Services */}
          <motion.div variants={itemVariants}>
            <h4 className="text-slate-900 font-bold mb-6">Core Services</h4>
            <ul className="space-y-3">
              <li><Link to="/services/mobile-apps" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="text-sm text-slate-600 hover:text-brand-primary transition-colors font-medium">iOS & Android Apps</Link></li>
              <li><Link to="/services/modern-web" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="text-sm text-slate-600 hover:text-brand-primary transition-colors font-medium">Next.js Web Platforms</Link></li>
              <li><Link to="/services/backend-api" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="text-sm text-slate-600 hover:text-brand-primary transition-colors font-medium">Backend & API Dev</Link></li>
              <li><Link to="/services/database-management" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="text-sm text-slate-600 hover:text-brand-primary transition-colors font-medium">Database Architecture</Link></li>
              <li><Link to="/services/cloud-operations" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="text-sm text-slate-600 hover:text-brand-primary transition-colors font-medium">Cloud Infrastructure</Link></li>
            </ul>
          </motion.div>

          {/* Technical Stack */}
          <motion.div variants={itemVariants}>
            <h4 className="text-slate-900 font-bold mb-6">Technical Stack</h4>
            <ul className="space-y-3">
              <li><span className="text-sm text-slate-600 font-medium">React & Next.js</span></li>
              <li><span className="text-sm text-slate-600 font-medium">Swift & Kotlin</span></li>
              <li><span className="text-sm text-slate-600 font-medium">Node.js & Python</span></li>
              <li><span className="text-sm text-slate-600 font-medium">PostgreSQL & Redis</span></li>
              <li><span className="text-sm text-slate-600 font-medium">AWS & Docker</span></li>
            </ul>
          </motion.div>

        </motion.div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-200 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-500 font-medium">© {new Date().getFullYear()} Coding Kingdam. All rights reserved.</p>
          
          <div className="flex gap-3">
            <a href="#" className="p-2 rounded-full bg-white border border-slate-200 text-slate-500 hover:text-brand-primary hover:border-brand-primary/30 transition-colors shadow-sm">
              <Code2 className="w-4 h-4" />
            </a>
            <a href="#" className="p-2 rounded-full bg-white border border-slate-200 text-slate-500 hover:text-brand-primary hover:border-brand-primary/30 transition-colors shadow-sm">
              <MessageCircle className="w-4 h-4" />
            </a>
            <a href="#" className="p-2 rounded-full bg-white border border-slate-200 text-slate-500 hover:text-brand-primary hover:border-brand-primary/30 transition-colors shadow-sm">
              <Briefcase className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
