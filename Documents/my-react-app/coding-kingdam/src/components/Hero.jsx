import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Code2, Server, Smartphone, LayoutDashboard } from 'lucide-react';

const Hero = () => {
  return (
    <div className="relative min-h-[130vh] flex items-center justify-center mt-[6%] pb-48 overflow-hidden">
      {/* Background Video */}
      <video 
        autoPlay 
        loop 
        muted 
        playsInline
        className="absolute inset-0 w-full h-full object-cover object-center -z-20"
      >
        <source src="/hero-bg.mp4" type="video/mp4" />
      </video>

      {/* Cinematic High-Contrast Overlay for Text Readability */}
      <div className="absolute inset-0 bg-slate-950/70 -z-10" />

      <div className="container mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-16 items-center">
        {/* Left Column: Copy */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-2xl mt-[15%]"
        >
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-surface border border-white/10 text-xs font-medium text-brand-accent mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-brand-accent animate-pulse" />
            Full-Stack Software Studio • Cloud & Mobile Infrastructure
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-[1.1]"
          >
            We Engineer <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-brand-accent">Resilient</span> Web, Mobile & Cloud Architecture.
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-lg md:text-xl text-slate-400 mb-10 leading-relaxed"
          >
            From pixel-perfect iOS/Android apps to high-throughput server backends and zero-downtime databases. We build scalable systems for modern enterprises.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <button className="relative group overflow-hidden rounded-xl p-[1px]">
              <span className="absolute inset-0 bg-gradient-to-r from-brand-primary to-brand-accent opacity-100 transition-opacity duration-300"></span>
              <div className="relative bg-brand-primary/10 px-8 py-4 rounded-xl flex items-center justify-center gap-2 transition-all duration-300">
                <Calendar className="w-5 h-5 text-white" />
                <span className="text-white font-medium">Schedule Architecture Call</span>
              </div>
            </button>
            
            <button className="px-8 py-4 rounded-xl glass-panel text-white font-medium flex items-center justify-center gap-2 hover:bg-white/10 transition-colors">
              <Code2 className="w-5 h-5" />
              Explore Tech Stack
            </button>
          </motion.div>
        </motion.div>

        {/* Right Column: Graphic */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="relative h-[600px] hidden lg:block mt-[5%]"
        >
          {/* Mock Server Matrix */}
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
            className="absolute top-10 right-10 w-64 h-80 glass-panel rounded-2xl p-6 border-brand-primary/30 z-10 shadow-[0_0_50px_rgba(37,99,235,0.15)] glow-border"
          >
            <div className="flex items-center gap-3 mb-6">
              <Server className="text-brand-accent" />
              <div className="text-sm font-semibold">Production DB</div>
            </div>
            <div className="space-y-3">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="h-2 w-full bg-white/5 rounded overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${Math.random() * 60 + 40}%` }}
                    transition={{ repeat: Infinity, duration: Math.random() * 2 + 1, repeatType: "reverse" }}
                    className="h-full bg-brand-accent/50"
                  />
                </div>
              ))}
            </div>
            {/* Connection lines would go here */}
          </motion.div>

          {/* Mock Mobile App */}
          <motion.div 
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
            className="absolute top-32 left-0 w-56 h-[400px] glass-panel rounded-[2rem] p-4 border-brand-accent/30 z-20 shadow-[0_0_50px_rgba(6,182,212,0.15)] glow-border bg-slate-950/80"
          >
            <div className="w-full h-full rounded-2xl border border-white/5 flex flex-col pt-6 pb-2 px-3">
               <div className="flex justify-between items-center mb-6">
                 <div className="w-8 h-8 rounded-full bg-brand-primary/20 flex items-center justify-center">
                   <Smartphone className="w-4 h-4 text-brand-primary" />
                 </div>
                 <div className="flex gap-1">
                   <div className="w-1.5 h-1.5 rounded-full bg-white/20"></div>
                   <div className="w-1.5 h-1.5 rounded-full bg-white/20"></div>
                   <div className="w-1.5 h-1.5 rounded-full bg-white/20"></div>
                 </div>
               </div>
               <div className="space-y-3 flex-1">
                 <div className="h-24 rounded-xl bg-gradient-to-br from-brand-primary/20 to-brand-accent/20 border border-white/5"></div>
                 <div className="h-12 rounded-xl bg-white/5"></div>
                 <div className="h-12 rounded-xl bg-white/5"></div>
               </div>
            </div>
          </motion.div>
          
          {/* Web Dashboard */}
          <motion.div 
            animate={{ y: [0, -5, 0] }}
            transition={{ repeat: Infinity, duration: 7, ease: "easeInOut", delay: 2 }}
            className="absolute bottom-10 right-20 w-72 h-48 glass-panel rounded-xl p-4 border-white/10 z-30 glow-border bg-brand-surface/80"
          >
             <div className="flex items-center gap-2 mb-4 border-b border-white/5 pb-3">
               <LayoutDashboard className="w-4 h-4 text-slate-400" />
               <div className="text-xs font-medium text-slate-400">Analytics Dashboard</div>
             </div>
             <div className="grid grid-cols-2 gap-3">
                <div className="h-16 bg-white/5 rounded-lg border border-white/5"></div>
                <div className="h-16 bg-white/5 rounded-lg border border-white/5"></div>
             </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default Hero;
