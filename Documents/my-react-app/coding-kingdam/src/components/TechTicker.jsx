import React from 'react';
import { motion } from 'framer-motion';
import { Server, Zap, CheckCircle2 } from 'lucide-react';

const techs = [
  "Swift", "Kotlin", "Next.js", "Node.js", "AWS", "Docker", "PostgreSQL", "React", "GraphQL", "Redis"
];

const TechTicker = () => {
  return (
    <div className="w-full py-12 border-y border-white/5 bg-brand-surface/20 relative overflow-hidden">
      {/* Gradients to fade edges */}
      <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-brand-bg to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-brand-bg to-transparent z-10 pointer-events-none" />

      {/* Marquee */}
      <div className="flex overflow-hidden relative">
        <motion.div
          animate={{ x: [0, -1035] }}
          transition={{
            repeat: Infinity,
            duration: 30,
            ease: "linear",
          }}
          className="flex whitespace-nowrap gap-16 px-8 items-center"
        >
          {/* Duplicate for infinite effect */}
          {[...techs, ...techs].map((tech, index) => (
            <div key={index} className="flex items-center gap-3">
              <span className="text-xl font-bold text-slate-500/50 hover:text-white transition-colors duration-300">
                {tech}
              </span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Stats Strip */}
      <div className="max-w-5xl mx-auto mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 px-6">
        <div className="flex items-center justify-center gap-3 glass-panel rounded-xl p-4">
          <CheckCircle2 className="w-5 h-5 text-green-400" />
          <span className="text-sm font-medium text-slate-300">99.99% Server Uptime Engineered</span>
        </div>
        <div className="flex items-center justify-center gap-3 glass-panel rounded-xl p-4">
          <Server className="w-5 h-5 text-brand-primary" />
          <span className="text-sm font-medium text-slate-300">40+ Production Deployments</span>
        </div>
        <div className="flex items-center justify-center gap-3 glass-panel rounded-xl p-4">
          <Zap className="w-5 h-5 text-brand-accent" />
          <span className="text-sm font-medium text-slate-300">Sub-100ms API Latency</span>
        </div>
      </div>
    </div>
  );
};

export default TechTicker;
